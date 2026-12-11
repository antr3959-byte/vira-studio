import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems, products } from "@/db/schema";
import { getShopperSessionId } from "@/lib/auth";
import { getCartForSession } from "@/lib/queries";

export const dynamic = "force-dynamic";

const patchCartSchema = z.object({
  quantity: z.coerce.number().int().min(0).max(50),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ itemId: string }> }
) {
  try {
    const sessionId = await getShopperSessionId();
    if (!sessionId) {
      return NextResponse.json({ error: "سبد خرید یافت نشد" }, { status: 404 });
    }

    const { itemId } = await context.params;
    const id = Number(itemId);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: "شناسه آیتم نامعتبر است" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = patchCartSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "تعداد نامعتبر است" }, { status: 400 });
    }

    const rows = await db
      .select({
        id: cartItems.id,
        productId: cartItems.productId,
        stock: products.stock,
      })
      .from(cartItems)
      .innerJoin(products, eq(cartItems.productId, products.id))
      .where(and(eq(cartItems.id, id), eq(cartItems.sessionId, sessionId)))
      .limit(1);

    const item = rows[0];
    if (!item) {
      return NextResponse.json({ error: "آیتم در سبد یافت نشد" }, { status: 404 });
    }

    if (parsed.data.quantity <= 0) {
      await db.delete(cartItems).where(eq(cartItems.id, item.id));
    } else {
      const clampedQty = Math.min(parsed.data.quantity, Math.max(1, item.stock));
      await db
        .update(cartItems)
        .set({ quantity: clampedQty, updatedAt: new Date() })
        .where(eq(cartItems.id, item.id));
    }

    const cart = await getCartForSession(sessionId);
    return NextResponse.json(cart);
  } catch (err) {
    console.error("PATCH /api/cart/[itemId] error:", err);
    return NextResponse.json(
      { error: "خطا در به‌روزرسانی سبد خرید" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ itemId: string }> }
) {
  try {
    const sessionId = await getShopperSessionId();
    if (!sessionId) {
      return NextResponse.json({ items: [], subtotal: 0, totalCount: 0 });
    }

    const { itemId } = await context.params;
    const id = Number(itemId);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: "شناسه نامعتبر است" }, { status: 400 });
    }

    await db
      .delete(cartItems)
      .where(and(eq(cartItems.id, id), eq(cartItems.sessionId, sessionId)));

    const cart = await getCartForSession(sessionId);
    return NextResponse.json(cart);
  } catch (err) {
    console.error("DELETE /api/cart/[itemId] error:", err);
    return NextResponse.json(
      { error: "خطا در حذف آیتم از سبد خرید" },
      { status: 500 }
    );
  }
}
