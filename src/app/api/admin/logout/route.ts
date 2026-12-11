import { NextResponse } from "next/server";
import { clearAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await clearAdminSession();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("POST /api/admin/logout error:", err);
    return NextResponse.json({ error: "خطا در خروج" }, { status: 500 });
  }
}
