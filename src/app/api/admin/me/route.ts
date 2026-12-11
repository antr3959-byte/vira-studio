import { NextResponse } from "next/server";
import { ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { newsletterSubscribers, orders, products } from "@/db/schema";
import { getAuthenticatedAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const [prodStats, orderStats, subStats] = await Promise.all([
      db
        .select({
          totalProducts: sql<number>`count(*)::int`,
          lowStockCount: sql<number>`count(*) filter (where ${products.stock} <= 5)::int`,
          avgRating: sql<number>`coalesce(avg(${products.rating}), 0)::float`,
        })
        .from(products),
      db
        .select({
          totalOrders: sql<number>`count(*)::int`,
          totalRevenue: sql<number>`coalesce(sum(${orders.totalAmount}), 0)::bigint`,
          pendingOrders: sql<number>`count(*) filter (where ${orders.status} in ('pending','processing'))::int`,
        })
        .from(orders)
        .where(ne(orders.status, "cancelled")),
      db
        .select({
          totalSubscribers: sql<number>`count(*)::int`,
        })
        .from(newsletterSubscribers),
    ]);

    return NextResponse.json({
      authenticated: true,
      admin,
      stats: {
        totalProducts: prodStats[0]?.totalProducts ?? 0,
        lowStockCount: prodStats[0]?.lowStockCount ?? 0,
        avgRating: Math.round((prodStats[0]?.avgRating ?? 0) * 10) / 10,
        totalOrders: orderStats[0]?.totalOrders ?? 0,
        totalRevenue: Number(orderStats[0]?.totalRevenue ?? 0),
        pendingOrders: orderStats[0]?.pendingOrders ?? 0,
        totalSubscribers: subStats[0]?.totalSubscribers ?? 0,
      },
    });
  } catch (err) {
    console.error("GET /api/admin/me error:", err);
    return NextResponse.json({ error: "خطا در دریافت وضعیت" }, { status: 500 });
  }
}
