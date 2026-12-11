"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  List,
  Loader2,
  Percent,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import type { CategoryDTO, ProductDTO } from "@/lib/types";
import { HeroShowcase } from "./HeroShowcase";
import { MarqueeRibbon } from "./MarqueeRibbon";
import { CategoryBento } from "./CategoryBento";
import { ProductCard } from "./ProductCard";
import { CraftsmanshipShowcase } from "./CraftsmanshipShowcase";
import { cn, formatNumber } from "@/lib/format";

const SORT_OPTIONS = [
  { value: "featured", label: "پیشنهاد ویرا" },
  { value: "newest", label: "جدیدترین‌ها" },
  { value: "discount", label: "بیشترین تخفیف" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "rating", label: "بالاترین امتیاز" },
];

export function HomeStorefront({
  categories,
  initialProducts,
  heroProducts,
}: {
  categories: CategoryDTO[];
  initialProducts: ProductDTO[];
  heroProducts: ProductDTO[];
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [products, setProducts] = useState<ProductDTO[]>(initialProducts);
  const [loading, setLoading] = useState(false);

  const isFirstRender = useRef(true);
  const catalogRef = useRef<HTMLElement>(null);

  const fetchFiltered = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeCategory !== "all") params.set("category", activeCategory);
      if (searchQuery.trim()) params.set("q", searchQuery.trim());
      if (sort !== "featured") params.set("sort", sort);
      if (onlyDiscounted) params.set("discounted", "1");

      const res = await fetch(`/api/products?${params.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = await res.json();
      setProducts(data.products ?? []);
    } finally {
      setLoading(false);
    }
  }, [activeCategory, searchQuery, sort, onlyDiscounted]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = setTimeout(() => {
      fetchFiltered();
    }, 180);
    return () => clearTimeout(timer);
  }, [fetchFiltered]);

  function handleSelectCategoryFromBento(slug: string) {
    setActiveCategory(slug);
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleResetFilters() {
    setActiveCategory("all");
    setSearchQuery("");
    setSort("featured");
    setOnlyDiscounted(false);
  }

  const hasActiveFilters =
    activeCategory !== "all" ||
    searchQuery.trim().length > 0 ||
    sort !== "featured" ||
    onlyDiscounted;

  return (
    <>
      <HeroShowcase
        heroProducts={heroProducts}
        totalProductCount={initialProducts.length}
      />

      <MarqueeRibbon />

      <CategoryBento
        categories={categories}
        onSelectCategory={handleSelectCategoryFromBento}
      />

      {/* Full Expanded Product Catalog */}
      <section
        ref={catalogRef}
        id="catalog"
        className="mx-auto max-w-[1380px] scroll-mt-24 px-4 pt-24 sm:px-6 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#D4A853]">
              کاتالوگ کامل استودیو ویرا
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#F5F3EE] sm:text-4xl">
              کلکسیون محصولات مدرن{" "}
              <span className="text-lg font-semibold text-white/45 sm:text-2xl">
                ({formatNumber(products.length)} محصول)
              </span>
            </h2>
          </div>

          {/* Search + Sort + Layout Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در محصولات..."
                className="h-10 w-full rounded-xl border border-white/10 bg-[#0F131B] pl-3 pr-10 text-xs text-[#F5F3EE] placeholder:text-white/40 focus:border-[#D4A853]/60 focus:outline-none"
              />
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-[#D4A853]" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="مرتب‌سازی محصولات"
                className="h-10 cursor-pointer rounded-xl border border-white/10 bg-[#0F131B] pl-3 pr-9 text-xs font-medium text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    className="bg-[#0E1117] text-[#F5F3EE]"
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setOnlyDiscounted((p) => !p)}
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-all",
                onlyDiscounted
                  ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                  : "border-white/10 bg-[#0F131B] text-white/70 hover:border-white/25 hover:text-white"
              )}
            >
              <Percent className="h-3.5 w-3.5" />
              <span>تخفیف‌دارها</span>
            </button>

            <div className="hidden items-center rounded-xl border border-white/10 bg-[#0F131B] p-1 sm:flex">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                  viewMode === "grid"
                    ? "bg-[#D4A853]/20 text-[#E8C57B]"
                    : "text-white/50 hover:text-white"
                )}
                aria-label="نمایش شبکه‌ای"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                  viewMode === "list"
                    ? "bg-[#D4A853]/20 text-[#E8C57B]"
                    : "text-white/50 hover:text-white"
                )}
                aria-label="نمایش لیستی"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Animated Category Filter Tabs */}
        <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
              activeCategory === "all"
                ? "text-[#07080B]"
                : "border border-white/10 bg-white/[0.025] text-white/70 hover:text-white"
            )}
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId="activeCategoryPill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-gradient-to-l from-[#E8C57B] to-[#D4A853]"
              />
            )}
            <span className="relative z-10">
              همه محصولات ({formatNumber(initialProducts.length)})
            </span>
          </button>

          {categories.map((cat) => {
            const active = activeCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "text-[#07080B]"
                    : "border border-white/10 bg-white/[0.025] text-white/70 hover:text-white"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-l from-[#E8C57B] to-[#D4A853]"
                  />
                )}
                <span className="relative z-10">
                  {cat.name} ({formatNumber(cat.productCount ?? 0)})
                </span>
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="mr-auto inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs text-white/55 transition-colors hover:text-[#E8C57B]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>پاک‌سازی فیلترها</span>
            </button>
          )}
        </div>

        {/* Product Grid / List */}
        <div className="relative mt-7 min-h-[260px]">
          {loading && (
            <div className="pointer-events-none absolute inset-x-0 top-6 z-30 flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A853]/40 bg-[#0D1017]/90 px-4 py-2 text-xs text-[#E8C57B] shadow-xl backdrop-blur-md">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>در حال به‌روزرسانی کلکسیون...</span>
              </div>
            </div>
          )}

          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/[0.015] py-20 text-center">
              <p className="text-base font-bold text-[#F5F3EE]">
                محصولی با این مشخصات یافت نشد
              </p>
              <p className="mt-2 text-xs text-white/50">
                می‌توانید فیلترها را بازنشانی کنید یا عبارت دیگری جستجو نمایید.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-gold mt-5 rounded-xl px-5 py-2.5 text-xs font-bold"
              >
                نمایش همه محصولات
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div
              className={cn(
                "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 transition-opacity duration-200",
                loading && "opacity-55"
              )}
            >
              {products.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                  viewMode="grid"
                />
              ))}
            </div>
          ) : (
            <div
              className={cn(
                "grid grid-cols-1 gap-4 lg:grid-cols-2 transition-opacity duration-200",
                loading && "opacity-55"
              )}
            >
              {products.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                  viewMode="list"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CraftsmanshipShowcase productCount={initialProducts.length} />
    </>
  );
}
