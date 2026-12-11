"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  GitCompareArrows,
  Heart,
  MessageSquarePlus,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import type { ProductDTO, ReviewDTO } from "@/lib/types";
import { useStore } from "./StoreProvider";
import { ProductCard } from "./ProductCard";
import {
  cn,
  formatDateFa,
  formatDecimal,
  formatNumber,
  formatPrice,
  getDiscountPercent,
} from "@/lib/format";

export function ProductDetailClient({
  product,
  initialReviews,
  relatedProducts,
}: {
  product: ProductDTO;
  initialReviews: ReviewDTO[];
  relatedProducts: ProductDTO[];
}) {
  const {
    addToCart,
    wishlistIds,
    toggleWishlist,
    compareItems,
    toggleCompare,
    showToast,
  } = useStore();

  const gallery =
    product.galleryUrls && product.galleryUrls.length > 0
      ? product.galleryUrls
      : [product.imageUrl];

  const [activeImage, setActiveImage] = useState(gallery[0]);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50, active: false });
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const [reviews, setReviews] = useState<ReviewDTO[]>(initialReviews);
  const [ratingValue, setRatingValue] = useState(product.rating);
  const [reviewCount, setReviewCount] = useState(product.reviewCount);

  // Review form
  const [authorName, setAuthorName] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const isWishlisted = wishlistIds.includes(product.id);
  const isCompared = compareItems.some((i) => i.id === product.id);
  const discount = getDiscountPercent(product.price, product.compareAtPrice);

  function handleImageMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }

  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    setReviewError("");
    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/products/${product.id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName,
          rating: formRating,
          title,
          comment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReviewError(data.error ?? "خطا در ثبت دیدگاه");
        return;
      }
      setReviews((prev) => [data.review, ...prev]);
      setRatingValue(data.rating);
      setReviewCount(data.reviewCount);
      setAuthorName("");
      setTitle("");
      setComment("");
      setFormRating(5);
      showToast("دیدگاه شما با موفقیت ثبت شد", "success");
    } catch {
      setReviewError("ارتباط با سرور برقرار نشد");
    } finally {
      setSubmittingReview(false);
    }
  }

  return (
    <div className="mx-auto max-w-[1380px] px-4 pb-10 pt-28 sm:px-6 lg:px-10">
      {/* Breadcrumb */}
      <nav
        className="flex flex-wrap items-center gap-2 text-xs text-white/50"
        aria-label="مسیر صفحه"
      >
        <Link href="/" className="transition-colors hover:text-[#E8C57B]">
          خانه
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <Link
          href="/#catalog"
          className="transition-colors hover:text-[#E8C57B]"
        >
          {product.categoryName}
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <span className="text-white/85">{product.name}</span>
      </nav>

      {/* Hero Product Section */}
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Gallery Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <div
            onMouseMove={handleImageMove}
            onMouseLeave={() =>
              setZoomOrigin((prev) => ({ ...prev, active: false }))
            }
            className="relative aspect-square w-full cursor-zoom-in overflow-hidden rounded-[30px] border border-white/10 bg-[#0A0C11] shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
          >
            <img
              src={activeImage}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 ease-out"
              style={{
                transform: zoomOrigin.active ? "scale(1.22)" : "scale(1)",
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              }}
            />
            <div className="pointer-events-none absolute right-4 top-4 flex flex-wrap gap-2">
              {product.badge && (
                <span className="rounded-full border border-[#D4A853]/45 bg-[#07080B]/80 px-3.5 py-1 text-xs font-semibold text-[#E8C57B] backdrop-blur-md">
                  {product.badge}
                </span>
              )}
              {discount > 0 && (
                <span className="rounded-full bg-rose-500/90 px-3 py-1 text-xs font-bold text-white">
                  {formatNumber(discount)}٪ تخفیف
                </span>
              )}
            </div>
          </div>

          {gallery.length > 1 && (
            <div className="mt-4 flex gap-3">
              {gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={cn(
                    "h-20 w-20 overflow-hidden rounded-2xl border-2 bg-[#0A0C11] transition-all",
                    activeImage === img
                      ? "border-[#D4A853]"
                      : "border-white/10 opacity-65 hover:opacity-100"
                  )}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Info & Purchase Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="flex flex-col justify-between lg:col-span-6"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#E8C57B]">
                {product.categoryName}
              </span>
              <span dir="ltr" className="font-mono text-xs text-white/45">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black leading-snug text-[#F5F3EE] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <a
                href="#reviews"
                className="inline-flex items-center gap-1.5 text-[#E8C57B]"
              >
                <Star className="h-4 w-4 fill-current" />
                <strong className="font-bold">
                  {formatDecimal(ratingValue)}
                </strong>
                <span className="text-xs text-white/50">
                  ({formatNumber(reviewCount)} دیدگاه)
                </span>
              </a>
              <span className="text-white/20">•</span>
              <span
                className={cn(
                  "text-xs font-semibold",
                  product.stock > 5
                    ? "text-emerald-300"
                    : product.stock > 0
                    ? "text-amber-300"
                    : "text-rose-300"
                )}
              >
                {product.stock > 0
                  ? `موجود در انبار (${formatNumber(product.stock)} عدد آماده ارسال)`
                  : "در حال حاضر ناموجود"}
              </span>
            </div>

            <p className="mt-6 text-sm leading-8 text-white/72 sm:text-[15px]">
              {product.description}
            </p>

            {/* Color selector */}
            {product.colors.length > 0 && (
              <div className="mt-7">
                <p className="text-xs text-white/55">
                  انتخاب رنگ و پرداخت:{" "}
                  <span className="font-bold text-[#F5F3EE]">
                    {selectedColor}
                  </span>
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {product.colors.map((c) => {
                    const active = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        className={cn(
                          "inline-flex items-center gap-2.5 rounded-2xl border px-3.5 py-2 text-xs font-medium transition-all",
                          active
                            ? "border-[#D4A853] bg-[#D4A853]/12 text-[#F5F3EE]"
                            : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/30"
                        )}
                      >
                        <span
                          className="flex h-4 w-4 items-center justify-center rounded-full border border-white/25"
                          style={{ backgroundColor: c.hex }}
                        >
                          {active && <Check className="h-2.5 w-2.5 text-white" />}
                        </span>
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Price card + CTA */}
            <div className="mt-8 rounded-3xl border border-white/[0.09] bg-[#0F131B] p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <span className="block text-xs text-white/45">
                    قیمت نهایی (با احتساب مالیات)
                  </span>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="text-3xl font-black text-[#E8C57B]">
                      {formatPrice(product.price)}
                    </span>
                    {product.compareAtPrice &&
                      product.compareAtPrice > product.price && (
                        <span className="text-sm text-white/38 line-through">
                          {formatPrice(product.compareAtPrice)}
                        </span>
                      )}
                  </div>
                </div>
                <span className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                  کد تخفیف: VIRA15
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="flex h-13 items-center rounded-2xl border border-white/12 bg-[#080A0F] px-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) =>
                        Math.min(Math.max(1, product.stock), q + 1)
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-white/75 hover:bg-white/10"
                    aria-label="افزایش تعداد"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-extrabold text-[#F5F3EE]">
                    {formatNumber(quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-white/75 hover:bg-white/10"
                    aria-label="کاهش تعداد"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={adding || product.stock <= 0}
                  onClick={async () => {
                    setAdding(true);
                    await addToCart(product.id, quantity, selectedColor, true);
                    setAdding(false);
                  }}
                  className="btn-gold flex h-13 flex-1 items-center justify-center gap-2.5 rounded-2xl px-6 text-sm font-extrabold disabled:opacity-50"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>
                    {product.stock > 0
                      ? adding
                        ? "در حال افزودن..."
                        : "افزودن به سبد خرید"
                      : "ناموجود"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={cn(
                    "flex h-13 w-13 items-center justify-center rounded-2xl border transition-colors",
                    isWishlisted
                      ? "border-rose-400/50 bg-rose-500/15 text-rose-300"
                      : "border-white/12 bg-white/[0.03] text-white/70 hover:text-white"
                  )}
                  aria-label="افزودن به علاقه‌مندی‌ها"
                >
                  <Heart
                    className={cn("h-5 w-5", isWishlisted && "fill-current")}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => toggleCompare(product)}
                  className={cn(
                    "flex h-13 w-13 items-center justify-center rounded-2xl border transition-colors",
                    isCompared
                      ? "border-[#D4A853] bg-[#D4A853]/20 text-[#E8C57B]"
                      : "border-white/12 bg-white/[0.03] text-white/70 hover:text-white"
                  )}
                  aria-label="افزودن به مقایسه"
                >
                  <GitCompareArrows className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-xs">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#D4A853]" />
                <span className="text-white/78">ضمانت اصالت و ۲۴ ماه گارانتی</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-xs">
                <Truck className="h-5 w-5 shrink-0 text-[#D4A853]" />
                <span className="text-white/78">ارسال اکسپرس بیمه‌شده</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-xs">
                <RotateCcw className="h-5 w-5 shrink-0 text-[#D4A853]" />
                <span className="text-white/78">۷ روز ضمانت بازگشت کالا</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Technical Specifications */}
      {product.specs.length > 0 && (
        <section className="mt-16 rounded-3xl border border-white/[0.08] bg-[#0D1017] p-6 sm:p-10">
          <h2 className="text-xl font-extrabold text-[#F5F3EE] sm:text-2xl">
            مشخصات فنی و متریال
          </h2>
          <div className="mt-6 divide-y divide-white/[0.06]">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="grid gap-2 py-4 sm:grid-cols-12 sm:items-center"
              >
                <span className="text-sm text-white/50 sm:col-span-4">
                  {spec.label}
                </span>
                <span className="text-sm font-semibold text-[#F5F3EE] sm:col-span-8">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Customer Reviews */}
      <section
        id="reviews"
        className="mt-16 scroll-mt-24 grid gap-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-[#F5F3EE] sm:text-2xl">
              دیدگاه خریداران ({formatNumber(reviewCount)})
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A853]/30 bg-[#D4A853]/10 px-3.5 py-1 text-sm font-bold text-[#E8C57B]">
              <Star className="h-4 w-4 fill-current" />
              {formatDecimal(ratingValue)}
            </span>
          </div>

          <div className="mt-6 space-y-4">
            {reviews.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/12 p-10 text-center text-sm text-white/50">
                هنوز دیدگاهی برای این محصول ثبت نشده است. اولین نفر باشید!
              </div>
            ) : (
              reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#0E1118] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4A853]/15 text-xs font-bold text-[#E8C57B]">
                        {rev.authorName.slice(0, 1)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#F5F3EE]">
                          {rev.authorName}
                        </p>
                        <p className="text-[11px] text-white/40">
                          {formatDateFa(rev.createdAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#D4A853]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-3.5 w-3.5",
                            i < rev.rating
                              ? "fill-current text-[#D4A853]"
                              : "text-white/20"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-[#F5F3EE]">
                    {rev.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-7 text-white/68">
                    {rev.comment}
                  </p>
                </article>
              ))
            )}
          </div>
        </div>

        {/* Review submission form */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleSubmitReview}
            className="sticky top-24 rounded-3xl border border-white/[0.09] bg-[#0F131B] p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 text-[#E8C57B]">
              <MessageSquarePlus className="h-5 w-5" />
              <h3 className="text-base font-extrabold text-[#F5F3EE]">
                ثبت دیدگاه و امتیاز شما
              </h3>
            </div>

            <div className="mt-5">
              <label className="block text-xs text-white/60">امتیاز شما</label>
              <div className="mt-2 flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormRating(star)}
                    className="p-1 transition-transform hover:scale-110"
                    aria-label={`${star} ستاره`}
                  >
                    <Star
                      className={cn(
                        "h-6 w-6",
                        star <= formRating
                          ? "fill-[#D4A853] text-[#D4A853]"
                          : "text-white/25"
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs text-white/60">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="مثلاً: علی رضایی"
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-sm text-[#F5F3EE] placeholder:text-white/30 focus:border-[#D4A853]/60 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-white/60">
                  عنوان دیدگاه
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="خلاصه تجربه شما از محصول"
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#07080B] px-3.5 text-sm text-[#F5F3EE] placeholder:text-white/30 focus:border-[#D4A853]/60 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-white/60">
                  متن بررسی
                </label>
                <textarea
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="نظر خود را درباره کیفیت ساخت، طراحی و عملکرد محصول بنویسید..."
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#07080B] p-3.5 text-sm text-[#F5F3EE] placeholder:text-white/30 focus:border-[#D4A853]/60 focus:outline-none"
                />
              </div>
            </div>

            {reviewError && (
              <p className="mt-3 text-xs text-rose-300">{reviewError}</p>
            )}

            <button
              type="submit"
              disabled={submittingReview}
              className="btn-gold mt-5 h-12 w-full rounded-2xl text-sm font-extrabold disabled:opacity-50"
            >
              {submittingReview ? "در حال ثبت دیدگاه..." : "ارسال دیدگاه"}
            </button>
          </form>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="text-xl font-extrabold text-[#F5F3EE] sm:text-2xl">
            محصولات پیشنهادی مشابه
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
