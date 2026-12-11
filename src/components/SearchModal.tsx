"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpLeft, Loader2, Search, X } from "lucide-react";
import { useStore } from "./StoreProvider";
import type { ProductDTO } from "@/lib/types";
import { formatPrice } from "@/lib/format";

const QUICK_TERMS = ["هدفون", "اسپیکر", "ساعت", "دوربین", "کیبورد", "چراغ"];

export function SearchModal() {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (query.trim()) {
          params.set("q", query.trim());
        } else {
          params.set("featured", "1");
        }
        params.set("limit", "8");
        const res = await fetch(`/api/products?${params.toString()}`);
        if (!res.ok) return;
        const data = await res.json();
        if (active) setResults(data.products ?? []);
      } finally {
        if (active) setLoading(false);
      }
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, isSearchOpen]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-20 sm:pt-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-white/12 bg-[#0D1017]/96 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-[#D4A853]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی نام محصول، دسته‌بندی یا کد کالا (مثلاً VR-H100)..."
                className="w-full bg-transparent text-sm text-[#F5F3EE] placeholder:text-white/40 focus:outline-none"
              />
              {loading && (
                <Loader2 className="h-4 w-4 animate-spin text-[#D4A853]" />
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg border border-white/10 p-1.5 text-white/60 hover:text-white"
                aria-label="بستن جستجو"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick filter chips */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.06] px-5 py-3">
              <span className="text-[11px] text-white/40">پیشنهادها:</span>
              {QUICK_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/75 transition-colors hover:border-[#D4A853]/45 hover:text-[#E8C57B]"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-3">
              <p className="px-3 pb-2 text-[11px] font-medium text-white/45">
                {query.trim() ? "نتایج جستجو" : "محصولات منتخب ویرا"}
              </p>

              {results.length === 0 && !loading ? (
                <div className="py-12 text-center text-sm text-white/50">
                  محصولی مطابق با «{query}» یافت نشد.
                </div>
              ) : (
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center gap-3 rounded-2xl border border-transparent p-2.5 transition-all hover:border-white/10 hover:bg-white/[0.04]"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#07080B]">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#F5F3EE] group-hover:text-[#E8C57B]">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-white/45">
                          {product.categoryName}
                        </p>
                        <p className="mt-1 text-xs font-bold text-[#D4A853]">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <ArrowUpLeft className="h-4 w-4 shrink-0 text-white/25 transition-all group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8C57B]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
