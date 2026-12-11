"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Gift,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
} from "lucide-react";
import { useStore } from "./StoreProvider";
import type { OrderDTO } from "@/lib/types";
import {
  cn,
  EXPRESS_SHIPPING_COST,
  formatNumber,
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
  VIP_SHIPPING_COST,
} from "@/lib/format";

export function CheckoutClient() {
  const { cartItems, cartSubtotal, refreshCart, showToast } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [city, setCity] = useState("تهران");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [notes, setNotes] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"express" | "vip">(
    "express"
  );

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    label: string;
    discountAmount: number;
  } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [checkingCoupon, setCheckingCoupon] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [placedOrder, setPlacedOrder] = useState<OrderDTO | null>(null);
  const [copied, setCopied] = useState(false);

  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const afterDiscount = Math.max(0, cartSubtotal - discountAmount);
  const shippingCost =
    cartItems.length === 0
      ? 0
      : shippingMethod === "vip"
      ? afterDiscount >= FREE_SHIPPING_THRESHOLD * 3
        ? 0
        : VIP_SHIPPING_COST
      : afterDiscount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : EXPRESS_SHIPPING_COST;
  const totalAmount = afterDiscount + shippingCost;

  async function applyCoupon(codeOverride?: string) {
    const code = (codeOverride ?? couponInput).trim();
    if (!code) return;
    setCouponError("");
    setCheckingCoupon(true);
    try {
      const res = await fetch("/api/cart/coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCouponError(data.error ?? "کد تخفیف نامعتبر است");
        setAppliedCoupon(null);
        return;
      }
      setAppliedCoupon({
        code: data.code,
        label: data.label,
        discountAmount: data.discountAmount,
      });
      setCouponInput(data.code);
      showToast("کد تخفیف با موفقیت اعمال شد", "success");
    } finally {
      setCheckingCoupon(false);
    }
  }

  async function handleSubmitOrder(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail,
          city,
          address,
          postalCode,
          notes,
          shippingMethod,
          couponCode: appliedCoupon?.code ?? null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "خطا در ثبت سفارش");
        return;
      }
      setPlacedOrder(data.order);
      await refreshCart();
      showToast("سفارش شما با موفقیت ثبت شد", "success");
    } catch {
      setErrorMsg("ارتباط با سرور برقرار نشد");
    } finally {
      setSubmitting(false);
    }
  }

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 pb-16 pt-32 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="rounded-[32px] border border-[#D4A853]/35 bg-gradient-to-b from-[#131720] to-[#0B0D13] p-8 text-center shadow-2xl sm:p-10"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/35">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-2xl font-black text-[#F5F3EE] sm:text-3xl">
            سفارش شما با موفقیت ثبت شد
          </h1>
          <p className="mt-2 text-sm leading-7 text-white/60">
            از اعتماد شما به استودیو ویرا سپاسگزاریم. کارشناسان ما به‌زودی برای
            هماهنگی ارسال با شما تماس می‌گیرند.
          </p>

          <div className="mt-7 flex items-center justify-center gap-3 rounded-2xl border border-[#D4A853]/30 bg-[#07080B] px-5 py-4">
            <span className="text-xs text-white/55">کد رهگیری سفارش:</span>
            <span
              dir="ltr"
              className="font-mono text-xl font-extrabold tracking-wider text-[#E8C57B]"
            >
              {placedOrder.trackingCode}
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(placedOrder.trackingCode);
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
              className="rounded-lg border border-white/10 p-2 text-white/70 hover:text-white"
              aria-label="کپی کد رهگیری"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-300" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="mt-6 space-y-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 text-right text-xs">
            <div className="flex justify-between">
              <span className="text-white/50">گیرنده</span>
              <span className="font-semibold text-[#F5F3EE]">
                {placedOrder.customerName} ({placedOrder.city})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">تعداد اقلام</span>
              <span className="font-semibold text-[#F5F3EE]">
                {formatNumber(
                  placedOrder.items.reduce((s, i) => s + i.quantity, 0)
                )}{" "}
                عدد
              </span>
            </div>
            <div className="flex justify-between border-t border-white/[0.07] pt-2.5 text-sm">
              <span className="text-white/70">مبلغ کل نهایی</span>
              <span className="font-extrabold text-[#E8C57B]">
                {formatPrice(placedOrder.totalAmount)}
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={`/orders?tracking=${placedOrder.trackingCode}`}
              className="btn-gold inline-flex h-12 items-center gap-2 rounded-2xl px-6 text-sm font-extrabold"
            >
              <span>پیگیری لحظه‌ای سفارش</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex h-12 items-center rounded-2xl border border-white/12 bg-white/[0.03] px-6 text-sm font-semibold text-[#F5F3EE] hover:border-white/25"
            >
              بازگشت به فروشگاه
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1380px] px-4 pb-16 pt-28 sm:px-6 lg:px-10">
      <div className="mb-8">
        <span className="text-xs font-semibold text-[#D4A853]">
          نهایی‌سازی خرید
        </span>
        <h1 className="mt-2 text-2xl font-black text-[#F5F3EE] sm:text-4xl">
          تکمیل اطلاعات و ثبت سفارش
        </h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/[0.02] py-20 text-center">
          <ShoppingBag className="h-10 w-10 text-white/30" />
          <h2 className="mt-4 text-lg font-bold text-[#F5F3EE]">
            سبد خرید شما خالی است
          </h2>
          <p className="mt-1.5 text-xs text-white/50">
            پیش از تکمیل سفارش، حداقل یک محصول از کلکسیون انتخاب کنید.
          </p>
          <Link
            href="/#catalog"
            className="btn-gold mt-6 inline-flex h-11 items-center gap-2 rounded-2xl px-6 text-xs font-extrabold"
          >
            <span>مشاهده محصولات</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmitOrder}
          className="grid gap-8 lg:grid-cols-12"
        >
          {/* Customer & Shipping Form */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-white/[0.08] bg-[#0F131B] p-6 sm:p-8">
              <h2 className="text-base font-extrabold text-[#F5F3EE]">
                ۱. مشخصات گیرنده و نشانی تحویل
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-white/60">
                    نام و نام خانوادگی *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثلاً: آریا شمس"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60">
                    شماره موبایل *
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="09123456789"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-left text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60">شهر *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="تهران"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60">
                    ایمیل (اختیاری)
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-left text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-white/60">
                    نشانی کامل پستی *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="محله، خیابان اصلی، کوچه، پلاک، واحد..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#07080B] p-3.5 text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60">
                    کد پستی (اختیاری)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="1987654321"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-left text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60">
                    توضیحات سفارش (اختیاری)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="ساعت ترجیحی تحویل یا متن کارت هدیه"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-[#0F131B] p-6 sm:p-8">
              <h2 className="text-base font-extrabold text-[#F5F3EE]">
                ۲. شیوه ارسال و بسته‌بندی
              </h2>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setShippingMethod("express")}
                  className={cn(
                    "flex flex-col rounded-2xl border p-4 text-right transition-all",
                    shippingMethod === "express"
                      ? "border-[#D4A853] bg-[#D4A853]/10"
                      : "border-white/10 bg-[#07080B]/70 hover:border-white/25"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <Truck className="h-5 w-5 text-[#E8C57B]" />
                    <span className="text-xs font-bold text-emerald-300">
                      {afterDiscount >= FREE_SHIPPING_THRESHOLD
                        ? "رایگان"
                        : formatPrice(EXPRESS_SHIPPING_COST)}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#F5F3EE]">
                    ارسال اکسپرس بیمه‌شده
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    تحویل ۲۴ تا ۴۸ ساعته در سراسر کشور
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingMethod("vip")}
                  className={cn(
                    "flex flex-col rounded-2xl border p-4 text-right transition-all",
                    shippingMethod === "vip"
                      ? "border-[#D4A853] bg-[#D4A853]/10"
                      : "border-white/10 bg-[#07080B]/70 hover:border-white/25"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <Gift className="h-5 w-5 text-[#E8C57B]" />
                    <span className="text-xs font-bold text-[#E8C57B]">
                      {afterDiscount >= FREE_SHIPPING_THRESHOLD * 3
                        ? "رایگان"
                        : formatPrice(VIP_SHIPPING_COST)}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#F5F3EE]">
                    پیک ویژه + جعبه هدیه ویرا
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    بسته‌بندی لوکس با روبان طلایی و تحویل همان‌روز تهران
                  </p>
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-white/[0.09] bg-[#0F131B] p-6 sm:p-7">
              <h2 className="text-base font-extrabold text-[#F5F3EE]">
                خلاصه سفارش ({formatNumber(cartItems.length)} ردیف کالا)
              </h2>

              <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pl-1">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-[#0A0C12] p-2.5"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#F5F3EE]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/45">
                        {formatNumber(item.quantity)} عدد
                        {item.selectedColor ? ` • ${item.selectedColor}` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[#E8C57B]">
                      {formatPrice(item.lineTotal)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Coupon box */}
              <div className="mt-5 border-t border-white/[0.08] pt-5">
                <label className="flex items-center gap-1.5 text-xs text-white/65">
                  <Tag className="h-3.5 w-3.5 text-[#D4A853]" />
                  <span>کد تخفیف</span>
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="VIRA15"
                    className="h-10 flex-1 rounded-xl border border-white/10 bg-[#07080B] px-3 text-left font-mono text-xs uppercase text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={checkingCoupon}
                    onClick={() => applyCoupon()}
                    className="rounded-xl border border-[#D4A853]/40 bg-[#D4A853]/12 px-4 text-xs font-bold text-[#E8C57B] hover:bg-[#D4A853]/25"
                  >
                    اعمال
                  </button>
                </div>
                <div className="mt-2 flex items-center gap-2 text-[11px]">
                  <span className="text-white/40">کدهای فعال:</span>
                  {["VIRA15", "WELCOME10"].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => applyCoupon(code)}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#E8C57B] hover:border-[#D4A853]/50"
                    >
                      {code}
                    </button>
                  ))}
                </div>
                {appliedCoupon && (
                  <p className="mt-2 text-xs text-emerald-300">
                    {appliedCoupon.label} اعمال شد.
                  </p>
                )}
                {couponError && (
                  <p className="mt-2 text-xs text-rose-300">{couponError}</p>
                )}
              </div>

              {/* Totals */}
              <div className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5 text-xs">
                <div className="flex justify-between text-white/65">
                  <span>جمع کالاها</span>
                  <span>{formatPrice(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-300">
                    <span>تخفیف ({appliedCoupon?.code})</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-white/65">
                  <span>هزینه ارسال</span>
                  <span>
                    {shippingCost === 0 ? "رایگان" : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/[0.08] pt-3 text-base font-black">
                  <span className="text-[#F5F3EE]">مبلغ قابل پرداخت</span>
                  <span className="text-[#E8C57B]">
                    {formatPrice(totalAmount)}
                  </span>
                </div>
              </div>

              {errorMsg && (
                <p className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-gold mt-6 flex h-13 w-full items-center justify-center gap-2 rounded-2xl text-sm font-extrabold disabled:opacity-50"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>
                  {submitting ? "در حال ثبت سفارش..." : "تایید و ثبت نهایی سفارش"}
                </span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
