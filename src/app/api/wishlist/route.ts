import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, products, wishlistItems } from "@/db/schema";
import { getOrCreateShopperSessionId, getShopperSessionId } from "@/lib/auth";

export const dynamic = "force-dynamic";

const toggleSchema = z.object({
  productId: z.coerce.number().int().positive(),
});

export async function GET() {
  try {
    const sessionId = await getShopperSessionId();
    if (!sessionId) {
      return NextResponse.json({ items: [], productIds: [] });
    }

    const rows = await db
      .select({
        id: products.id,
        slug: products.slug,
        sku: products.sku,
        name: products.name,
        shortDescription: products.shortDescription,
        description: products.description,
        categoryId: products.categoryId,
        categorySlug: categories.slug,
        categoryName: categories.name,
        price: products.price,
        compareAtPrice: products.compareAtPrice,
        stock: products.stock,
        imageUrl: products.imageUrl,
        galleryUrls: products.galleryUrls,
        colors: products.colors,
        specs: products.specs,
        badge: products.badge,
        isFeatured: products.isFeatured,
        isHero: products.isHero,
        heroTagline: products.heroTagline,
        rating: products.rating,
        reviewCount: products.reviewCount,
        sortOrder: products.sortOrder,
        createdAt: products.createdAt,
      })
      .from(wishlistItems)
      .innerJoin(products, eq(wishlistItems.productId, products.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(wishlistItems.sessionId, sessionId))
      .orderBy(desc(wishlistItems.createdAt));

    const items = rows.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
    }));

    return NextResponse.json({
      items,
      productIds: items.map((i) => i.id),
    });
  } catch (err) {
    console.error("GET /api/wishlist error:", err);
    return NextResponse.json(
      { error: "خطا در دریافت لیست علاقه‌مندی‌ها" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = toggleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "شناسه محصول نامعتبر است" }, { status: 400 });
    }

    const { sessionId } = await getOrCreateShopperSessionId();
    const { productId } = parsed.data;

    const existing = await db
      .select({ id: wishlistItems.id })
      .from(wishlistItems)
      .where(
        and(
          eq(wishlistItems.sessionId, sessionId),
          eq(wishlistItems.productId, productId)
        )
      )
      .limit(1);

    let saved = false;
    if (existing[0]) {
      await db.delete(wishlistItems).where(eq(wishlistItems.id, existing[0].id));
      saved = false;
    } else {
      await db.insert(wishlistItems).values({ sessionId, productId });
      saved = true;
    }

    const allRows = await db
      .select({ productId: wishlistItems.productId })
      .from(wishlistItems)
      .where(eq(wishlistItems.sessionId, sessionId));

    return NextResponse.json({
      saved,
      productIds: allRows.map((r) => r.productId),
    });
  } catch (err) {
    console.error("POST /api/wishlist error:", err);
    return NextResponse.json(
      { error: "خطا در ثبت علاقه‌مندی" },
      { status: 500 }
    );
  }
}
