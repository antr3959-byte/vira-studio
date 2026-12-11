import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const FREE_SHIPPING_THRESHOLD = 15_000_000; // 15M Toman
export const EXPRESS_SHIPPING_COST = 350_000;
export const VIP_SHIPPING_COST = 850_000;

export const VALID_COUPONS: Record<
  string,
  { percent: number; label: string; maxDiscount: number }
> = {
  VIRA15: {
    percent: 15,
    label: "۱۵٪ تخفیف ویژه کلکسیون ویرا",
    maxDiscount: 15_000_000,
  },
  WELCOME10: {
    percent: 10,
    label: "۱۰٪ تخفیف خوش‌آمدگویی خرید اول",
    maxDiscount: 10_000_000,
  },
  STUDIO20: {
    percent: 20,
    label: "۲۰٪ تخفیف اعضای ویژه استودیو",
    maxDiscount: 20_000_000,
  },
};

export function calculateCouponDiscount(
  code: string | null | undefined,
  subtotal: number
): { valid: boolean; code: string | null; discountAmount: number; label: string } {
  if (!code) {
    return { valid: false, code: null, discountAmount: 0, label: "" };
  }
  const normalized = code.trim().toUpperCase();
  const entry = VALID_COUPONS[normalized];
  if (!entry) {
    return { valid: false, code: null, discountAmount: 0, label: "" };
  }
  const raw = Math.round((subtotal * entry.percent) / 100);
  const discountAmount = Math.min(raw, entry.maxDiscount);
  return {
    valid: true,
    code: normalized,
    discountAmount,
    label: entry.label,
  };
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("fa-IR").format(Math.round(value));
}

export function formatDecimal(value: number, digits = 1): string {
  return new Intl.NumberFormat("fa-IR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatPrice(amount: number): string {
  return `${formatNumber(amount)} تومان`;
}

export function getDiscountPercent(
  price: number,
  compareAtPrice?: number | null
): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function formatDateFa(input: string | Date): string {
  try {
    const date = typeof input === "string" ? new Date(input) : input;
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  } catch {
    return "";
  }
}

export type OrderStatusKey =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export const ORDER_STATUS_META: Record<
  OrderStatusKey,
  { label: string; step: number; colorClass: string; description: string }
> = {
  pending: {
    label: "ثبت شده",
    step: 0,
    colorClass: "text-amber-300 bg-amber-500/10 border-amber-400/25",
    description: "سفارش شما ثبت شد و در صف بررسی کارشناسان قرار دارد.",
  },
  processing: {
    label: "آماده‌سازی در آتلیه",
    step: 1,
    colorClass: "text-sky-300 bg-sky-500/10 border-sky-400/25",
    description: "کنترل کیفیت نهایی و بسته‌بندی اختصاصی در حال انجام است.",
  },
  shipped: {
    label: "ارسال اکسپرس",
    step: 2,
    colorClass: "text-[#E8C57B] bg-[#D4A853]/15 border-[#D4A853]/30",
    description: "مرسوله تحویل ناوگان حمل‌ونقل ویژه شده و در مسیر است.",
  },
  delivered: {
    label: "تحویل شده",
    step: 3,
    colorClass: "text-emerald-300 bg-emerald-500/10 border-emerald-400/25",
    description: "سفارش با موفقیت به نشانی گیرنده تحویل داده شد.",
  },
  cancelled: {
    label: "لغو شده",
    step: -1,
    colorClass: "text-rose-300 bg-rose-500/10 border-rose-400/25",
    description: "این سفارش لغو شده است.",
  },
};

export function getSafeOrderStatus(status: string): OrderStatusKey {
  if (status in ORDER_STATUS_META) {
    return status as OrderStatusKey;
  }
  return "pending";
}

export function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base || `item-${Date.now()}`;
}
