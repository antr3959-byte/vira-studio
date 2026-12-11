"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { GitCompareArrows, ShoppingBag, Star, X } from "lucide-react";
import { useStore } from "./StoreProvider";
import { formatDecimal, formatNumber, formatPrice } from "@/lib/format";

export function CompareBar() {
  const {
    compareItems,
    toggleCompare,
    clearCompare,
    isCompareModalOpen,
    setCompareModalOpen,
    addToCart,
  } = useStore();

  return (
    <>
      <AnimatePresence>
        {compareItems.length > 0 && !isCompareModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-5 left-1/2 z-50 flex w-[94vw] max-w-xl -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-[#D4A853]/35 bg-[#0D1017]/95 px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
              <GitCompareArrows className="h-4 w-4 shrink-0 text-[#D4A853]" />
              {compareItems.map((item) => (
                <div
                  key={item.id}
                  className="flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-1 pl-2 pr-1"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-7 w-7 rounded-lg object-cover"
                  />
                  <span className="max-w-[90px] truncate text-[11px] text-white/85">
                    {item.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(item)}
                    className="text-white/40 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs text-white/50 hover:text-white"
              >
                حذف
              </button>
              <button
                type="button"
                disabled={compareItems.length < 2}
                onClick={() => setCompareModalOpen(true)}
                className="btn-gold rounded-xl px-4 py-2 text-xs font-bold disabled:opacity-45"
              >
                مقایسه ({formatNumber(compareItems.length)})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Comparison Modal */}
      <AnimatePresence>
        {isCompareModalOpen && (
          <div className="fixed inset-0 z-[85] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCompareModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              className="relative z-10 max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0D1017] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <GitCompareArrows className="h-5 w-5 text-[#D4A853]" />
                  <h3 className="text-lg font-bold text-[#F5F3EE]">
                    مقایسه تخصصی محصولات
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareModalOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {compareItems.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#131722] p-4"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#07080B]">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-3 text-[11px] text-white/45">
                      {product.categoryName} •{" "}
                      <span dir="ltr" className="font-mono">
                        {product.sku}
                      </span>
                    </p>
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setCompareModalOpen(false)}
                      className="mt-1 text-sm font-bold text-[#F5F3EE] hover:text-[#E8C57B]"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#E8C57B]">
                        {formatPrice(product.price)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-amber-300">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {formatDecimal(product.rating)}
                      </span>
                    </div>

                    <div className="mt-4 flex-1 space-y-2 border-t border-white/[0.07] pt-3 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-white/45">موجودی</span>
                        <span className="text-emerald-300">
                          {product.stock > 0
                            ? `${formatNumber(product.stock)} عدد`
                            : "ناموجود"}
                        </span>
                      </div>
                      {product.specs.slice(0, 4).map((s) => (
                        <div key={s.label} className="flex justify-between gap-3">
                          <span className="shrink-0 text-white/45">
                            {s.label}
                          </span>
                          <span className="truncate text-left text-white/85">
                            {s.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      disabled={product.stock <= 0}
                      onClick={() => {
                        addToCart(
                          product.id,
                          1,
                          product.colors[0]?.name ?? "",
                          true
                        );
                        setCompareModalOpen(false);
                      }}
                      className="btn-gold mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl text-xs font-bold disabled:opacity-45"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>افزودن به سبد خرید</span>
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
