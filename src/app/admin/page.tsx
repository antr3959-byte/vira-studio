import React from "react";
import { getCategoriesWithCounts } from "@/lib/queries";
import { AdminClient } from "@/components/AdminClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const categories = await getCategoriesWithCounts();
  return <AdminClient categories={categories} />;
}
