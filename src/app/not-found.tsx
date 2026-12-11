import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-6 pt-24 text-center">
      <span
        dir="ltr"
        className="text-gold-gradient font-mono text-7xl font-black tracking-tight"
      >
        404
      </span>
      <h1 className="mt-4 text-2xl font-extrabold text-[#F5F3EE]">
        صفحه مورد نظر یافت نشد
      </h1>
      <p className="mt-2 text-sm leading-7 text-white/58">
        ممکن است محصول یا صفحه‌ای که به دنبال آن هستید جابه‌جا یا حذف شده باشد.
      </p>
      <Link
        href="/"
        className="btn-gold mt-7 inline-flex h-12 items-center gap-2 rounded-2xl px-6 text-sm font-extrabold"
      >
        <span>بازگشت به گالری ویرا</span>
        <ArrowLeft className="h-4 w-4" />
      </Link>
    </div>
  );
}
