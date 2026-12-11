import "dotenv/config";
import { eq, sql } from "drizzle-orm";
import { db, pool } from "./index";
import {
  adminUsers,
  categories,
  newsletterSubscribers,
  orderItems,
  orders,
  products,
  reviews,
} from "./schema";
import { SEED_CATEGORIES, SEED_PRODUCTS, SEED_REVIEWS } from "./seed-data";
import { hashPassword } from "../lib/auth";

export async function seedDatabase() {
  // 1. Seed categories idempotently
  for (const cat of SEED_CATEGORIES) {
    await db
      .insert(categories)
      .values(cat)
      .onConflictDoNothing({ target: categories.slug });
  }

  const allCategories = await db.select().from(categories);
  const catMap = new Map(allCategories.map((c) => [c.slug, c.id]));

  // 2. Seed products idempotently
  for (const prod of SEED_PRODUCTS) {
    const categoryId = catMap.get(prod.categorySlug);
    if (!categoryId) continue;

    await db
      .insert(products)
      .values({
        slug: prod.slug,
        sku: prod.sku,
        name: prod.name,
        shortDescription: prod.shortDescription,
        description: prod.description,
        categoryId,
        price: prod.price,
        compareAtPrice: prod.compareAtPrice,
        stock: prod.stock,
        imageUrl: prod.imageUrl,
        galleryUrls: prod.galleryUrls,
        colors: prod.colors,
        specs: prod.specs,
        badge: prod.badge,
        isFeatured: prod.isFeatured,
        isHero: prod.isHero,
        heroTagline: prod.heroTagline,
        sortOrder: prod.sortOrder,
        rating: 4.9,
        reviewCount: 0,
      })
      .onConflictDoNothing({ target: products.slug });
  }

  const allProducts = await db.select().from(products);
  const prodMap = new Map(allProducts.map((p) => [p.slug, p]));

  // 3. Seed reviews only if reviews table is currently empty
  const existingReviewsCount = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(reviews);

  if ((existingReviewsCount[0]?.count ?? 0) === 0) {
    for (const rev of SEED_REVIEWS) {
      const product = prodMap.get(rev.productSlug);
      if (!product) continue;
      await db.insert(reviews).values({
        productId: product.id,
        authorName: rev.authorName,
        rating: rev.rating,
        title: rev.title,
        comment: rev.comment,
        verifiedPurchase: true,
      });
    }
  }

  // Sync product rating & reviewCount accurately from reviews table
  for (const product of allProducts) {
    const stats = await db
      .select({
        count: sql<number>`count(*)::int`,
        avg: sql<number>`coalesce(avg(${reviews.rating}), 4.9)::float`,
      })
      .from(reviews)
      .where(eq(reviews.productId, product.id));

    const count = stats[0]?.count ?? 0;
    const avg = count > 0 ? Math.round(stats[0].avg * 10) / 10 : 4.9;
    await db
      .update(products)
      .set({ rating: avg, reviewCount: count })
      .where(eq(products.id, product.id));
  }

  // 4. Seed sample orders for tracking & admin demo
  const h1 = prodMap.get("vira-h1-studio-headphones");
  const lamp = prodMap.get("vira-amber-dome-lamp");
  const keyboard = prodMap.get("vira-k75-cnc-keyboard");

  if (h1 && lamp) {
    const existingOrder1 = await db
      .select({ id: orders.id })
      .from(orders)
      .where(eq(orders.trackingCode, "VR-408219"))
      .limit(1);

    if (existingOrder1.length === 0) {
      const subtotal = h1.price + lamp.price;
      const [inserted] = await db
        .insert(orders)
        .values({
          trackingCode: "VR-408219",
          sessionId: "seed-demo-session-1",
          customerName: "کاوه تهرانی",
          customerPhone: "09123456789",
          customerEmail: "kaveh@example.ir",
          city: "تهران",
          address: "زعفرانیه، خیابان آصف، پلاک ۴۲، واحد ۸",
          postalCode: "1987943210",
          shippingMethod: "vip",
          subtotal,
          discountAmount: 0,
          shippingCost: 0,
          totalAmount: subtotal,
          status: "shipped",
        })
        .returning({ id: orders.id });

      await db.insert(orderItems).values([
        {
          orderId: inserted.id,
          productId: h1.id,
          productName: h1.name,
          productImage: h1.imageUrl,
          selectedColor: h1.colors[0]?.name ?? "",
          unitPrice: h1.price,
          quantity: 1,
        },
        {
          orderId: inserted.id,
          productId: lamp.id,
          productName: lamp.name,
          productImage: lamp.imageUrl,
          selectedColor: lamp.colors[0]?.name ?? "",
          unitPrice: lamp.price,
          quantity: 1,
        },
      ]);
    }
  }

  if (keyboard) {
    const existingOrder2 = await db
      .select({ id: orders.id })
      .from(orders)
      .where(eq(orders.trackingCode, "VR-719405"))
      .limit(1);

    if (existingOrder2.length === 0) {
      const subtotal = keyboard.price;
      const discount = Math.round(subtotal * 0.1);
      const [inserted] = await db
        .insert(orders)
        .values({
          trackingCode: "VR-719405",
          sessionId: "seed-demo-session-2",
          customerName: "مهتا شمس",
          customerPhone: "09131112233",
          customerEmail: "mahta@example.ir",
          city: "اصفهان",
          address: "خیابان چهارباغ بالا، مجتمع سرو، طبقه ۴",
          postalCode: "8173654120",
          shippingMethod: "express",
          couponCode: "WELCOME10",
          subtotal,
          discountAmount: discount,
          shippingCost: 0,
          totalAmount: subtotal - discount,
          status: "delivered",
        })
        .returning({ id: orders.id });

      await db.insert(orderItems).values({
        orderId: inserted.id,
        productId: keyboard.id,
        productName: keyboard.name,
        productImage: keyboard.imageUrl,
        selectedColor: keyboard.colors[0]?.name ?? "",
        unitPrice: keyboard.price,
        quantity: 1,
      });
    }
  }

  // 5. Seed default newsletter subscriber
  await db
    .insert(newsletterSubscribers)
    .values({ email: "journal@vira.studio" })
    .onConflictDoNothing({ target: newsletterSubscribers.email });

  // 6. Seed default admin account (admin@vira.studio / vira2026)
  const adminEmail = "admin@vira.studio";
  const existingAdmin = await db
    .select({ id: adminUsers.id })
    .from(adminUsers)
    .where(eq(adminUsers.email, adminEmail))
    .limit(1);

  if (existingAdmin.length === 0) {
    await db.insert(adminUsers).values({
      email: adminEmail,
      name: "مدیر استودیو ویرا",
      passwordHash: hashPassword("vira2026"),
    });
  }
}

if (require.main === module) {
  seedDatabase()
    .then(async () => {
      console.log("Database seeded successfully.");
      await pool.end();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error("Seed error:", err);
      await pool.end();
      process.exit(1);
    });
}
