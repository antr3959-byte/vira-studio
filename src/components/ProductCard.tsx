"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Eye,
  GitCompareArrows,
  Heart,
  ShoppingBag,
  Star,
} from "lucide-react";
import type { ProductDTO } from "@/lib/types";
import { useStore } from "./StoreProvider";
import {
  cn,
  formatDecimal,
  formatNumber,
  formatPrice,
  getDiscountPercent,
} from "@/lib/format";

export function ProductCard({
  product,
  index = 0,
  viewMode = "grid",
}: {
  product: ProductDTO;
  index?: number;
  viewMode?: "grid" | "list";
}) {
  const {
    addToCart,
    wishlistIds,
    toggleWishlist,
    compareItems,
    toggleCompare,
    setQuickViewProduct,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? ""
  );
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);
  const isCompared = compareItems.some((i) => i.id === product.id);
  const discount = getDiscountPercent(product.price, product.compareAtPrice);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  }

  async function handleAdd() {
    if (product.stock <= 0 || justAdded) return;
    const ok = await addToCart(product.id, 1, selectedColor, false);
    if (ok) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1500);
    }
  }

  if (viewMode === "list") {
    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, delay: Math.min(index * 0.03, 0.25) }}
        className="group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0F131C]/92 p-4 transition-all duration-300 hover:border-[#D4A853]/45 sm:flex-row sm:items-center sm:p-5"
      >
        <Link
          href={`/products/${product.slug}`}
          className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-[#07080B] sm:aspect-square sm:w-44"
        >
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {discount > 0 && (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-rose-500/90 px-2.5 py-0.5 text-[10px] font-bold text-white">
              {formatNumber(discount)}٪-
            </span>
          )}
        </Link>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/45">
              <span>{product.categoryName}</span>
              <span>•</span>
              <span dir="ltr" className="font-mono text-[11px]">
                {product.sku}
              </span>
              {product.badge && (
                <span className="rounded-full border border-[#D4A853]/35 bg-[#D4A853]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#E8C57B]">
                  {product.badge}
                </span>
              )}
            </div>
            <Link
              href={`/products/${product.slug}`}
              className="mt-1.5 block text-lg font-bold text-[#F5F3EE] transition-colors group-hover:text-[#E8C57B]"
            >
              {product.name}
            </Link>
            <p className="mt-1.5 line-clamp-2 text-xs leading-6 text-white/60">
              {product.shortDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-3">
            <div className="flex items-baseline gap-2.5">
              <span className="text-lg font-extrabold text-[#E8C57B]">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice &&
                product.compareAtPrice > product.price && (
                  <span className="text-xs text-white/35 line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl border transition-colors",
                  isWishlisted
                    ? "border-rose-400/50 bg-rose-500/15 text-rose-300"
                    : "border-white/10 bg-white/[0.03] text-white/65 hover:text-white"
                )}
                aria-label="علاقه‌مندی"
              >
                <Heart
                  className={cn("h-4 w-4", isWishlisted && "fill-current")}
                />
              </button>
              <button
                type="button"
                onClick={() => setQuickViewProduct(product)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/65 transition-colors hover:border-[#D4A853]/45 hover:text-[#E8C57B]"
                aria-label="مشاهده سریع"
              >
                <Eye className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={handleAdd}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-bold transition-all disabled:opacity-45",
                  justAdded
                    ? "bg-emerald-500 text-[#07080B]"
                    : "btn-gold"
                )}
              >
                {justAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>اضافه شد</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>
                      {product.stock > 0 ? "افزودن به سبد" : "ناموجود"}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.4,
        delay: Math.min((index % 4) * 0.05, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="group relative flex flex-col overflow-hidden rounded-[26px] border border-white/[0.08] bg-gradient-to-b from-[#131721] to-[#0B0D13] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4A853]/48 hover:shadow-[0_28px_65px_-20px_rgba(0,0,0,0.85),0_0_40px_-15px_rgba(212,168,83,0.28)]"
    >
      {/* Cursor-tracking golden specular spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: spot.active
            ? `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(212,168,83,0.12), transparent 65%)`
            : undefined,
        }}
      />

      {/* Image stage */}
      <div className="relative aspect-square overflow-hidden bg-[#07080B]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D13]/65 via-transparent to-transparent" />
        </Link>

        {/* Top-right badges */}
        <div className="pointer-events-none absolute right-3 top-3 z-20 flex flex-col items-end gap-1.5">
          {product.badge && (
            <span className="rounded-full border border-[#D4A853]/40 bg-[#07080B]/78 px-2.5 py-0.5 text-[10px] font-semibold text-[#E8C57B] backdrop-blur-md">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full bg-rose-500/90 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
              {formatNumber(discount)}٪ تخفیف
            </span>
          )}
        </div>

        {/* Top-left quick action rail */}
        <div className="absolute left-3 top-3 z-20 flex flex-col gap-1.5 opacity-95 transition-all duration-300 sm:translate-x-[-6px] sm:opacity-0 sm:group-hover:translate-x-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all",
              isWishlisted
                ? "border-rose-400/60 bg-rose-500/25 text-rose-300"
                : "border-white/15 bg-black/55 text-white/80 hover:border-[#D4A853]/60 hover:text-white"
            )}
            aria-label="ذخیره در علاقه‌مندی‌ها"
            title="علاقه‌مندی"
          >
            <Heart className={cn("h-3.5 w-3.5", isWishlisted && "fill-current")} />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white/80 backdrop-blur-md transition-all hover:border-[#D4A853]/60 hover:text-[#E8C57B]"
            aria-label="مشاهده سریع"
            title="مشاهده سریع"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(product)}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all",
              isCompared
                ? "border-[#D4A853] bg-[#D4A853] text-[#07080B]"
                : "border-white/15 bg-black/55 text-white/80 hover:border-[#D4A853]/60 hover:text-[#E8C57B]"
            )}
            aria-label="مقایسه محصول"
            title="مقایسه"
          >
            <GitCompareArrows className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Low stock micro pill */}
        {product.stock === 0 && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/55 backdrop-blur-[2px]">
            <span className="rounded-full border border-white/20 bg-black/75 px-4 py-1 text-xs font-bold text-white/85">
              ناموجود
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="relative z-20 flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-white/45">
            <span className="truncate">{product.categoryName}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[#E8C57B]">
              <Star className="h-3 w-3 fill-current" />
              <span className="font-semibold">
                {formatDecimal(product.rating)}
              </span>
            </span>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="mt-1.5 line-clamp-1 block text-[15px] font-bold text-[#F5F3EE] transition-colors group-hover:text-[#E8C57B]"
          >
            {product.name}
          </Link>

          {/* Interactive color swatches + SKU */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {product.colors.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    aria-label={`رنگ ${c.name}`}
                    className={cn(
                      "h-4 w-4 rounded-full border transition-transform",
                      active
                        ? "scale-115 border-[#D4A853] ring-2 ring-[#D4A853]/30"
                        : "border-white/25 hover:scale-110"
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                );
              })}
            </div>
            <span dir="ltr" className="font-mono text-[10px] text-white/35">
              {product.sku}
            </span>
          </div>
        </div>

        {/* Price + Quick Add */}
        <div className="mt-4 flex items-end justify-between gap-2 border-t border-white/[0.06] pt-3.5">
          <div className="min-w-0">
            {product.compareAtPrice && product.compareAtPrice > product.price ? (
              <p className="text-[11px] text-white/35 line-through">
                {formatPrice(product.compareAtPrice)}
              </p>
            ) : (
              <p className="text-[10px] text-white/35">
                {product.stock <= 5 && product.stock > 0
                  ? `تنها ${formatNumber(product.stock)} عدد باقی مانده`
                  : "موجود در انبار"}
              </p>
            )}
            <p className="truncate text-sm font-extrabold text-[#F5F3EE] sm:text-[15px]">
              {formatPrice(product.price)}
            </p>
          </div>

          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={handleAdd}
            className={cn(
              "inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-all disabled:cursor-not-allowed disabled:opacity-40",
              justAdded
                ? "bg-emerald-500 text-[#07080B]"
                : "border border-[#D4A853]/38 bg-[#D4A853]/12 text-[#E8C57B] hover:border-[#D4A853] hover:bg-[#D4A853] hover:text-[#07080B]"
            )}
            aria-label={`افزودن ${product.name} به سبد خرید`}
          >
            {justAdded ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <ShoppingBag className="h-3.5 w-3.5" />
            )}
            <span>{justAdded ? "شد" : "خرید"}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
