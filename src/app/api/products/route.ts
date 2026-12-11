import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { slugify } from "@/lib/format";
import { getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

const createProductSchema = z.object({
  name: z.string().trim().min(2, "نام محصول حداقل ۲ کاراکتر باشد").max(160),
  slug: z.string().trim().max(180).optional(),
  sku: z.string().trim().min(2).max(40).optional(),
  shortDescription: z.string().trim().min(5, "توضیح کوتاه الزامی است").max(400),
  description: z.string().trim().min(10, "توضیحات کامل الزامی است").max(4000),
  categoryId: z.coerce.number().int().positive(),
  price: z.coerce.number().int().min(1000, "قیمت باید حداقل ۱۰۰۰ تومان باشد"),
  compareAtPrice: z.coerce.number().int().positive().nullable().optional(),
  stock: z.coerce.number().int().min(0).max(9999).default(10),
  imageUrl: z.string().trim().min(1, "تصویر محصول الزامی است"),
  badge: z.string().trim().max(40).nullable().optional(),
  isFeatured: z.boolean().optional().default(false),
  colors: z
    .array(
      z.object({
        name: z.string().trim().min(1),
        hex: z.string().trim().regex(/^#[0-9a-fA-F]{3,8}$/),
      })
    )
    .optional(),
  specs: z
    .array(
      z.object({
        label: z.string().trim().min(1),
        value: z.string().trim().min(1),
      })
    )
    .optional(),
});

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const categorySlug = sp.get("category");
    const q = sp.get("q");
    const sort = sp.get("sort");
    const featured = sp.get("featured") === "1" || sp.get("featured") === "true";
    const hero = sp.get("hero") === "1" || sp.get("hero") === "true";
    const discounted =
      sp.get("discounted") === "1" || sp.get("discounted") === "true";
    const limitParam = sp.get("limit");
    const limit =
      limitParam && !Number.isNaN(Number(limitParam))
        ? Math.min(Math.max(1, Number(limitParam)), 100)
        : undefined;

    const list = await getProducts({
      categorySlug,
      q,
      sort,
      featured,
      hero,
      discounted,
      limit,
    });

    return NextResponse.json({ products: list, total: list.length });
  } catch (err) {
    console.error("GET /api/products error:", err);
    return NextResponse.json(
      { error: "خطا در دریافت لیست محصولات" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
      return NextResponse.json(
        { error: "دسترسی غیرمجاز؛ لطفاً وارد پنل مدیریت شوید." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "اطلاعات محصول نامعتبر است",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const cat = await db
      .select({ id: categories.id })
      .from(categories)
      .where(eq(categories.id, data.categoryId))
      .limit(1);

    if (cat.length === 0) {
      return NextResponse.json(
        { error: "دسته‌بندی انتخاب‌شده یافت نشد" },
        { status: 400 }
      );
    }

    const uniqueSuffix = Math.floor(1000 + Math.random() * 9000);
    const slug =
      data.slug && data.slug.length > 1
        ? slugify(data.slug)
        : `${slugify(data.name)}-${uniqueSuffix}`;
    const sku =
      data.sku && data.sku.length > 1
        ? data.sku.toUpperCase()
        : `VR-${uniqueSuffix}`;

    const [created] = await db
      .insert(products)
      .values({
        name: data.name,
        slug,
        sku,
        shortDescription: data.shortDescription,
        description: data.description,
        categoryId: data.categoryId,
        price: data.price,
        compareAtPrice:
          data.compareAtPrice && data.compareAtPrice > data.price
            ? data.compareAtPrice
            : null,
        stock: data.stock,
        imageUrl: data.imageUrl,
        galleryUrls: [data.imageUrl],
        badge: data.badge && data.badge.length > 0 ? data.badge : null,
        isFeatured: data.isFeatured,
        isHero: false,
        colors:
          data.colors && data.colors.length > 0
            ? data.colors
            : [
                { name: "مشکی ابسیدین", hex: "#191B1F" },
                { name: "شامپاینی طلایی", hex: "#D4A853" },
              ],
        specs:
          data.specs && data.specs.length > 0
            ? data.specs
            : [{ label: "گارانتی", value: "۲۴ ماه گارانتی اصالت ویرا" }],
        sortOrder: 0,
        rating: 5.0,
        reviewCount: 0,
      })
      .returning();

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (err: unknown) {
    const pgErr = err as { code?: string; cause?: { code?: string } };
    const code = pgErr?.code ?? pgErr?.cause?.code;
    if (code === "23505") {
      return NextResponse.json(
        { error: "کد محصول (SKU) یا نامک (Slug) تکراری است" },
        { status: 409 }
      );
    }
    console.error("POST /api/products error:", err);
    return NextResponse.json(
      { error: "خطا در ثبت محصول جدید" },
      { status: 500 }
    );
  }
}
