"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "خطا در ثبت ایمیل");
        return;
      }
      setStatus("success");
      setMessage(data.message ?? "عضویت شما با موفقیت ثبت شد.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("ارتباط با سرور برقرار نشد.");
    }
  }

  return (
    <footer className="relative mt-24 border-t border-white/[0.08] bg-[#06070A]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4A853]/45 to-transparent" />

      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-10">
        {/* Newsletter Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-l from-[#141821] via-[#0E1117] to-[#17140E] p-8 sm:p-10">
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#D4A853]/12 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A853]/30 bg-[#D4A853]/10 px-3.5 py-1 text-xs font-medium text-[#E8C57B]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>باشگاه مشتریان و نسخه‌های محدود</span>
              </div>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#F5F3EE] sm:text-3xl">
                اولین نفری باشید که کلکسیون‌های جدید را می‌بیند
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-7 text-white/60">
                با عضویت در خبرنامه ویرا، دعوت‌نامه پیش‌فروش محصولات نسخه محدود و
                کد تخفیف ۱۰ درصدی خرید اول را دریافت کنید.
              </p>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  dir="ltr"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="h-12 flex-1 rounded-2xl border border-white/12 bg-[#07080B]/80 px-4 text-left text-sm text-[#F5F3EE] placeholder:text-white/35 focus:border-[#D4A853]/60 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-gold inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl px-6 text-sm font-bold disabled:opacity-60"
                >
                  <span>{status === "loading" ? "در حال ثبت..." : "عضویت"}</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </form>
              {message && (
                <p
                  className={`mt-3 flex items-center gap-2 text-xs ${
                    status === "success" ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {status === "success" && (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{message}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4A853]/35 bg-[#D4A853]/10">
                <svg
                  viewBox="0 0 32 32"
                  className="h-5 w-5 text-[#E8C57B]"
                  fill="none"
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
              <div>
                <div className="text-lg font-extrabold text-[#F5F3EE]">
                  استودیو ویرا
                </div>
                <div
                  dir="ltr"
                  className="font-mono text-[10px] tracking-[0.24em] text-[#D4A853]"
                >
                  VIRA ATELIER
                </div>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-7 text-white/55">
              گالری تخصصی محصولات صوتی، اپتیک، ساعت‌های تیتانیومی و اشیای طراحی
              مدرن. اصالت، دوام و زیبایی‌شناسی بی‌زمان در هر قطعه.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#F5F3EE]">دسته‌بندی‌ها</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/58">
              <li>
                <Link href="/#catalog" className="transition-colors hover:text-[#E8C57B]">
                  صوتی و آکوستیک
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="transition-colors hover:text-[#E8C57B]">
                  ساعت و پوشیدنی
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="transition-colors hover:text-[#E8C57B]">
                  عکاسی و اپتیک
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="transition-colors hover:text-[#E8C57B]">
                  تجهیزات میز کار
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="transition-colors hover:text-[#E8C57B]">
                  نورپردازی معماری
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#F5F3EE]">خدمات مشتریان</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/58">
              <li>
                <Link href="/orders" className="transition-colors hover:text-[#E8C57B]">
                  پیگیری آنلاین سفارش
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="transition-colors hover:text-[#E8C57B]">
                  تکمیل خرید و ارسال
                </Link>
              </li>
              <li>
                <Link href="/#craftsmanship" className="transition-colors hover:text-[#E8C57B]">
                  ضمانت اصالت و متریال
                </Link>
              </li>
              <li>
                <Link href="/admin" className="transition-colors hover:text-[#E8C57B]">
                  پنل مدیریت استودیو
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#F5F3EE]">شوروم مرکزی</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/58">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D4A853]" />
                <span>تهران، الهیه، خیابان فرشته، گالری ویرا</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4A853]" />
                <span dir="ltr" className="font-mono text-xs">
                  021 - 2260 9400
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4A853]" />
                <span>۲۴ ماه گارانتی رسمی و اصالت کالا</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Truck className="h-4 w-4 shrink-0 text-[#D4A853]" />
                <span>ارسال رایگان خریدهای بالای ۱۵ میلیون تومان</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-white/40 sm:flex-row">
          <p>© ۱۴۰۵ استودیو ویرا (VIRA STUDIO) — تمامی حقوق محفوظ است.</p>
          <p>کد تخفیف فعال کلکسیون: VIRA15 • WELCOME10</p>
        </div>
      </div>
    </footer>
  );
}
