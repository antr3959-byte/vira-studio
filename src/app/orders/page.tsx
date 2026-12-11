import React from "react";
import { OrdersClient } from "@/components/OrdersClient";

export const dynamic = "force-dynamic";

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ tracking?: string }>;
}) {
  const sp = await searchParams;
  return <OrdersClient initialTracking={sp.tracking} />;
}
