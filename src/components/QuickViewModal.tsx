"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { useStore } from "./StoreProvider";
import {
  cn,
  formatDecimal,
  formatNumber,
  formatPrice,
  getDiscountPercent,
} from "@/lib/format";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    wishlistIds,
    toggleWishlist,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColor(quickViewProduct.colors[0]?.name ?? "");
      setQuantity(1);
    }
  }, [quickViewProduct]);

  const isWishlisted = quickViewProduct
    ? wishlistIds.includes(quickViewProduct.id)
    : false;
  const discount = quickViewProduct
    ? getDiscountPercent(quickViewProduct.price, quickViewProduct.compareAtPrice)
    : 0;

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 bg-black/78 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-hidden overflow-y-auto rounded-3xl border border-white/12 bg-[#0E1118] shadow-[0_35px_100px_rgba(0,0,0,0.85)] md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              className="absolute left-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white/80 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white"
              aria-label="بستن پنجره"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Product Visual */}
            <div className="relative aspect-square overflow-hidden bg-[#07080B] md:aspect-auto md:min-h-[440px]">
              <img
                src={quickViewProduct.imageUrl}
                alt={quickViewProduct.name}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1118]/70 via-transparent to-transparent" />
              <div className="absolute right-4 top-4 flex flex-wrap gap-2">
                {quickViewProduct.badge && (
                  <span className="rounded-full border border-[#D4A853]/45 bg-[#07080B]/80 px-3 py-1 text-[11px] font-semibold text-[#E8C57B] backdrop-blur-md">
                    {quickViewProduct.badge}
                  </span>
                )}
                {discount > 0 && (
                  <span className="rounded-full bg-rose-500/90 px-2.5 py-1 text-[11px] font-bold text-white">
                    {formatNumber(discount)}٪ تخفیف
                  </span>
                )}
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-white/50">
                  <span>{quickViewProduct.categoryName}</span>
                  <span dir="ltr" className="font-mono text-[11px] text-white/40">
                    {quickViewProduct.sku}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-extrabold leading-snug text-[#F5F3EE] sm:text-2xl">
                  {quickViewProduct.name}
                </h3>

                <div className="mt-3 flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 text-[#E8C57B]">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <strong className="font-bold">
                      {formatDecimal(quickViewProduct.rating)}
                    </strong>
                  </span>
                  <span className="text-white/40">
                    ({formatNumber(quickViewProduct.reviewCount)} دیدگاه)
                  </span>
                  <span className="text-white/20">•</span>
                  <span
                    className={
                      quickViewProduct.stock > 5
                        ? "text-emerald-300"
                        : quickViewProduct.stock > 0
                        ? "text-amber-300"
                        : "text-rose-300"
                    }
                  >
                    {quickViewProduct.stock > 0
                      ? `موجود (${formatNumber(quickViewProduct.stock)} عدد)`
                      : "ناموجود"}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-white/68">
                  {quickViewProduct.shortDescription}
                </p>

                {/* Color swatches */}
                {quickViewProduct.colors.length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs text-white/55">
                      رنگ و پرداخت:{" "}
                      <span className="font-semibold text-[#F5F3EE]">
                        {selectedColor}
                      </span>
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2.5">
                      {quickViewProduct.colors.map((c) => {
                        const active = selectedColor === c.name;
                        return (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() => setSelectedColor(c.name)}
                            className={cn(
                              "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all",
                              active
                                ? "scale-110 border-[#D4A853]"
                                : "border-white/20 hover:border-white/50"
                            )}
                            style={{ backgroundColor: c.hex }}
                            title={c.name}
                          >
                            {active && (
                              <Check className="h-3.5 w-3.5 text-white drop-shadow" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Mini specs */}
                {quickViewProduct.specs.length > 0 && (
                  <div className="mt-5 grid grid-cols-1 gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-xs">
                    {quickViewProduct.specs.slice(0, 3).map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-white/45">{spec.label}</span>
                        <span className="truncate font-medium text-[#F5F3EE]/90">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-extrabold text-[#E8C57B]">
                    {formatPrice(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.compareAtPrice &&
                    quickViewProduct.compareAtPrice > quickViewProduct.price && (
                      <span className="text-xs text-white/38 line-through">
                        {formatPrice(quickViewProduct.compareAtPrice)}
                      </span>
                    )}
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                  <div className="flex h-12 items-center rounded-2xl border border-white/12 bg-[#080A0F] px-1">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) =>
                          Math.min(quickViewProduct.stock, q + 1)
                        )
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-white/75 hover:bg-white/10"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-[#F5F3EE]">
                      {formatNumber(quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-white/75 hover:bg-white/10"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={adding || quickViewProduct.stock <= 0}
                    onClick={async () => {
                      setAdding(true);
                      const ok = await addToCart(
                        quickViewProduct.id,
                        quantity,
                        selectedColor,
                        true
                      );
                      setAdding(false);
                      if (ok) setQuickViewProduct(null);
                    }}
                    className="btn-gold flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl px-4 text-sm font-extrabold disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      {quickViewProduct.stock > 0
                        ? adding
                          ? "در حال افزودن..."
                          : "افزودن به سبد خرید"
                        : "ناموجود"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-colors",
                      isWishlisted
                        ? "border-rose-400/50 bg-rose-500/15 text-rose-300"
                        : "border-white/12 bg-white/[0.03] text-white/70 hover:text-white"
                    )}
                    aria-label="افزودن به علاقه‌مندی‌ها"
                  >
                    <Heart
                      className={cn("h-4 w-4", isWishlisted && "fill-current")}
                    />
                  </button>
                </div>

                <Link
                  href={`/products/${quickViewProduct.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 text-xs font-medium text-white/60 transition-colors hover:text-[#E8C57B]"
                >
                  <span>مشاهده صفحه کامل مشخصات و دیدگاه‌ها</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
