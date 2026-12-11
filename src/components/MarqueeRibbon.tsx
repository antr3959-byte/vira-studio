"use client";

import React from "react";

const ITEMS = [
  "طراحی صنعتی پیشرفته و متریال اصیل",
  "۲۴ ماه گارانتی رسمی و خدمات پس از فروش",
  "ارسال اکسپرس رایگان بالای ۱۵ میلیون تومان",
  "بسته‌بندی اختصاصی گالری ویرا",
  "کد تخفیف ۱۵٪ کلکسیون: VIRA15",
  "ضمانت اصالت و ۷ روز مهلت بازگشت",
];

export function MarqueeRibbon() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] bg-[#0B0D13]/90 py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0B0D13] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0B0D13] to-transparent" />
      <div className="animate-marquee-rtl flex items-center gap-8">
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-8 text-xs font-medium tracking-wide text-white/72"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 bg-[#D4A853]/80"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
