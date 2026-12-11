"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useStore } from "./StoreProvider";
import { cn, formatNumber } from "@/lib/format";

const NAV_LINKS = [
  { label: "کلکسیون", href: "/#catalog" },
  { label: "دسته‌بندی‌ها", href: "/#categories" },
  { label: "مهندسی و متریال", href: "/#craftsmanship" },
  { label: "پیگیری سفارش", href: "/orders" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const {
    cartCount,
    wishlistIds,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
  } = useStore();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-[#07080B]/82 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "border-b border-transparent bg-gradient-to-b from-[#07080B]/80 to-transparent"
        )}
      >
        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="absolute inset-x-0 top-0 h-[2px] origin-right bg-gradient-to-l from-[#D4A853] via-[#F3DDA8] to-[#D4A853]"
        />

        <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4A853]/35 bg-gradient-to-br from-[#D4A853]/20 via-[#0E1117] to-[#07080B] shadow-[0_0_25px_rgba(212,168,83,0.18)] transition-transform duration-300 group-hover:scale-105">
              <svg
                viewBox="0 0 32 32"
                className="h-5 w-5 text-[#E8C57B]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 8L16 25L26 8"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="16" cy="10" r="2.2" fill="currentColor" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-extrabold tracking-tight text-[#F5F3EE]">
                ویـرا
              </span>
              <span
                dir="ltr"
                className="mt-0.5 font-mono text-[10px] font-medium tracking-[0.26em] text-[#D4A853]/90"
              >
                VIRA STUDIO
              </span>
            </div>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="منوی اصلی">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/orders" && pathname.startsWith("/orders");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "text-[#E8C57B]"
                      : "text-[#F5F3EE]/78 hover:bg-white/[0.05] hover:text-[#F5F3EE]"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-4 bottom-1 h-[1.5px] rounded-full bg-[#D4A853]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-10 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 text-white/80 transition-all hover:border-[#D4A853]/40 hover:bg-white/[0.07] hover:text-white"
              aria-label="جستجوی محصولات"
              title="جستجو (Ctrl+K)"
            >
              <Search className="h-4 w-4" />
              <span className="hidden text-xs text-white/55 lg:inline">
                جستجو...
              </span>
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-white/80 transition-all hover:border-[#D4A853]/40 hover:bg-white/[0.07] hover:text-[#E8C57B]"
              aria-label="علاقه‌مندی‌ها"
              title="علاقه‌مندی‌ها"
            >
              <Heart className="h-4 w-4" />
              {wishlistIds.length > 0 && (
                <span className="absolute -left-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-white/15 px-1 text-[10px] font-bold text-[#F5F3EE] ring-1 ring-white/25 backdrop-blur-md">
                  {formatNumber(wishlistIds.length)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex h-10 items-center gap-2 rounded-full border border-[#D4A853]/35 bg-[#D4A853]/12 px-3.5 text-[#E8C57B] transition-all hover:border-[#D4A853]/70 hover:bg-[#D4A853]/20"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden text-xs font-semibold sm:inline">
                سبد خرید
              </span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 450, damping: 22 }}
                  className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4A853] px-1 text-[11px] font-extrabold text-[#07080B]"
                >
                  {formatNumber(cartCount)}
                </motion.span>
              </AnimatePresence>
            </button>

            <Link
              href="/admin"
              className={cn(
                "hidden h-10 w-10 items-center justify-center rounded-full border transition-all sm:flex",
                pathname.startsWith("/admin")
                  ? "border-[#D4A853]/60 bg-[#D4A853]/15 text-[#E8C57B]"
                  : "border-white/[0.08] bg-white/[0.03] text-white/70 hover:border-white/25 hover:text-white"
              )}
              aria-label="پنل مدیریت استودیو"
              title="پنل مدیریت محصولات"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-white/80 md:hidden"
              aria-label="منو"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-[84px] z-50 rounded-3xl border border-white/10 bg-[#0D1017]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#F5F3EE]/90 transition-colors hover:bg-white/[0.06] hover:text-[#E8C57B]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-1 flex items-center gap-2 rounded-xl border border-[#D4A853]/25 bg-[#D4A853]/10 px-4 py-3 text-sm font-semibold text-[#E8C57B]"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>پنل مدیریت محصولات</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
