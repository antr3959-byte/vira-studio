"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "./StoreProvider";
import {
  formatNumber,
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
} from "@/lib/format";

export function CartDrawer() {
  const {
    isCartOpen,
    setCartOpen,
    cartItems,
    cartSubtotal,
    cartCount,
    cartLoading,
    updateCartItemQuantity,
    removeCartItem,
  } = useStore();

  const progress = Math.min(
    100,
    Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 left-0 z-[75] flex w-full max-w-md flex-col border-r border-white/10 bg-[#0B0D13]/98 shadow-[0_0_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
            aria-label="سبد خرید"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4A853]/15 text-[#E8C57B]">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#F5F3EE]">
                    سبد خرید
                  </h2>
                  <p className="text-xs text-white/50">
                    {formatNumber(cartCount)} کالا در سبد شما
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-white/25 hover:text-white"
                aria-label="بستن سبد خرید"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping bar */}
            {cartItems.length > 0 && (
              <div className="border-b border-white/[0.06] bg-white/[0.02] px-6 py-3.5">
                <div className="flex items-center gap-2 text-xs">
                  <Truck className="h-4 w-4 shrink-0 text-[#D4A853]" />
                  {remaining === 0 ? (
                    <span className="font-medium text-emerald-300">
                      ارسال اکسپرس این سفارش برای شما رایگان است
                    </span>
                  ) : (
                    <span className="text-white/70">
                      <strong className="text-[#E8C57B]">
                        {formatPrice(remaining)}
                      </strong>{" "}
                      تا ارسال اکسپرس رایگان
                    </span>
                  )}
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-l from-[#E8C57B] to-[#B88938]"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-white/35">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#F5F3EE]">
                    سبد خرید شما خالی است
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-6 text-white/50">
                    از کلکسیون محصولات مدرن و دست‌چین‌شده ویرا دیدن کنید و
                    انتخاب‌های خود را به سبد بیفزایید.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 rounded-full border border-[#D4A853]/40 bg-[#D4A853]/12 px-5 py-2.5 text-xs font-semibold text-[#E8C57B] transition-colors hover:bg-[#D4A853]/20"
                  >
                    مشاهده محصولات
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  <AnimatePresence initial={false}>
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        className="flex gap-3.5 rounded-2xl border border-white/[0.08] bg-[#121620]/90 p-3"
                      >
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#07080B]"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={() => setCartOpen(false)}
                                className="block truncate text-sm font-semibold text-[#F5F3EE] hover:text-[#E8C57B]"
                              >
                                {item.name}
                              </Link>
                              {item.selectedColor && (
                                <p className="mt-0.5 text-[11px] text-white/45">
                                  رنگ: {item.selectedColor}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              disabled={cartLoading}
                              onClick={() => removeCartItem(item.id)}
                              className="text-white/35 transition-colors hover:text-rose-400"
                              aria-label="حذف محصول"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-white/10 bg-[#0A0C12] p-0.5">
                              <button
                                type="button"
                                disabled={cartLoading || item.quantity >= item.stock}
                                onClick={() =>
                                  updateCartItemQuantity(
                                    item.id,
                                    item.quantity + 1
                                  )
                                }
                                className="flex h-6 w-6 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-35"
                                aria-label="افزایش تعداد"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-[#F5F3EE]">
                                {formatNumber(item.quantity)}
                              </span>
                              <button
                                type="button"
                                disabled={cartLoading}
                                onClick={() =>
                                  updateCartItemQuantity(
                                    item.id,
                                    item.quantity - 1
                                  )
                                }
                                className="flex h-6 w-6 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-35"
                                aria-label="کاهش تعداد"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="text-xs font-bold text-[#E8C57B]">
                              {formatPrice(item.lineTotal)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-white/[0.08] bg-[#090B10] px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">جمع کل سبد خرید</span>
                  <span className="text-base font-extrabold text-[#F5F3EE]">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-white/45">
                  امکان ثبت کد تخفیف (مانند VIRA15) در مرحله تسویه حساب فراهم
                  است.
                </p>

                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="btn-gold mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-sm font-extrabold"
                >
                  <span>ادامه و تکمیل سفارش</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
