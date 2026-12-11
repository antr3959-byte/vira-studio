import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { getReviewsForProduct } from "@/lib/queries";

export const dynamic = "force-dynamic";

const updateProductSchema = z.object({
  name: z.string().trim().min(2).max(160).optional(),
  shortDescription: z.string().trim().min(5).max(400).optional(),
  description: z.string().trim().min(10).max(4000).optional(),
  categoryId: z.coerce.number().int().positive().optional(),
  price: z.coerce.number().int().min(1000).optional(),
  compareAtPrice: z.coerce.number().int().positive().nullable().optional(),
  stock: z.coerce.number().int().min(0).max(9999).optional(),
  imageUrl: z.string().trim().min(1).optional(),
  badge: z.string().trim().max(40).nullable().optional(),
  isFeatured: z.boolean().optional(),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const isNumeric = /^\d+$/.test(id);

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
      .where(isNumeric ? eq(products.id, Number(id)) : eq(products.slug, id))
      .limit(1);

    if (!rows[0]) {
      return NextResponse.json(
        { error: "محصول مورد نظر یافت نشد" },
        { status: 404 }
      );
    }

    const reviews = await getReviewsForProduct(rows[0].id);

    return NextResponse.json({
      product: { ...rows[0], createdAt: rows[0].createdAt.toISOString() },
      reviews,
    });
  } catch (err) {
    console.error("GET /api/products/[id] error:", err);
    return NextResponse.json(
      { error: "خطا در دریافت اطلاعات محصول" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
      return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
    }

    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: "شناسه محصول نامعتبر است" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "داده‌ها نامعتبر است" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const updatePayload: Record<string, unknown> = {};
    if (data.name !== undefined) updatePayload.name = data.name;
    if (data.shortDescription !== undefined)
      updatePayload.shortDescription = data.shortDescription;
    if (data.description !== undefined) updatePayload.description = data.description;
    if (data.categoryId !== undefined) updatePayload.categoryId = data.categoryId;
    if (data.price !== undefined) updatePayload.price = data.price;
    if (data.compareAtPrice !== undefined)
      updatePayload.compareAtPrice = data.compareAtPrice;
    if (data.stock !== undefined) updatePayload.stock = data.stock;
    if (data.imageUrl !== undefined) {
      updatePayload.imageUrl = data.imageUrl;
      updatePayload.galleryUrls = [data.imageUrl];
    }
    if (data.badge !== undefined)
      updatePayload.badge =
        data.badge && data.badge.length > 0 ? data.badge : null;
    if (data.isFeatured !== undefined) updatePayload.isFeatured = data.isFeatured;

    const [updated] = await db
      .update(products)
      .set(updatePayload)
      .where(eq(products.id, productId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "محصول یافت نشد" }, { status: 404 });
    }

    return NextResponse.json({ product: updated });
  } catch (err) {
    console.error("PATCH /api/products/[id] error:", err);
    return NextResponse.json(
      { error: "خطا در ویرایش محصول" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
      return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
    }

    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: "شناسه محصول نامعتبر است" }, { status: 400 });
    }

    const [deleted] = await db
      .delete(products)
      .where(eq(products.id, productId))
      .returning({ id: products.id });

    if (!deleted) {
      return NextResponse.json({ error: "محصول یافت نشد" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, id: deleted.id });
  } catch (err) {
    console.error("DELETE /api/products/[id] error:", err);
    return NextResponse.json({ error: "خطا در حذف محصول" }, { status: 500 });
  }
}
