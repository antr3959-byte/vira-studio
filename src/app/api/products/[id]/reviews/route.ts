import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { products, reviews } from "@/db/schema";
import { getReviewsForProduct } from "@/lib/queries";

export const dynamic = "force-dynamic";

const createReviewSchema = z.object({
  authorName: z.string().trim().min(2, "نام شما حداقل ۲ کاراکتر باشد").max(80),
  rating: z.coerce.number().int().min(1).max(5),
  title: z.string().trim().min(2, "عنوان دیدگاه الزامی است").max(120),
  comment: z.string().trim().min(5, "متن دیدگاه حداقل ۵ کاراکتر باشد").max(1500),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: "شناسه محصول نامعتبر است" }, { status: 400 });
    }
    const list = await getReviewsForProduct(productId);
    return NextResponse.json({ reviews: list });
  } catch (err) {
    console.error("GET /api/products/[id]/reviews error:", err);
    return NextResponse.json(
      { error: "خطا در دریافت دیدگاه‌ها" },
      { status: 500 }
    );
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: "شناسه محصول نامعتبر است" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = createReviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "اطلاعات دیدگاه نامعتبر است" },
        { status: 400 }
      );
    }

    const existing = await db
      .select({ id: products.id })
      .from(products)
      .where(eq(products.id, productId))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({ error: "محصول یافت نشد" }, { status: 404 });
    }

    const result = await db.transaction(async (tx) => {
      const [created] = await tx
        .insert(reviews)
        .values({
          productId,
          authorName: parsed.data.authorName,
          rating: parsed.data.rating,
          title: parsed.data.title,
          comment: parsed.data.comment,
          verifiedPurchase: true,
        })
        .returning();

      const stats = await tx
        .select({
          count: sql<number>`count(*)::int`,
          avg: sql<number>`coalesce(avg(${reviews.rating}), 5)::float`,
        })
        .from(reviews)
        .where(eq(reviews.productId, productId));

      const count = stats[0]?.count ?? 1;
      const rating = Math.round((stats[0]?.avg ?? parsed.data.rating) * 10) / 10;

      await tx
        .update(products)
        .set({ rating, reviewCount: count })
        .where(eq(products.id, productId));

      return {
        review: { ...created, createdAt: created.createdAt.toISOString() },
        rating,
        reviewCount: count,
      };
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error("POST /api/products/[id]/reviews error:", err);
    return NextResponse.json({ error: "خطا در ثبت دیدگاه" }, { status: 500 });
  }
}
