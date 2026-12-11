"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "./StoreProvider";
import { formatNumber, formatPrice } from "@/lib/format";

export function WishlistDrawer() {
  const {
    isWishlistOpen,
    setWishlistOpen,
    wishlistItems,
    toggleWishlist,
    addToCart,
  } = useStore();

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 left-0 z-[75] flex w-full max-w-md flex-col border-r border-white/10 bg-[#0B0D13]/98 shadow-[0_0_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
            aria-label="لیست علاقه‌مندی‌ها"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/12 text-rose-300">
                  <Heart className="h-4 w-4 fill-current" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#F5F3EE]">
                    علاقه‌مندی‌ها
                  </h2>
                  <p className="text-xs text-white/50">
                    {formatNumber(wishlistItems.length)} محصول ذخیره‌شده
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-white/25 hover:text-white"
                aria-label="بستن"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {wishlistItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-white/35">
                    <Heart className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#F5F3EE]">
                    هنوز محصولی ذخیره نکرده‌اید
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-6 text-white/50">
                    با لمس نشان قلب روی هر محصول، آن را در لیست منتخب خود
                    نگهداری کنید.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {wishlistItems.map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-3.5 rounded-2xl border border-white/[0.08] bg-[#121620]/90 p-3"
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={() => setWishlistOpen(false)}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#07080B]"
                      >
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setWishlistOpen(false)}
                            className="truncate text-sm font-semibold text-[#F5F3EE] hover:text-[#E8C57B]"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            className="text-white/35 transition-colors hover:text-rose-400"
                            aria-label="حذف از علاقه‌مندی‌ها"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs font-bold text-[#E8C57B]">
                          {formatPrice(product.price)}
                        </p>
                        <button
                          type="button"
                          disabled={product.stock <= 0}
                          onClick={async () => {
                            const ok = await addToCart(
                              product.id,
                              1,
                              product.colors[0]?.name ?? "",
                              true
                            );
                            if (ok) setWishlistOpen(false);
                          }}
                          className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4A853]/35 bg-[#D4A853]/10 px-3 py-1 text-[11px] font-semibold text-[#E8C57B] transition-colors hover:bg-[#D4A853]/25 disabled:opacity-40"
                        >
                          <ShoppingBag className="h-3 w-3" />
                          <span>
                            {product.stock > 0 ? "افزودن به سبد" : "ناموجود"}
                          </span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
