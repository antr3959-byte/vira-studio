"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpLeft,
  Camera,
  Headphones,
  Keyboard,
  Lamp,
  Sparkles,
  Watch,
} from "lucide-react";
import type { CategoryDTO } from "@/lib/types";
import { cn, formatNumber } from "@/lib/format";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Headphones,
  Watch,
  Camera,
  Keyboard,
  Lamp,
  Sparkles,
};

export function CategoryBento({
  categories,
  onSelectCategory,
}: {
  categories: CategoryDTO[];
  onSelectCategory: (slug: string) => void;
}) {
  return (
    <section
      id="categories"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-4 pt-20 sm:px-6 lg:px-10"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold tracking-wider text-[#D4A853]">
            دسته‌بندی‌های تخصصی
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#F5F3EE] sm:text-4xl">
            جهان طراحی و فناوری در ۶ کلکسیون
          </h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-white/58">
          روی هر دسته‌بندی کلیک کنید تا محصولات منتخب آن بخش با فیلتر زنده در
          کاتالوگ نمایش داده شوند.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {categories.map((cat, idx) => {
          const Icon = ICON_MAP[cat.iconName] ?? Sparkles;
          // Crisp architectural bento spanning across 12 columns
          const colSpan =
            idx === 0 || idx === 3
              ? "lg:col-span-5"
              : idx === 1 || idx === 4
              ? "lg:col-span-4"
              : "lg:col-span-3";

          return (
            <motion.button
              key={cat.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => onSelectCategory(cat.slug)}
              className={cn(
                "group relative flex h-[230px] flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0F131B] p-6 text-right transition-all duration-300 hover:border-[#D4A853]/55 hover:shadow-[0_24px_60px_-15px_rgba(212,168,83,0.22)]",
                colSpan
              )}
            >
              <img
                src={cat.imageUrl}
                alt={cat.name}
                className="absolute inset-0 h-full w-full object-cover object-center opacity-58 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-72"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080B]/95 via-[#07080B]/48 to-[#07080B]/22" />

              <div className="relative z-10 flex w-full items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 bg-black/45 text-[#E8C57B] backdrop-blur-md transition-colors group-hover:border-[#D4A853]/50 group-hover:bg-[#D4A853]/18">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-semibold text-[#F5F3EE]/90 backdrop-blur-md">
                  {formatNumber(cat.productCount ?? 0)} محصول
                </span>
              </div>

              <div className="relative z-10 flex w-full items-end justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-[#F5F3EE] transition-colors group-hover:text-[#E8C57B]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-white/65">
                    {cat.subtitle}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 backdrop-blur-md transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:border-[#D4A853] group-hover:bg-[#D4A853] group-hover:text-[#07080B]">
                  <ArrowUpLeft className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
