import { and, asc, desc, eq, ilike, isNotNull, or, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  cartItems,
  categories,
  orderItems,
  orders,
  products,
  reviews,
  wishlistItems,
} from "@/db/schema";
import type {
  CartItemDTO,
  CategoryDTO,
  OrderDTO,
  ProductDTO,
  ReviewDTO,
} from "./types";

export async function getCategoriesWithCounts(): Promise<CategoryDTO[]> {
  const rows = await db
    .select({
      id: categories.id,
      slug: categories.slug,
      name: categories.name,
      subtitle: categories.subtitle,
      imageUrl: categories.imageUrl,
      iconName: categories.iconName,
      sortOrder: categories.sortOrder,
      productCount: sql<number>`count(${products.id})::int`,
    })
    .from(categories)
    .leftJoin(products, eq(products.categoryId, categories.id))
    .groupBy(categories.id)
    .orderBy(asc(categories.sortOrder), asc(categories.id));

  return rows;
}

export interface ProductQueryFilters {
  categorySlug?: string | null;
  q?: string | null;
  sort?: string | null;
  featured?: boolean;
  hero?: boolean;
  discounted?: boolean;
  limit?: number;
}

export async function getProducts(
  filters: ProductQueryFilters = {}
): Promise<ProductDTO[]> {
  const conditions = [];

  if (filters.categorySlug && filters.categorySlug !== "all") {
    conditions.push(eq(categories.slug, filters.categorySlug));
  }

  if (filters.q && filters.q.trim().length > 0) {
    const term = `%${filters.q.trim()}%`;
    conditions.push(
      or(
        ilike(products.name, term),
        ilike(products.shortDescription, term),
        ilike(products.sku, term),
        ilike(categories.name, term)
      )
    );
  }

  if (filters.featured) {
    conditions.push(eq(products.isFeatured, true));
  }

  if (filters.hero) {
    conditions.push(eq(products.isHero, true));
  }

  if (filters.discounted) {
    conditions.push(
      and(
        isNotNull(products.compareAtPrice),
        sql`${products.compareAtPrice} > ${products.price}`
      )
    );
  }

  let orderClause;
  switch (filters.sort) {
    case "price-asc":
      orderClause = [asc(products.price), asc(products.sortOrder)];
      break;
    case "price-desc":
      orderClause = [desc(products.price), asc(products.sortOrder)];
      break;
    case "newest":
      orderClause = [desc(products.createdAt), desc(products.id)];
      break;
    case "rating":
      orderClause = [desc(products.rating), desc(products.reviewCount)];
      break;
    case "discount":
      orderClause = [
        desc(
          sql`CASE WHEN ${products.compareAtPrice} > ${products.price} THEN (${products.compareAtPrice} - ${products.price})::float / ${products.compareAtPrice} ELSE 0 END`
        ),
        asc(products.sortOrder),
      ];
      break;
    default:
      orderClause = [asc(products.sortOrder), desc(products.id)];
      break;
  }

  const baseQuery = db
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
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id));

  const filtered =
    conditions.length > 0 ? baseQuery.where(and(...conditions)) : baseQuery;

  const ordered = filtered.orderBy(...orderClause);
  const rows = filters.limit ? await ordered.limit(filters.limit) : await ordered;

  return rows.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }));
}

export async function getProductBySlug(slug: string): Promise<ProductDTO | null> {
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
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.slug, slug))
    .limit(1);

  if (!rows[0]) return null;
  return {
    ...rows[0],
    createdAt: rows[0].createdAt.toISOString(),
  };
}

export async function getReviewsForProduct(
  productId: number
): Promise<ReviewDTO[]> {
  const rows = await db
    .select()
    .from(reviews)
    .where(eq(reviews.productId, productId))
    .orderBy(desc(reviews.createdAt), desc(reviews.id));

  return rows.map((r) => ({
    id: r.id,
    productId: r.productId,
    authorName: r.authorName,
    rating: r.rating,
    title: r.title,
    comment: r.comment,
    verifiedPurchase: r.verifiedPurchase,
    createdAt: r.createdAt.toISOString(),
  }));
}

export async function getCartForSession(
  sessionId: string | null
): Promise<{ items: CartItemDTO[]; subtotal: number; totalCount: number }> {
  if (!sessionId) {
    return { items: [], subtotal: 0, totalCount: 0 };
  }

  const rows = await db
    .select({
      id: cartItems.id,
      productId: products.id,
      slug: products.slug,
      sku: products.sku,
      name: products.name,
      imageUrl: products.imageUrl,
      price: products.price,
      compareAtPrice: products.compareAtPrice,
      stock: products.stock,
      selectedColor: cartItems.selectedColor,
      quantity: cartItems.quantity,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.sessionId, sessionId))
    .orderBy(desc(cartItems.createdAt));

  const items: CartItemDTO[] = rows.map((r) => ({
    ...r,
    lineTotal: r.price * r.quantity,
  }));
  const subtotal = items.reduce((acc, i) => acc + i.lineTotal, 0);
  const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return { items, subtotal, totalCount };
}

export async function getWishlistProductIdsForSession(
  sessionId: string | null
): Promise<number[]> {
  if (!sessionId) return [];
  const rows = await db
    .select({ productId: wishlistItems.productId })
    .from(wishlistItems)
    .where(eq(wishlistItems.sessionId, sessionId));
  return rows.map((r) => r.productId);
}

export async function hydrateOrders(
  orderRows: Array<typeof orders.$inferSelect>
): Promise<OrderDTO[]> {
  if (orderRows.length === 0) return [];
  const result: OrderDTO[] = [];

  for (const row of orderRows) {
    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, row.id));

    result.push({
      id: row.id,
      trackingCode: row.trackingCode,
      customerName: row.customerName,
      customerPhone: row.customerPhone,
      customerEmail: row.customerEmail,
      city: row.city,
      address: row.address,
      postalCode: row.postalCode,
      notes: row.notes,
      shippingMethod: row.shippingMethod,
      couponCode: row.couponCode,
      subtotal: row.subtotal,
      discountAmount: row.discountAmount,
      shippingCost: row.shippingCost,
      totalAmount: row.totalAmount,
      status: row.status,
      createdAt: row.createdAt.toISOString(),
      items: items.map((i) => ({
        id: i.id,
        productId: i.productId,
        productName: i.productName,
        productImage: i.productImage,
        selectedColor: i.selectedColor,
        unitPrice: i.unitPrice,
        quantity: i.quantity,
      })),
    });
  }

  return result;
}
