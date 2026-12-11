"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Package,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import type { OrderDTO } from "@/lib/types";
import {
  cn,
  formatDateFa,
  formatNumber,
  formatPrice,
  getSafeOrderStatus,
  ORDER_STATUS_META,
} from "@/lib/format";

const TIMELINE_STEPS = [
  { key: "pending", label: "ثبت سفارش", icon: Clock },
  { key: "processing", label: "آماده‌سازی در آتلیه", icon: Package },
  { key: "shipped", label: "ارسال اکسپرس", icon: Truck },
  { key: "delivered", label: "تحویل شده", icon: CheckCircle2 },
];

function OrderCard({ order }: { order: OrderDTO }) {
  const statusKey = getSafeOrderStatus(order.status);
  const meta = ORDER_STATUS_META[statusKey];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-white/[0.09] bg-[#0F131B] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
        <div>
          <div className="flex items-center gap-3">
            <span
              dir="ltr"
              className="font-mono text-lg font-extrabold text-[#E8C57B]"
            >
              {order.trackingCode}
            </span>
            <span
              className={cn(
                "rounded-full border px-3 py-0.5 text-xs font-semibold",
                meta.colorClass
              )}
            >
              {meta.label}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-white/50">
            ثبت شده در {formatDateFa(order.createdAt)} • گیرنده:{" "}
            {order.customerName} ({order.city})
          </p>
        </div>

        <div className="text-left">
          <span className="block text-[11px] text-white/45">مبلغ کل</span>
          <span className="text-lg font-black text-[#F5F3EE]">
            {formatPrice(order.totalAmount)}
          </span>
        </div>
      </div>

      {/* Animated delivery timeline */}
      {statusKey === "cancelled" ? (
        <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-4 text-xs text-rose-200">
          <XCircle className="h-4 w-4 shrink-0" />
          <span>{meta.description}</span>
        </div>
      ) : (
        <div className="mt-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TIMELINE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const completed = idx <= meta.step;
              const isCurrent = idx === meta.step;
              return (
                <div
                  key={step.key}
                  className={cn(
                    "relative flex items-center gap-3 rounded-2xl border p-3.5 transition-all",
                    completed
                      ? "border-[#D4A853]/40 bg-[#D4A853]/10 text-[#F5F3EE]"
                      : "border-white/[0.06] bg-white/[0.02] text-white/35"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                      isCurrent
                        ? "bg-[#D4A853] text-[#07080B]"
                        : completed
                        ? "bg-[#D4A853]/25 text-[#E8C57B]"
                        : "bg-white/[0.05] text-white/35"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold">{step.label}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-white/60">{meta.description}</p>
        </div>
      )}

      {/* Items list */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {order.items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-[#090B10] p-3"
          >
            <img
              src={item.productImage}
              alt={item.productName}
              className="h-14 w-14 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-[#F5F3EE]">
                {item.productName}
              </p>
              <p className="mt-0.5 text-[11px] text-white/45">
                {formatNumber(item.quantity)} عدد
                {item.selectedColor ? ` • ${item.selectedColor}` : ""}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#E8C57B]">
                {formatPrice(item.unitPrice * item.quantity)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function OrdersClient({
  initialTracking,
}: {
  initialTracking?: string;
}) {
  const [trackingInput, setTrackingInput] = useState(initialTracking ?? "");
  const [trackedOrder, setTrackedOrder] = useState<OrderDTO | null>(null);
  const [myOrders, setMyOrders] = useState<OrderDTO[]>([]);
  const [loadingLookup, setLoadingLookup] = useState(false);
  const [loadingMyOrders, setLoadingMyOrders] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const lookupTracking = useCallback(async (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    setErrorMsg("");
    setLoadingLookup(true);
    try {
      const res = await fetch(
        `/api/orders?tracking=${encodeURIComponent(clean)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok) {
        setTrackedOrder(null);
        setErrorMsg(data.error ?? "سفارشی یافت نشد");
        return;
      }
      setTrackedOrder(data.order);
      setTrackingInput(clean);
    } finally {
      setLoadingLookup(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/orders", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setMyOrders(data.orders ?? []);
        }
      } finally {
        setLoadingMyOrders(false);
      }
    })();

    if (initialTracking) {
      lookupTracking(initialTracking);
    }
  }, [initialTracking, lookupTracking]);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-10">
      <div className="text-center">
        <span className="text-xs font-semibold text-[#D4A853]">
          سامانه رهگیری هوشمند ویرا
        </span>
        <h1 className="mt-2 text-3xl font-black text-[#F5F3EE] sm:text-4xl">
          پیگیری وضعیت سفارش
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm text-white/58">
          کد رهگیری سفارش خود را وارد کنید تا آخرین وضعیت آماده‌سازی و ارسال
          مرسوله را مشاهده نمایید.
        </p>
      </div>

      {/* Search Form */}
      <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-white/[0.09] bg-[#0F131B] p-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            lookupTracking(trackingInput);
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4A853]" />
            <input
              type="text"
              dir="ltr"
              value={trackingInput}
              onChange={(e) => setTrackingInput(e.target.value)}
              placeholder="VR-408219"
              className="h-12 w-full rounded-2xl border border-white/10 bg-[#07080B] pl-4 pr-10 text-left font-mono text-sm uppercase text-[#F5F3EE] placeholder:text-white/30 focus:border-[#D4A853]/60 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loadingLookup}
            className="btn-gold inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl px-6 text-sm font-extrabold disabled:opacity-55"
          >
            {loadingLookup && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>پیگیری</span>
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-white/45">
          <span>کدهای نمونه برای بررسی:</span>
          {["VR-408219", "VR-719405"].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => lookupTracking(sample)}
              dir="ltr"
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[#E8C57B] transition-colors hover:border-[#D4A853]/50"
            >
              {sample}
            </button>
          ))}
        </div>

        {errorMsg && (
          <p className="mt-3 text-xs text-rose-300">{errorMsg}</p>
        )}
      </div>

      {/* Lookup result */}
      {trackedOrder && (
        <div className="mt-8">
          <h2 className="mb-4 text-sm font-bold text-white/70">
            نتیجه رهگیری سفارش
          </h2>
          <OrderCard order={trackedOrder} />
        </div>
      )}

      {/* Session's own orders */}
      <div className="mt-14">
        <h2 className="text-lg font-extrabold text-[#F5F3EE]">
          سفارش‌های اخیر شما در این مرورگر
        </h2>
        {loadingMyOrders ? (
          <div className="mt-6 flex items-center gap-2 text-sm text-white/50">
            <Loader2 className="h-4 w-4 animate-spin text-[#D4A853]" />
            <span>در حال بارگذاری...</span>
          </div>
        ) : myOrders.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-white/12 bg-white/[0.015] p-10 text-center text-xs text-white/48">
            هنوز در این نشست سفارشی ثبت نکرده‌اید. از کادر بالا می‌توانید هر کد
            رهگیری را استعلام کنید.
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            {myOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
