"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Edit3,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Package,
  Plus,
  ShoppingCart,
  Star,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";
import type { CategoryDTO, OrderDTO, ProductDTO } from "@/lib/types";
import {
  cn,
  formatDateFa,
  formatDecimal,
  formatNumber,
  formatPrice,
  getSafeOrderStatus,
  ORDER_STATUS_META,
} from "@/lib/format";
import { useStore } from "./StoreProvider";

interface AdminStats {
  totalProducts: number;
  lowStockCount: number;
  avgRating: number;
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  totalSubscribers: number;
}

interface Subscriber {
  id: number;
  email: string;
  createdAt: string;
}

const PRESET_IMAGES = [
  { label: "هدفون استودیویی", url: "/images/hero-headphones.jpg" },
  { label: "اسپیکر آورا", url: "/images/hero-speaker.jpg" },
  { label: "ساعت تیتانیومی", url: "/images/hero-watch.jpg" },
  { label: "دوربین رنج‌فایندر", url: "/images/prod-camera.jpg" },
  { label: "کیبورد مکانیکی", url: "/images/prod-keyboard.jpg" },
  { label: "چراغ کهربایی", url: "/images/prod-lamp.jpg" },
  { label: "گرامافون سولیس", url: "/images/prod-turntable.jpg" },
  { label: "اسپرسوساز", url: "/images/prod-espresso.jpg" },
  { label: "ایربادز پرو", url: "/images/prod-earbuds.jpg" },
  { label: "پروژکتور لیزری", url: "/images/prod-projector.jpg" },
];

export function AdminClient({ categories }: { categories: CategoryDTO[] }) {
  const { showToast } = useStore();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [admin, setAdmin] = useState<{
    id: number;
    email: string;
    name: string;
  } | null>(null);
  const [stats, setStats] = useState<AdminStats | null>(null);

  // Login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Active dashboard tab
  const [tab, setTab] = useState<"products" | "orders" | "subscribers">(
    "products"
  );
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [orders, setOrders] = useState<OrderDTO[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Product editor modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProductDTO | null>(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const [formError, setFormError] = useState("");

  const [pName, setPName] = useState("");
  const [pSku, setPSku] = useState("");
  const [pCategoryId, setPCategoryId] = useState<number>(categories[0]?.id ?? 1);
  const [pPrice, setPPrice] = useState("");
  const [pComparePrice, setPComparePrice] = useState("");
  const [pStock, setPStock] = useState("10");
  const [pBadge, setPBadge] = useState("");
  const [pImageUrl, setPImageUrl] = useState(PRESET_IMAGES[0].url);
  const [pShortDesc, setPShortDesc] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pFeatured, setPFeatured] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoadingData(true);
    try {
      const [meRes, prodRes, ordRes, subRes] = await Promise.all([
        fetch("/api/admin/me", { cache: "no-store" }),
        fetch("/api/products", { cache: "no-store" }),
        fetch("/api/orders?all=1", { cache: "no-store" }),
        fetch("/api/newsletter", { cache: "no-store" }),
      ]);

      if (!meRes.ok) {
        setAdmin(null);
        return;
      }

      const meData = await meRes.json();
      setAdmin(meData.admin);
      setStats(meData.stats);

      if (prodRes.ok) {
        const pd = await prodRes.json();
        setProducts(pd.products ?? []);
      }
      if (ordRes.ok) {
        const od = await ordRes.json();
        setOrders(od.orders ?? []);
      }
      if (subRes.ok) {
        const sd = await subRes.json();
        setSubscribers(sd.subscribers ?? []);
      }
    } finally {
      setLoadingData(false);
      setCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error ?? "ورود ناموفق بود");
        return;
      }
      showToast("خوش آمدید، ورود به پنل مدیریت موفق بود", "success");
      await loadDashboard();
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAdmin(null);
    setStats(null);
    showToast("از پنل مدیریت خارج شدید", "info");
  }

  function openCreateModal() {
    setEditing(null);
    setFormError("");
    setPName("");
    setPSku("");
    setPCategoryId(categories[0]?.id ?? 1);
    setPPrice("");
    setPComparePrice("");
    setPStock("12");
    setPBadge("جدید");
    setPImageUrl(PRESET_IMAGES[0].url);
    setPShortDesc("");
    setPDesc("");
    setPFeatured(false);
    setModalOpen(true);
  }

  function openEditModal(prod: ProductDTO) {
    setEditing(prod);
    setFormError("");
    setPName(prod.name);
    setPSku(prod.sku);
    setPCategoryId(prod.categoryId);
    setPPrice(String(prod.price));
    setPComparePrice(prod.compareAtPrice ? String(prod.compareAtPrice) : "");
    setPStock(String(prod.stock));
    setPBadge(prod.badge ?? "");
    setPImageUrl(prod.imageUrl);
    setPShortDesc(prod.shortDescription);
    setPDesc(prod.description);
    setPFeatured(prod.isFeatured);
    setModalOpen(true);
  }

  async function handleSaveProduct(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    setSavingProduct(true);
    try {
      const payload = {
        name: pName,
        sku: pSku || undefined,
        categoryId: Number(pCategoryId),
        price: Number(pPrice),
        compareAtPrice: pComparePrice ? Number(pComparePrice) : null,
        stock: Number(pStock),
        badge: pBadge || null,
        imageUrl: pImageUrl,
        shortDescription: pShortDesc,
        description: pDesc,
        isFeatured: pFeatured,
      };

      const url = editing ? `/api/products/${editing.id}` : "/api/products";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error ?? "خطا در ذخیره محصول");
        return;
      }
      setModalOpen(false);
      showToast(
        editing ? "محصول با موفقیت ویرایش شد" : "محصول جدید به کاتالوگ اضافه شد",
        "success"
      );
      await loadDashboard();
    } finally {
      setSavingProduct(false);
    }
  }

  async function handleDeleteProduct(prod: ProductDTO) {
    const res = await fetch(`/api/products/${prod.id}`, { method: "DELETE" });
    if (!res.ok) {
      showToast("خطا در حذف محصول", "error");
      return;
    }
    showToast(`محصول «${prod.name}» حذف شد`, "info");
    await loadDashboard();
  }

  async function handleOrderStatus(orderId: number, status: string) {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      showToast("خطا در تغییر وضعیت سفارش", "error");
      return;
    }
    showToast("وضعیت سفارش به‌روزرسانی شد", "success");
    await loadDashboard();
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center pt-24">
        <Loader2 className="h-7 w-7 animate-spin text-[#D4A853]" />
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="mx-auto max-w-md px-4 pb-20 pt-32">
        <div className="rounded-[30px] border border-white/10 bg-[#0F131B] p-7 shadow-2xl sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4A853]/35 bg-[#D4A853]/12 text-[#E8C57B]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-5 text-center text-xl font-black text-[#F5F3EE]">
            ورود به پنل مدیریت استودیو ویرا
          </h1>
          <p className="mt-1.5 text-center text-xs text-white/50">
            برای افزودن، ویرایش محصولات و مدیریت سفارش‌ها وارد شوید.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs text-white/60">ایمیل مدیر</label>
              <input
                type="email"
                dir="ltr"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@vira.studio"
                className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-left text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-white/60">رمز عبور</label>
              <input
                type="password"
                dir="ltr"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-left text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-300">{loginError}</p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="btn-gold h-12 w-full rounded-2xl text-sm font-extrabold disabled:opacity-55"
            >
              {loggingIn ? "در حال ورود..." : "ورود به پنل"}
            </button>
          </form>

          <div className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-center text-xs">
            <p className="text-white/50">حساب پیش‌فرض آزمایشی:</p>
            <p dir="ltr" className="mt-1 font-mono text-[11px] text-[#E8C57B]">
              admin@vira.studio / vira2026
            </p>
            <button
              type="button"
              onClick={() => {
                setLoginEmail("admin@vira.studio");
                setLoginPassword("vira2026");
              }}
              className="mt-2 text-[11px] font-semibold text-white/75 underline underline-offset-4 hover:text-[#E8C57B]"
            >
              پر کردن خودکار اطلاعات
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1380px] px-4 pb-16 pt-28 sm:px-6 lg:px-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#D4A853]">
            کنسول مدیریت استودیو ویرا
          </span>
          <h1 className="mt-1 text-2xl font-black text-[#F5F3EE] sm:text-3xl">
            خوش آمدید، {admin.name}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCreateModal}
            className="btn-gold inline-flex h-11 items-center gap-2 rounded-2xl px-5 text-xs font-extrabold"
          >
            <Plus className="h-4 w-4" />
            <span>افزودن محصول جدید</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.03] px-4 text-xs font-semibold text-white/75 hover:border-rose-400/40 hover:text-rose-300"
          >
            <LogOut className="h-4 w-4" />
            <span>خروج</span>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      {stats && (
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-3xl border border-white/[0.08] bg-[#0F131B] p-5">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>کل محصولات</span>
              <Package className="h-4 w-4 text-[#D4A853]" />
            </div>
            <p className="mt-3 text-2xl font-black text-[#F5F3EE]">
              {formatNumber(stats.totalProducts)}
            </p>
            <p className="mt-1 flex items-center gap-1 text-[11px] text-amber-300">
              <AlertTriangle className="h-3 w-3" />
              <span>{formatNumber(stats.lowStockCount)} محصول با موجودی کم</span>
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-[#0F131B] p-5">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>کل سفارش‌ها</span>
              <ShoppingCart className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-3 text-2xl font-black text-[#F5F3EE]">
              {formatNumber(stats.totalOrders)}
            </p>
            <p className="mt-1 text-[11px] text-white/45">
              {formatNumber(stats.pendingOrders)} سفارش در انتظار ارسال
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-[#0F131B] p-5">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>فروش کل ثبت‌شده</span>
              <TrendingUp className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-3 truncate text-xl font-black text-[#E8C57B] sm:text-2xl">
              {formatPrice(stats.totalRevenue)}
            </p>
            <p className="mt-1 text-[11px] text-white/45">
              بدون احتساب سفارش‌های لغو شده
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-[#0F131B] p-5">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>میانگین رضایت</span>
              <Star className="h-4 w-4 fill-[#D4A853] text-[#D4A853]" />
            </div>
            <p className="mt-3 text-2xl font-black text-[#F5F3EE]">
              {formatDecimal(stats.avgRating)} / ۵
            </p>
            <p className="mt-1 text-[11px] text-white/45">
              {formatNumber(stats.totalSubscribers)} عضو خبرنامه
            </p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="mt-9 flex gap-2 border-b border-white/[0.08] pb-3">
        {[
          { id: "products" as const, label: `محصولات (${formatNumber(products.length)})` },
          { id: "orders" as const, label: `سفارش‌ها (${formatNumber(orders.length)})` },
          { id: "subscribers" as const, label: `اعضای خبرنامه (${formatNumber(subscribers.length)})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "relative rounded-full px-4 py-2 text-xs font-bold transition-colors",
              tab === t.id
                ? "text-[#07080B]"
                : "text-white/65 hover:bg-white/[0.04] hover:text-white"
            )}
          >
            {tab === t.id && (
              <motion.span
                layoutId="adminActiveTab"
                className="absolute inset-0 rounded-full bg-[#D4A853]"
              />
            )}
            <span className="relative z-10">{t.label}</span>
          </button>
        ))}
      </div>

      {loadingData && (
        <div className="mt-6 flex items-center gap-2 text-xs text-[#E8C57B]">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>در حال همگام‌سازی داده‌ها...</span>
        </div>
      )}

      {/* Tab Content */}
      {tab === "products" && (
        <div className="mt-6 overflow-x-auto rounded-3xl border border-white/[0.08] bg-[#0E1118]">
          <table className="w-full min-w-[760px] text-right text-xs">
            <thead className="border-b border-white/[0.08] bg-white/[0.02] text-white/50">
              <tr>
                <th className="px-5 py-4 font-semibold">محصول</th>
                <th className="px-4 py-4 font-semibold">دسته‌بندی</th>
                <th className="px-4 py-4 font-semibold">قیمت</th>
                <th className="px-4 py-4 font-semibold">موجودی</th>
                <th className="px-4 py-4 font-semibold">امتیاز</th>
                <th className="px-5 py-4 text-left font-semibold">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {products.map((prod) => (
                <tr key={prod.id} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.imageUrl}
                        alt={prod.name}
                        className="h-11 w-11 shrink-0 rounded-xl bg-black object-cover"
                      />
                      <div>
                        <p className="font-bold text-[#F5F3EE]">{prod.name}</p>
                        <p dir="ltr" className="font-mono text-[10px] text-white/40">
                          {prod.sku}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-white/70">
                    {prod.categoryName}
                  </td>
                  <td className="px-4 py-3.5 font-bold text-[#E8C57B]">
                    {formatPrice(prod.price)}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                        prod.stock > 5
                          ? "bg-emerald-500/12 text-emerald-300"
                          : prod.stock > 0
                          ? "bg-amber-500/12 text-amber-300"
                          : "bg-rose-500/12 text-rose-300"
                      )}
                    >
                      {formatNumber(prod.stock)} عدد
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-white/80">
                    {formatDecimal(prod.rating)} ★
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(prod)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/70 hover:border-[#D4A853]/50 hover:text-[#E8C57B]"
                        title="ویرایش"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(prod)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/70 hover:border-rose-400/50 hover:text-rose-300"
                        title="حذف"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "orders" && (
        <div className="mt-6 space-y-4">
          {orders.map((order) => {
            const statusKey = getSafeOrderStatus(order.status);
            const meta = ORDER_STATUS_META[statusKey];
            return (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-white/[0.08] bg-[#0E1118] p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      dir="ltr"
                      className="font-mono text-sm font-extrabold text-[#E8C57B]"
                    >
                      {order.trackingCode}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                        meta.colorClass
                      )}
                    >
                      {meta.label}
                    </span>
                    <span className="text-xs text-white/40">
                      {formatDateFa(order.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#F5F3EE]">
                    {order.customerName} — {order.city} ({order.customerPhone})
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    {order.items
                      .map((i) => `${i.productName} ×${formatNumber(i.quantity)}`)
                      .join(" ، ")}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold text-[#F5F3EE]">
                    {formatPrice(order.totalAmount)}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) => handleOrderStatus(order.id, e.target.value)}
                    aria-label="تغییر وضعیت سفارش"
                    className="h-9 rounded-xl border border-white/12 bg-[#07080B] px-3 text-xs text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  >
                    <option value="pending">ثبت شده</option>
                    <option value="processing">آماده‌سازی در آتلیه</option>
                    <option value="shipped">ارسال اکسپرس</option>
                    <option value="delivered">تحویل شده</option>
                    <option value="cancelled">لغو شده</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "subscribers" && (
        <div className="mt-6 rounded-3xl border border-white/[0.08] bg-[#0E1118] p-5">
          <div className="divide-y divide-white/[0.06]">
            {subscribers.map((sub) => (
              <div
                key={sub.id}
                className="flex items-center justify-between py-3.5 text-xs"
              >
                <span className="flex items-center gap-2.5 font-mono text-[#F5F3EE]" dir="ltr">
                  <Mail className="h-4 w-4 text-[#D4A853]" />
                  {sub.email}
                </span>
                <span className="text-white/45">
                  {formatDateFa(sub.createdAt)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Product Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[85] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.form
              onSubmit={handleSaveProduct}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0F131B] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <h2 className="text-lg font-extrabold text-[#F5F3EE]">
                  {editing ? "ویرایش محصول" : "افزودن محصول جدید به کلکسیون"}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/70 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs text-white/60">
                    نام محصول *
                  </label>
                  <input
                    type="text"
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    placeholder="مثلاً: اسپیکر رومیزی ویرا مینی"
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/10 bg-[#07080B] px-3 text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/60">
                    دسته‌بندی *
                  </label>
                  <select
                    value={pCategoryId}
                    onChange={(e) => setPCategoryId(Number(e.target.value))}
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/10 bg-[#07080B] px-3 text-sm text-[#F5F3EE] focus:border-[#D4A853]/60 focus:outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-white/60">
                    کد کالا (SKU)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={pSku}
                    onChange={(e) => setPSku(e.target.value)}
                    disabled={Boolean(editing)}
                    placeholder="VR-950"
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/10 bg-[#07080B] px-3 text-left font-mono text-xs text-[#F5F3EE] disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/60">
                    قیمت فروش (تومان) *
                  </label>
                  <input
                    type="number"
                    dir="ltr"
                    required
                    min={1000}
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    placeholder="18500000"
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/10 bg-[#07080B] px-3 text-left font-mono text-sm text-[#F5F3EE]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/60">
                    قیمت قبل از تخفیف (اختیاری)
                  </label>
                  <input
                    type="number"
                    dir="ltr"
                    value={pComparePrice}
                    onChange={(e) => setPComparePrice(e.target.value)}
                    placeholder="22000000"
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/10 bg-[#07080B] px-3 text-left font-mono text-sm text-[#F5F3EE]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/60">موجودی *</label>
                  <input
                    type="number"
                    dir="ltr"
                    required
                    min={0}
                    value={pStock}
                    onChange={(e) => setPStock(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/10 bg-[#07080B] px-3 text-left font-mono text-sm text-[#F5F3EE]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/60">نشان ویژه</label>
                  <input
                    type="text"
                    value={pBadge}
                    onChange={(e) => setPBadge(e.target.value)}
                    placeholder="جدید / پرفروش / نسخه محدود"
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/10 bg-[#07080B] px-3 text-sm text-[#F5F3EE]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs text-white/60">
                    انتخاب تصویر محصول *
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    required
                    value={pImageUrl}
                    onChange={(e) => setPImageUrl(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/10 bg-[#07080B] px-3 text-left font-mono text-xs text-[#F5F3EE]"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PRESET_IMAGES.map((img) => (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => setPImageUrl(img.url)}
                        className={cn(
                          "h-10 w-10 overflow-hidden rounded-lg border-2 transition-all",
                          pImageUrl === img.url
                            ? "border-[#D4A853] scale-105"
                            : "border-white/10 opacity-65 hover:opacity-100"
                        )}
                        title={img.label}
                      >
                        <img
                          src={img.url}
                          alt={img.label}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs text-white/60">
                    توضیح کوتاه *
                  </label>
                  <input
                    type="text"
                    required
                    value={pShortDesc}
                    onChange={(e) => setPShortDesc(e.target.value)}
                    placeholder="خلاصه یک‌خطی ویژگی‌های کلیدی..."
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/10 bg-[#07080B] px-3 text-sm text-[#F5F3EE]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs text-white/60">
                    توضیحات کامل *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={pDesc}
                    onChange={(e) => setPDesc(e.target.value)}
                    placeholder="معرفی کامل طراحی، متریال و امکانات محصول..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#07080B] p-3 text-sm text-[#F5F3EE]"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-white/80 sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={pFeatured}
                    onChange={(e) => setPFeatured(e.target.checked)}
                    className="h-4 w-4 accent-[#D4A853]"
                  />
                  <span>نمایش در لیست محصولات منتخب و پیشنهادی</span>
                </label>
              </div>

              {formError && (
                <p className="mt-3 text-xs text-rose-300">{formError}</p>
              )}

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-11 rounded-xl border border-white/12 px-5 text-xs font-semibold text-white/70 hover:text-white"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="btn-gold h-11 rounded-xl px-6 text-xs font-extrabold disabled:opacity-55"
                >
                  {savingProduct
                    ? "در حال ذخیره..."
                    : editing
                    ? "ذخیره تغییرات"
                    : "ثبت محصول"}
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
