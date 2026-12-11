import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { and, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { cartItems, orderItems, orders, products } from "@/db/schema";
import {
  generateTrackingCode,
  getAuthenticatedAdmin,
  getShopperSessionId,
} from "@/lib/auth";
import {
  calculateCouponDiscount,
  EXPRESS_SHIPPING_COST,
  FREE_SHIPPING_THRESHOLD,
  VIP_SHIPPING_COST,
} from "@/lib/format";
import { hydrateOrders } from "@/lib/queries";

export const dynamic = "force-dynamic";

const createOrderSchema = z.object({
  customerName: z.string().trim().min(2, "نام و نام خانوادگی الزامی است").max(120),
  customerPhone: z
    .string()
    .trim()
    .min(8, "شماره تماس معتبر وارد کنید")
    .max(20),
  customerEmail: z
    .string()
    .trim()
    .email("ایمیل نامعتبر است")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().min(2, "نام شهر الزامی است").max(80),
  address: z.string().trim().min(8, "نشانی کامل تحویل را وارد کنید").max(500),
  postalCode: z.string().trim().max(20).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  shippingMethod: z.enum(["express", "vip"]).default("express"),
  couponCode: z.string().trim().max(40).optional().nullable(),
});

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const tracking = sp.get("tracking")?.trim().toUpperCase();
    const all = sp.get("all") === "1";

    if (all) {
      const admin = await getAuthenticatedAdmin();
      if (!admin) {
        return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
      }
      const rows = await db
        .select()
        .from(orders)
        .orderBy(desc(orders.createdAt));
      const hydrated = await hydrateOrders(rows);
      return NextResponse.json({ orders: hydrated });
    }

    if (tracking) {
      const rows = await db
        .select()
        .from(orders)
        .where(eq(orders.trackingCode, tracking))
        .limit(1);
      if (rows.length === 0) {
        return NextResponse.json(
          { error: "سفارشی با این کد رهگیری یافت نشد" },
          { status: 404 }
        );
      }
      const hydrated = await hydrateOrders(rows);
      return NextResponse.json({ order: hydrated[0] });
    }

    const sessionId = await getShopperSessionId();
    if (!sessionId) {
      return NextResponse.json({ orders: [] });
    }

    const rows = await db
      .select()
      .from(orders)
      .where(eq(orders.sessionId, sessionId))
      .orderBy(desc(orders.createdAt));

    const hydrated = await hydrateOrders(rows);
    return NextResponse.json({ orders: hydrated });
  } catch (err) {
    console.error("GET /api/orders error:", err);
    return NextResponse.json(
      { error: "خطا در دریافت سفارش‌ها" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const sessionId = await getShopperSessionId();
    if (!sessionId) {
      return NextResponse.json(
        { error: "سبد خرید شما خالی است" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "اطلاعات سفارش نامعتبر است" },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const createdOrderRow = await db.transaction(async (tx) => {
      const lines = await tx
        .select({
          cartId: cartItems.id,
          productId: products.id,
          name: products.name,
          imageUrl: products.imageUrl,
          price: products.price,
          stock: products.stock,
          selectedColor: cartItems.selectedColor,
          quantity: cartItems.quantity,
        })
        .from(cartItems)
        .innerJoin(products, eq(cartItems.productId, products.id))
        .where(eq(cartItems.sessionId, sessionId));

      if (lines.length === 0) {
        throw new Error("EMPTY_CART");
      }

      // Atomic stock decrement check
      for (const line of lines) {
        const updated = await tx
          .update(products)
          .set({ stock: sql`${products.stock} - ${line.quantity}` })
          .where(
            and(
              eq(products.id, line.productId),
              gte(products.stock, line.quantity)
            )
          )
          .returning({ id: products.id });

        if (updated.length === 0) {
          throw new Error(`OUT_OF_STOCK:${line.name}`);
        }
      }

      const subtotal = lines.reduce(
        (sum, l) => sum + l.price * l.quantity,
        0
      );
      const coupon = calculateCouponDiscount(data.couponCode, subtotal);
      const afterDiscount = Math.max(0, subtotal - coupon.discountAmount);

      let shippingCost = 0;
      if (data.shippingMethod === "vip") {
        shippingCost =
          afterDiscount >= FREE_SHIPPING_THRESHOLD * 3 ? 0 : VIP_SHIPPING_COST;
      } else {
        shippingCost =
          afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : EXPRESS_SHIPPING_COST;
      }

      const totalAmount = afterDiscount + shippingCost;

      // Ensure unique tracking code
      let trackingCode = generateTrackingCode();
      for (let attempt = 0; attempt < 5; attempt++) {
        const dup = await tx
          .select({ id: orders.id })
          .from(orders)
          .where(eq(orders.trackingCode, trackingCode))
          .limit(1);
        if (dup.length === 0) break;
        trackingCode = generateTrackingCode();
      }

      const [order] = await tx
        .insert(orders)
        .values({
          trackingCode,
          sessionId,
          customerName: data.customerName,
          customerPhone: data.customerPhone,
          customerEmail: data.customerEmail || null,
          city: data.city,
          address: data.address,
          postalCode: data.postalCode || null,
          notes: data.notes || null,
          shippingMethod: data.shippingMethod,
          couponCode: coupon.valid ? coupon.code : null,
          subtotal,
          discountAmount: coupon.discountAmount,
          shippingCost,
          totalAmount,
          status: "pending",
        })
        .returning();

      await tx.insert(orderItems).values(
        lines.map((l) => ({
          orderId: order.id,
          productId: l.productId,
          productName: l.name,
          productImage: l.imageUrl,
          selectedColor: l.selectedColor,
          unitPrice: l.price,
          quantity: l.quantity,
        }))
      );

      await tx.delete(cartItems).where(eq(cartItems.sessionId, sessionId));

      return order;
    });

    const [hydrated] = await hydrateOrders([createdOrderRow]);
    return NextResponse.json({ order: hydrated }, { status: 201 });
  } catch (err) {
    if (err instanceof Error) {
      if (err.message === "EMPTY_CART") {
        return NextResponse.json(
          { error: "سبد خرید شما خالی است" },
          { status: 400 }
        );
      }
      if (err.message.startsWith("OUT_OF_STOCK:")) {
        const name = err.message.replace("OUT_OF_STOCK:", "");
        return NextResponse.json(
          { error: `موجودی محصول «${name}» برای تعداد درخواستی کافی نیست.` },
          { status: 409 }
        );
      }
    }
    console.error("POST /api/orders error:", err);
    return NextResponse.json(
      { error: "خطا در ثبت نهایی سفارش" },
      { status: 500 }
    );
  }
}
