import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { getAuthenticatedAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const subscribeSchema = z.object({
  email: z.string().trim().email("لطفاً یک نشانی ایمیل معتبر وارد کنید").max(160),
});

export async function GET() {
  try {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
      return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
    }
    const rows = await db
      .select()
      .from(newsletterSubscribers)
      .orderBy(desc(newsletterSubscribers.createdAt));
    return NextResponse.json({
      subscribers: rows.map((r) => ({
        id: r.id,
        email: r.email,
        createdAt: r.createdAt.toISOString(),
      })),
    });
  } catch (err) {
    console.error("GET /api/newsletter error:", err);
    return NextResponse.json({ error: "خطا در دریافت اعضا" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = subscribeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "ایمیل نامعتبر است" },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const existing = await db
      .select({ id: newsletterSubscribers.id })
      .from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.email, email))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json({
        ok: true,
        alreadySubscribed: true,
        message: "ایمیل شما قبلاً در باشگاه مشتریان ویرا ثبت شده است.",
      });
    }

    await db.insert(newsletterSubscribers).values({ email });
    return NextResponse.json(
      {
        ok: true,
        alreadySubscribed: false,
        message: "با موفقیت عضو خبرنامه اختصاصی ویرا شدید. کد هدیه: WELCOME10",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/newsletter error:", err);
    return NextResponse.json(
      { error: "خطا در ثبت عضویت خبرنامه" },
      { status: 500 }
    );
  }
}
