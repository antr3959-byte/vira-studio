"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ShoppingBag, Sparkles, Star } from "lucide-react";
import type { ProductDTO } from "@/lib/types";
import { AmbientCanvas } from "./AmbientCanvas";
import { useStore } from "./StoreProvider";
import {
  cn,
  formatDecimal,
  formatNumber,
  formatPrice,
  getDiscountPercent,
} from "@/lib/format";

const SLIDE_DURATION = 6800;

export function HeroShowcase({
  heroProducts,
  totalProductCount,
}: {
  heroProducts: ProductDTO[];
  totalProductCount: number;
}) {
  const slides = heroProducts.length > 0 ? heroProducts.slice(0, 3) : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [addingId, setAddingId] = useState<number | null>(null);
  const { addToCart } = useStore();

  // Subtle 3D interactive tilt on the flagship visual card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 24,
  });

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [slides.length, paused]);

  if (slides.length === 0) return null;
  const active = slides[activeIndex] ?? slides[0];
  const discount = getDiscountPercent(active.price, active.compareAtPrice);

  function handleStageMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleStageLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section
      className="relative overflow-hidden bg-[#07080B] pt-[84px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Interactive 60fps Canvas Backdrop */}
      <AmbientCanvas />

      {/* Subtle architectural dot-grid mask */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_20%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1380px] px-4 pb-12 pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Editorial Copy Column (RTL Right) */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A853]/30 bg-[#D4A853]/10 px-4 py-1.5 text-xs font-semibold text-[#E8C57B] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                کلکسیون جدید ۱۴۰۵ • {formatNumber(totalProductCount)} محصول
                منتخب
              </span>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mt-5 text-sm font-medium text-[#D4A853]/95">
                  {active.heroTagline ?? active.categoryName}
                </p>

                <h1 className="mt-2.5 text-3xl font-black leading-[1.22] tracking-tight text-[#F5F3EE] sm:text-5xl lg:text-[54px]">
                  {active.name.split(" ").slice(0, -2).join(" ")}{" "}
                  <span className="text-gold-gradient">
                    {active.name.split(" ").slice(-2).join(" ")}
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-8 text-white/68 sm:text-base">
                  {active.shortDescription}
                </p>

                {/* Price & Rating row */}
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl font-extrabold text-[#F5F3EE] sm:text-3xl">
                      {formatPrice(active.price)}
                    </span>
                    {active.compareAtPrice &&
                      active.compareAtPrice > active.price && (
                        <span className="text-sm text-white/40 line-through">
                          {formatPrice(active.compareAtPrice)}
                        </span>
                      )}
                  </div>
                  {discount > 0 && (
                    <span className="rounded-full bg-rose-500/18 px-3 py-1 text-xs font-bold text-rose-300 ring-1 ring-rose-400/30">
                      {formatNumber(discount)}٪ تخفیف ویژه
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/80">
                    <Star className="h-3.5 w-3.5 fill-[#D4A853] text-[#D4A853]" />
                    <strong className="font-bold">
                      {formatDecimal(active.rating)}
                    </strong>
                    <span className="text-white/40">از ۵</span>
                  </span>
                </div>

                {/* Primary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    disabled={addingId === active.id || active.stock <= 0}
                    onClick={async () => {
                      setAddingId(active.id);
                      await addToCart(
                        active.id,
                        1,
                        active.colors[0]?.name ?? "",
                        true
                      );
                      setAddingId(null);
                    }}
                    className="btn-gold inline-flex h-13 items-center gap-2.5 rounded-2xl px-7 text-sm font-extrabold disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      {addingId === active.id
                        ? "در حال افزودن..."
                        : "افزودن به سبد خرید"}
                    </span>
                  </button>

                  <Link
                    href={`/products/${active.slug}`}
                    className="inline-flex h-13 items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-6 text-sm font-semibold text-[#F5F3EE] backdrop-blur-md transition-all hover:border-[#D4A853]/50 hover:bg-white/[0.08]"
                  >
                    <span>بررسی تخصصی</span>
                    <ArrowLeft className="h-4 w-4 text-[#E8C57B]" />
                  </Link>

                  <a
                    href="#catalog"
                    className="inline-flex h-13 items-center px-3 text-sm font-medium text-white/65 transition-colors hover:text-[#E8C57B]"
                  >
                    مشاهده کلکسیون کامل
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Compact Slide Switcher with animated progress bar */}
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-xl">
              {slides.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border p-3 text-right transition-all duration-300",
                      isCurrent
                        ? "border-[#D4A853]/50 bg-[#141821]/90 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                        : "border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        dir="ltr"
                        className={cn(
                          "font-mono text-[10px] tracking-wider",
                          isCurrent ? "text-[#E8C57B]" : "text-white/40"
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        dir="ltr"
                        className="font-mono text-[10px] text-white/35"
                      >
                        {slide.sku}
                      </span>
                    </div>
                    <p
                      className={cn(
                        "mt-1 truncate text-xs font-bold",
                        isCurrent ? "text-[#F5F3EE]" : "text-white/60"
                      )}
                    >
                      {slide.name}
                    </p>
                    <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                      {isCurrent && (
                        <motion.div
                          key={`${slide.id}-${paused ? "p" : "r"}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: paused ? 0.3 : SLIDE_DURATION / 1000,
                            ease: "linear",
                          }}
                          className="h-full origin-right bg-gradient-to-l from-[#E8C57B] to-[#D4A853]"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Interactive Flagship Visual Stage (RTL Left) */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <div
              onMouseMove={handleStageMove}
              onMouseLeave={handleStageLeave}
              className="relative flex w-full max-w-[430px] items-center justify-center [perspective:1200px]"
            >
              {/* Ambient rotating golden architectural rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 flex items-center justify-center"
              >
                <div className="animate-orbit-slow h-[108%] w-[108%] rounded-full border border-dashed border-[#D4A853]/22" />
                <div className="animate-orbit-reverse absolute h-[86%] w-[86%] rounded-full border border-white/[0.07]">
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8C57B] shadow-[0_0_16px_#D4A853]" />
                </div>
              </div>

              {/* Glow backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#D4A853]/28 via-[#D4A853]/8 to-sky-400/10 blur-3xl"
              />

              {/* 3D tilted portrait showcase frame */}
              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] border border-white/14 bg-[#090A0E] shadow-[0_36px_95px_rgba(0,0,0,0.85)]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <img
                      src={active.imageUrl}
                      alt={active.name}
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080B]/90 via-transparent to-[#07080B]/15" />
                    <div className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-white/12" />
                  </motion.div>
                </AnimatePresence>

                {/* Minimal top badge */}
                <div className="absolute right-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-[#D4A853]/40 bg-[#07080B]/70 px-3 py-1 text-[11px] font-semibold text-[#E8C57B] backdrop-blur-md">
                    {active.badge ?? active.categoryName}
                  </span>
                </div>

                {/* Clean bottom spec strip */}
                {active.specs[0] && (
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-[#0B0D13]/75 px-4 py-3 backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] text-white/48">
                          {active.specs[0].label}
                        </p>
                        <p className="truncate text-xs font-bold text-[#F5F3EE]">
                          {active.specs[0].value}
                        </p>
                      </div>
                      <span
                        dir="ltr"
                        className="shrink-0 rounded-lg border border-[#D4A853]/30 bg-[#D4A853]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#E8C57B]"
                      >
                        {active.sku}
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
