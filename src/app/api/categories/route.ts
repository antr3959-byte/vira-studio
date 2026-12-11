import { NextResponse } from "next/server";
import { getCategoriesWithCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getCategoriesWithCounts();
    return NextResponse.json({ categories: data });
  } catch (err) {
    console.error("GET /api/categories error:", err);
    return NextResponse.json(
      { error: "خطا در دریافت دسته‌بندی‌ها" },
      { status: 500 }
    );
  }
}
