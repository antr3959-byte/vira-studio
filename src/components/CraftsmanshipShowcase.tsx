"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowLeft, Cpu, Layers, Sparkles } from "lucide-react";
import { cn, formatNumber } from "@/lib/format";

interface Hotspot {
  id: string;
  x: number; // percent from left
  y: number; // percent from top
  title: string;
  detail: string;
}

interface CraftScene {
  id: string;
  tabLabel: string;
  subtitle: string;
  headline: string;
  description: string;
  imageUrl: string;
  slug: string;
  materialTag: string;
  hotspots: Hotspot[];
}

const SCENES: CraftScene[] = [
  {
    id: "optics",
    tabLabel: "اپتیک و منیزیم",
    subtitle: "مهندسی نور و لنزهای چندلایه",
    headline: "دقت مکانیکی در هر میلی‌متر از بدنه",
    description:
      "ترکیب آلیاژ منیزیم یکپارچه، روکش چرم الماس‌بافت و کلیدهای برنجی تراش‌خورده با دستگاه CNC، تجربه‌ای ماندگار برای عکاسان و طراحان حرفه‌ای خلق می‌کند.",
    imageUrl: "/images/prod-camera.jpg",
    slug: "vira-m1-rangefinder-camera",
    materialTag: "VR-C101 • 60MP FULL-FRAME",
    hotspots: [
      {
        id: "lens",
        x: 68,
        y: 54,
        title: "لنز آسفریکال ۳۵mm f/1.4",
        detail: "پوشش نانوکریستال ضدبازتاب با وضوح لبه‌به‌لبه و رنگ‌های طبیعی.",
      },
      {
        id: "dial",
        x: 26,
        y: 16,
        title: "شاتر و پیچ برنجی CNC",
        detail: "تراش‌خورده از برنج جامد با حس کلیک مکانیکی دقیق و ماندگار.",
      },
      {
        id: "grip",
        x: 29,
        y: 52,
        title: "چرم طبیعی الماس‌بافت",
        detail: "مقاوم در برابر رطوبت و تعریق برای کنترل کامل در شرایط مختلف.",
      },
    ],
  },
  {
    id: "cnc",
    tabLabel: "آلومینیوم و برنج",
    subtitle: "ساختار آکوستیک گسکت‌مانت",
    headline: "تایپ بی‌نقص روی شاسی ۱.۶ کیلوگرمی",
    description:
      "هر قطعه از کیبورد K75 از یک بلوک یکپارچه آلومینیوم ۶۰۶۳ تراشیده و آنودایز می‌شود. نور پس‌زمینه کهربایی گرم و ولوم برنجی، میز کار شما را به یک استودیوی مدرن تبدیل می‌کند.",
    imageUrl: "/images/prod-keyboard.jpg",
    slug: "vira-k75-cnc-keyboard",
    materialTag: "VR-K075 • ANODIZED 6063",
    hotspots: [
      {
        id: "knob",
        x: 86,
        y: 52,
        title: "ولوم چرخان برنجی آج‌دار",
        detail: "قابل برنامه‌ریزی برای کنترل صدا، زوم یا اسکرول تایم‌لاین.",
      },
      {
        id: "keys",
        x: 46,
        y: 44,
        title: "کی‌کپ‌های PBT مات",
        detail: "مقاوم در برابر براق‌شدن به همراه سوئیچ‌های خطی لوب‌شده.",
      },
      {
        id: "glow",
        x: 34,
        y: 66,
        title: "نورپردازی کهربایی ملایم",
        detail: "پخش نور یکنواخت ۲۷۰۰ کلوین بدون خستگی چشم در شب.",
      },
    ],
  },
  {
    id: "analog",
    tabLabel: "آکوستیک آنالوگ",
    subtitle: "بازوی برنجی و پلاتر شیشه دودی",
    headline: "گرمای اصیل وینیل با تعادل بی‌لرزش",
    description:
      "گرامافون سولیس با پلاتر سنگین شیشه دودی، وزنه تثبیت‌کننده مرکزی و بازوی تون‌آرم برنجی دقیق، هر شیار صفحه را با کمترین نویز و عمیق‌ترین صحنه صوتی بازپخش می‌کند.",
    imageUrl: "/images/prod-turntable.jpg",
    slug: "vira-solis-turntable",
    materialTag: "VR-T400 • AUDIOPHILE",
    hotspots: [
      {
        id: "tonearm",
        x: 88,
        y: 28,
        title: "تون‌آرم دقیق برنجی",
        detail: "مجهز به وزنه تعادل ضدلغزش و بلبرینگ‌های کم‌اصطکاک ژاپنی.",
      },
      {
        id: "puck",
        x: 45,
        y: 24,
        title: "وزنه تثبیت‌کننده مرکزی",
        detail: "تراش‌خورده از برنج جامد برای حذف کامل لرزش و تاب صفحه.",
      },
      {
        id: "platter",
        x: 43,
        y: 46,
        title: "پلاتر شیشه دودی ۱.۸ کیلویی",
        detail: "حفظ سرعت چرخش ثابت و جذب ارتعاشات محیطی.",
      },
    ],
  },
  {
    id: "espresso",
    tabLabel: "فولاد و ترموبلاک",
    subtitle: "عصاره‌گیری دقیق ۹ بار در خانه",
    headline: "هنر قهوه تخصصی در قاب مشکی مات",
    description:
      "بدنه فولاد پوشش‌داده‌شده در کنار فشارسنج آنالوگ، پورتافیلتر ۵۸ میلی‌متری برنجی و سیستم کنترل دمای PID، هر فنجان اسپرسو را با کرمای غلیظ و یکنواخت آماده می‌کند.",
    imageUrl: "/images/prod-espresso.jpg",
    slug: "vira-bar-espresso-machine",
    materialTag: "VR-B500 • PID 9-BAR",
    hotspots: [
      {
        id: "gauge",
        x: 42,
        y: 20,
        title: "فشارسنج آنالوگ برنجی",
        detail: "نمایش لحظه‌ای فشار عصاره‌گیری در محدوده استاندارد ۹ بار.",
      },
      {
        id: "portafilter",
        x: 27,
        y: 42,
        title: "پورتافیلتر ۵۸ میلی‌متری",
        detail: "دسته برنجی برس‌خورده با توزیع وزن متعادل و سبد استیل دقیق.",
      },
      {
        id: "wand",
        x: 75,
        y: 50,
        title: "نازل بخار حرفه‌ای",
        detail: "بخار خشک و یکنواخت برای تهیه میکروفوم ابریشمی لاته آرت.",
      },
    ],
  },
];

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {formatNumber(val)}
      {suffix}
    </span>
  );
}

export function CraftsmanshipShowcase({
  productCount,
}: {
  productCount: number;
}) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const scene = SCENES[sceneIdx];
  const [activeHotspotId, setActiveHotspotId] = useState(
    SCENES[0].hotspots[0].id
  );

  const activeHotspot =
    scene.hotspots.find((h) => h.id === activeHotspotId) ?? scene.hotspots[0];

  function selectScene(index: number) {
    setSceneIdx(index);
    setActiveHotspotId(SCENES[index].hotspots[0].id);
  }

  const stats = [
    { label: "محصول دست‌چین‌شده در کاتالوگ", value: productCount, suffix: "+" },
    { label: "ماه گارانتی اصالت و خدمات", value: 24, suffix: "" },
    { label: "رضایت خریداران تاییدشده", value: 99, suffix: "٪" },
    { label: "ساعت تحویل اکسپرس سراسر کشور", value: 48, suffix: "" },
  ];

  return (
    <section
      id="craftsmanship"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-4 pt-24 sm:px-6 lg:px-10"
    >
      <div className="relative overflow-hidden rounded-[34px] border border-white/[0.09] bg-gradient-to-br from-[#121620] via-[#0B0D13] to-[#13100A] p-6 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#D4A853]/10 blur-3xl"
        />

        {/* Header & tabs */}
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4A853]">
              <Layers className="h-3.5 w-3.5" />
              <span>کالبدشکافی تعاملی متریال</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#F5F3EE] sm:text-4xl">
              جزئیاتی که با لمس و نگاه حس می‌شوند
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCENES.map((s, idx) => {
              const active = idx === sceneIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectScene(idx)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                    active
                      ? "text-[#07080B]"
                      : "border border-white/12 bg-white/[0.03] text-white/75 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="craftSceneTab"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-l from-[#E8C57B] to-[#D4A853]"
                    />
                  )}
                  <span className="relative z-10">{s.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Interactive Stage */}
        <div className="relative mt-9 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Hotspot Photo */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#07080B]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={scene.id}
                  src={scene.imageUrl}
                  alt={scene.headline}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-center"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

              {/* Hotspot markers */}
              {scene.hotspots.map((hs, idx) => {
                const isSelected = hs.id === activeHotspot.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => setActiveHotspotId(hs.id)}
                    onMouseEnter={() => setActiveHotspotId(hs.id)}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    aria-label={hs.title}
                  >
                    <span
                      className={cn(
                        "animate-pulse-ring absolute inset-0 rounded-full bg-[#D4A853]",
                        isSelected ? "opacity-90" : "opacity-50"
                      )}
                    />
                    <span
                      className={cn(
                        "relative flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-extrabold shadow-lg transition-transform duration-200",
                        isSelected
                          ? "scale-115 border-[#F5F3EE] bg-[#D4A853] text-[#07080B]"
                          : "border-[#E8C57B]/80 bg-black/75 text-[#E8C57B] hover:scale-110"
                      )}
                    >
                      {formatNumber(idx + 1)}
                    </span>
                  </button>
                );
              })}

              <span
                dir="ltr"
                className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] tracking-wider text-white/80 backdrop-blur-md"
              >
                {scene.materialTag}
              </span>
            </div>
          </div>

          {/* Editorial explanation + live hotspot inspector */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <p className="text-xs font-semibold text-[#E8C57B]">
                  {scene.subtitle}
                </p>
                <h3 className="mt-2 text-2xl font-extrabold leading-snug text-[#F5F3EE]">
                  {scene.headline}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  {scene.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Active hotspot callout card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-6 rounded-2xl border border-[#D4A853]/30 bg-[#D4A853]/[0.07] p-5 backdrop-blur-md"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#E8C57B]">
                  <Cpu className="h-4 w-4" />
                  <span>{activeHotspot.title}</span>
                </div>
                <p className="mt-2 text-xs leading-6 text-white/75">
                  {activeHotspot.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {scene.hotspots.map((hs, idx) => (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => setActiveHotspotId(hs.id)}
                  className={cn(
                    "rounded-xl border px-3 py-1.5 text-xs transition-colors",
                    hs.id === activeHotspot.id
                      ? "border-[#D4A853]/60 bg-[#D4A853]/15 font-semibold text-[#E8C57B]"
                      : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white"
                  )}
                >
                  {formatNumber(idx + 1)}. {hs.title}
                </button>
              ))}
            </div>

            <Link
              href={`/products/${scene.slug}`}
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-3 text-xs font-bold text-[#F5F3EE] transition-all hover:border-[#D4A853]/60 hover:bg-[#D4A853]/15 hover:text-[#E8C57B]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D4A853]" />
              <span>مشاهده محصول و مشخصات کامل</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Scroll-triggered animated counters */}
        <div className="relative mt-12 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 text-center sm:p-5"
            >
              <div className="text-gold-gradient text-3xl font-black sm:text-4xl">
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-xs text-white/58">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
