import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems, products } from "@/db/schema";
import { getOrCreateShopperSessionId, getShopperSessionId } from "@/lib/auth";
import { getCartForSession } from "@/lib/queries";

export const dynamic = "force-dynamic";

const addToCartSchema = z.object({
  productId: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().min(1).max(20).default(1),
  selectedColor: z.string().trim().max(80).optional().default(""),
});

export async function GET() {
  try {
    const sessionId = await getShopperSessionId();
    const cart = await getCartForSession(sessionId);
    return NextResponse.json(cart);
  } catch (err) {
    console.error("GET /api/cart error:", err);
    return NextResponse.json(
      { error: "خطا در دریافت سبد خرید" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = addToCartSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "درخواست نامعتبر است" },
        { status: 400 }
      );
    }

    const { productId, quantity } = parsed.data;
    const productRows = await db
      .select()
      .from(products)
      .where(eq(products.id, productId))
      .limit(1);

    const product = productRows[0];
    if (!product) {
      return NextResponse.json({ error: "محصول یافت نشد" }, { status: 404 });
    }
    if (product.stock <= 0) {
      return NextResponse.json(
        { error: "این محصول در حال حاضر ناموجود است" },
        { status: 400 }
      );
    }

    const selectedColor =
      parsed.data.selectedColor || product.colors[0]?.name || "";

    const { sessionId } = await getOrCreateShopperSessionId();

    const existing = await db
      .select()
      .from(cartItems)
      .where(
        and(
          eq(cartItems.sessionId, sessionId),
          eq(cartItems.productId, productId),
          eq(cartItems.selectedColor, selectedColor)
        )
      )
      .limit(1);

    if (existing[0]) {
      const nextQty = Math.min(existing[0].quantity + quantity, product.stock);
      await db
        .update(cartItems)
        .set({ quantity: nextQty, updatedAt: new Date() })
        .where(eq(cartItems.id, existing[0].id));
    } else {
      const nextQty = Math.min(quantity, product.stock);
      await db.insert(cartItems).values({
        sessionId,
        productId,
        selectedColor,
        quantity: nextQty,
      });
    }

    const cart = await getCartForSession(sessionId);
    return NextResponse.json(cart, { status: 201 });
  } catch (err) {
    console.error("POST /api/cart error:", err);
    return NextResponse.json(
      { error: "خطا در افزودن محصول به سبد خرید" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const sessionId = await getShopperSessionId();
    if (sessionId) {
      await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
    }
    return NextResponse.json({ items: [], subtotal: 0, totalCount: 0 });
  } catch (err) {
    console.error("DELETE /api/cart error:", err);
    return NextResponse.json(
      { error: "خطا در پاک‌سازی سبد خرید" },
      { status: 500 }
    );
  }
}
