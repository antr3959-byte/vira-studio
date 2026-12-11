import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getShopperSessionId } from "@/lib/auth";
import { calculateCouponDiscount } from "@/lib/format";
import { getCartForSession } from "@/lib/queries";

export const dynamic = "force-dynamic";

const couponSchema = z.object({
  code: z.string().trim().min(2).max(40),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = couponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "لطفاً کد تخفیف را وارد کنید" },
        { status: 400 }
      );
    }

    const sessionId = await getShopperSessionId();
    const { subtotal } = await getCartForSession(sessionId);
    const result = calculateCouponDiscount(parsed.data.code, subtotal);

    if (!result.valid) {
      return NextResponse.json(
        { error: "کد تخفیف وارد شده معتبر نیست. (کدهای فعال: VIRA15 یا WELCOME10)" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      valid: true,
      code: result.code,
      label: result.label,
      discountAmount: result.discountAmount,
    });
  } catch (err) {
    console.error("POST /api/cart/coupon error:", err);
    return NextResponse.json(
      { error: "خطا در بررسی کد تخفیف" },
      { status: 500 }
    );
  }
}
