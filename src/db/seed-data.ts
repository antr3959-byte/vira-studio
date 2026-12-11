import type { ProductColor, ProductSpec } from "./schema";

export interface SeedCategory {
  slug: string;
  name: string;
  subtitle: string;
  imageUrl: string;
  iconName: string;
  sortOrder: number;
}

export interface SeedProduct {
  slug: string;
  sku: string;
  name: string;
  shortDescription: string;
  description: string;
  categorySlug: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  imageUrl: string;
  galleryUrls: string[];
  colors: ProductColor[];
  specs: ProductSpec[];
  badge: string | null;
  isFeatured: boolean;
  isHero: boolean;
  heroTagline: string | null;
  sortOrder: number;
}

export interface SeedReview {
  productSlug: string;
  authorName: string;
  rating: number;
  title: string;
  comment: string;
}

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    slug: "audio",
    name: "صوتی و آکوستیک",
    subtitle: "صدای استودیویی با مهندسی آلومینیوم و چوب",
    imageUrl: "/images/hero-headphones.jpg",
    iconName: "Headphones",
    sortOrder: 1,
  },
  {
    slug: "wearables",
    name: "ساعت و پوشیدنی",
    subtitle: "تیتانیوم تراش‌خورده و شیشه یاقوت کبود",
    imageUrl: "/images/hero-watch.jpg",
    iconName: "Watch",
    sortOrder: 2,
  },
  {
    slug: "optics",
    name: "عکاسی و اپتیک",
    subtitle: "لنزهای دقیق و ثبت سینمایی لحظه‌ها",
    imageUrl: "/images/prod-camera.jpg",
    iconName: "Camera",
    sortOrder: 3,
  },
  {
    slug: "workspace",
    name: "تجهیزات میز کار",
    subtitle: "ابزارهای مینیمال CNC برای خالقان حرفه‌ای",
    imageUrl: "/images/prod-keyboard.jpg",
    iconName: "Keyboard",
    sortOrder: 4,
  },
  {
    slug: "lighting",
    name: "نورپردازی معماری",
    subtitle: "نور گرم کهربایی و شیشه‌های دمیده‌شده دستی",
    imageUrl: "/images/prod-lamp.jpg",
    iconName: "Lamp",
    sortOrder: 5,
  },
  {
    slug: "smart-home",
    name: "خانه هوشمند و سبک زندگی",
    subtitle: "اشیای کاربردی با اصالت طراحی معاصر",
    imageUrl: "/images/prod-espresso.jpg",
    iconName: "Sparkles",
    sortOrder: 6,
  },
];

export const SEED_PRODUCTS: SeedProduct[] = [
  {
    slug: "vira-h1-studio-headphones",
    sku: "VR-H100",
    name: "هدفون استودیویی بی‌سیم ویرا H1",
    shortDescription:
      "درایورهای تیتانیومی ۵۰ میلی‌متری، حذف نویز تطبیقی و بدنه آلومینیوم آنودایز شده با جزئیات برنج شامپاینی.",
    description:
      "هدفون پرچم‌دار ویرا H1 حاصل ترکیب هنر آکوستیک کلاسیک و مهندسی مواد مدرن است. گوشی‌های ساخته شده از آلومینیوم تراش‌خورده CNC به همراه بالشتک‌های چرم طبیعی بسیار نرم، ساعت‌ها گوش دادن بدون خستگی را تضمین می‌کنند. سیستم حذف نویز فعال هیبریدی با ۶ میکروفون دقیق، محیط اطراف را کاملاً ایزوله کرده و تفکیک فرکانسی بی‌نقصی ارائه می‌دهد.",
    categorySlug: "audio",
    price: 28_500_000,
    compareAtPrice: 33_000_000,
    stock: 14,
    imageUrl: "/images/hero-headphones.jpg",
    galleryUrls: ["/images/hero-headphones.jpg", "/images/prod-earbuds.jpg"],
    colors: [
      { name: "مشکی ابسیدین و طلایی", hex: "#1B1A17" },
      { name: "شامپاینی برس‌خورده", hex: "#C8A464" },
      { name: "گرافیت مات", hex: "#3A3E46" },
    ],
    specs: [
      { label: "درایور آکوستیک", value: "۵۰ میلی‌متری تیتانیومی Hi-Res" },
      { label: "عمر باتری", value: "تا ۵۵ ساعت پخش مداوم (با ANC: ۳۸ ساعت)" },
      { label: "اتصال بی‌سیم", value: "Bluetooth 5.4 / LDAC / USB-C Lossless" },
      { label: "جنس بدنه", value: "آلومینیوم آنودایز شده، برنج و چرم بره" },
      { label: "وزن", value: "۳۱۰ گرم" },
      { label: "گارانتی", value: "۲۴ ماه گارانتی اصالت و تعویض ویرا" },
    ],
    badge: "پرچم‌دار",
    isFeatured: true,
    isHero: true,
    heroTagline: "سکوت مطلق، صدای خالص استودیویی",
    sortOrder: 1,
  },
  {
    slug: "vira-aura-360-speaker",
    sku: "VR-S360",
    name: "اسپیکر معماری ۳۶۰ درجه آورا",
    shortDescription:
      "پخش صدای همه‌جهته با تیغه‌های چوب بلوط دودی، ولوم چرخان برنجی و نورپردازی محیطی گرم.",
    description:
      "اسپیکر آورا فراتر از یک پخش‌کننده صوتی، یک مجسمه معماری برای فضای نشیمن و استودیو است. بدنه استوانه‌ای آن با تیغه‌های دقیق چوب بلوط طبیعی دودی پوشانده شده که امواج صوتی را به صورت یکنواخت در زاویه ۳۶۰ درجه منتشر می‌کند. حلقه کنترلی برنجی بالای دستگاه با حس مکانیکی دقیق، تنظیم صدا و جابه‌جایی قطعات را به تجربه‌ای لذت‌بخش تبدیل می‌کند.",
    categorySlug: "audio",
    price: 42_900_000,
    compareAtPrice: null,
    stock: 9,
    imageUrl: "/images/hero-speaker.jpg",
    galleryUrls: ["/images/hero-speaker.jpg", "/images/prod-turntable.jpg"],
    colors: [
      { name: "بلوط دودی و برنج", hex: "#4B3728" },
      { name: "مشکی کربن", hex: "#191B1F" },
    ],
    specs: [
      { label: "توان خروجی", value: "۲۴۰ وات RMS کلاس D" },
      { label: "پراکندگی صدا", value: "۳۶۰ درجه با کالیبراسیون خودکار اتاق" },
      { label: "اتصالات", value: "Wi-Fi 6، AirPlay 2، Spotify Connect، HDMI eARC" },
      { label: "متریال", value: "چوب بلوط طبیعی، آلومینیوم و برنج جامد" },
      { label: "ابعاد", value: "۳۲ × ۱۸ × ۱۸ سانتی‌متر" },
      { label: "گارانتی", value: "۲۴ ماه گارانتی اختصاصی ویرا" },
    ],
    badge: "پرفروش",
    isFeatured: true,
    isHero: true,
    heroTagline: "معماری صدا در تمام زوایای فضا",
    sortOrder: 2,
  },
  {
    slug: "vira-x9-titanium-chronograph",
    sku: "VR-W900",
    name: "کرنوگراف تیتانیومی ویرا X9",
    shortDescription:
      "قاب تیتانیوم گرید ۵، کریستال یاقوت کبود گنبدی، شاخص‌های طلایی درخشان و بند بافته‌شده ضدآب.",
    description:
      "کرنوگراف هیبریدی ویرا X9 ظرافت ساعت‌سازی کلاسیک سوئیسی را با حسگرهای هوشمند نامرئی در هم آمیخته است. قاب ۴۱ میلی‌متری از تیتانیوم گرید ۵ با پرداخت برس‌خورده تیره، در برابر خط و خش و فشار آب تا عمق ۱۰۰ متر مقاوم است. نشانگرهای ساعت با روکش طلای شامپاینی و شبرنگ ملایم، خوانایی فوق‌العاده‌ای در هر نور محیطی فراهم می‌کنند.",
    categorySlug: "wearables",
    price: 38_900_000,
    compareAtPrice: 44_500_000,
    stock: 11,
    imageUrl: "/images/hero-watch.jpg",
    galleryUrls: ["/images/hero-watch.jpg"],
    colors: [
      { name: "تیتانیوم تیره و طلا", hex: "#2A2826" },
      { name: "نقره‌ای تیتانیوم", hex: "#9CA3AF" },
    ],
    specs: [
      { label: "قطر قاب", value: "۴۱ میلی‌متر / ضخامت ۱۰.۲ میلی‌متر" },
      { label: "جنس قاب", value: "تیتانیوم گرید ۵ با پوشش PVD" },
      { label: "شیشه", value: "یاقوت کبود گنبدی با پوشش ضدبازتاب" },
      { label: "مقاومت در برابر آب", value: "۱۰ اتمسفر (۱۰۰ متر)" },
      { label: "موتور", value: "کرنوگراف دقیق هیبریدی با ذخیره انرژی ۷۲ ساعته" },
      { label: "گارانتی", value: "۳۶ ماه گارانتی بین‌المللی ویرا" },
    ],
    badge: "جدید",
    isFeatured: true,
    isHero: true,
    heroTagline: "دقت زمان در قالب تیتانیوم خالص",
    sortOrder: 3,
  },
  {
    slug: "vira-m1-rangefinder-camera",
    sku: "VR-C101",
    name: "دوربین فول‌فریم رنج‌فایندر ویرا M1",
    shortDescription:
      "سنسور ۶۰ مگاپیکسلی فول‌فریم، بدنه آلیاژ منیزیم و چرم الماس‌بافت با شاتر برنجی دست‌ساز.",
    description:
      "ویرا M1 برای عکاسانی طراحی شده که اصالت لمس مکانیکی و کیفیت تصویر بی‌رقیب را هم‌زمان می‌خواهند. سنسور فول‌فریم BSI CMOS با گستره دینامیکی ۱۵ استاپ، جزئیات سایه‌ها و هایلایت‌ها را با رنگ‌بندی سینمایی ثبت می‌کند. دکمه‌ها و پیچ‌های تنظیم سرعت شاتر از برنج تراش‌خورده ساخته شده‌اند تا سال‌ها کارکرد دقیق داشته باشند.",
    categorySlug: "optics",
    price: 128_000_000,
    compareAtPrice: null,
    stock: 5,
    imageUrl: "/images/prod-camera.jpg",
    galleryUrls: ["/images/prod-camera.jpg"],
    colors: [
      { name: "مشکی مات و برنج", hex: "#141416" },
      { name: "کروم تیره", hex: "#4B5563" },
    ],
    specs: [
      { label: "حسگر تصویر", value: "۶۰ مگاپیکسل فول‌فریم BSI CMOS" },
      { label: "گستره دینامیکی", value: "۱۵ استاپ / عمق رنگ ۱۴ بیت" },
      { label: "لنز همراه", value: "۳۵ میلی‌متر f/1.4 آسفریکال" },
      { label: "منظره‌یاب", value: "هیبریدی اپتیکال-الکترونیکی ۵.۷۶ میلیون نقطه" },
      { label: "بدنه", value: "آلیاژ منیزیم، برنج و روکش چرم مقاوم در برابر رطوبت" },
      { label: "گارانتی", value: "۲۴ ماه گارانتی تخصصی اپتیک" },
    ],
    badge: "پرچم‌دار",
    isFeatured: true,
    isHero: false,
    heroTagline: null,
    sortOrder: 4,
  },
  {
    slug: "vira-k75-cnc-keyboard",
    sku: "VR-K075",
    name: "کیبورد مکانیکی CNC ویرا K75",
    shortDescription:
      "بدنه یکپارچه آلومینیوم تراش‌خورده، نور پس‌زمینه کهربایی گرم و ولوم چرخان برنجی قابل برنامه‌ریزی.",
    description:
      "تجربه تایپ با ویرا K75 شبیه نواختن یک ساز دقیق است. شاسی ۱.۶ کیلوگرمی آلومینیوم ۶۰۶۳ با سیستم نصب گسکت سیلیکونی، صدای تایپ عمیق و بی‌نقصی ایجاد می‌کند. کی‌کپ‌های PBT مات بدون حروف با نورپردازی کهربایی ملایم و پشتیبانی از اتصال سه‌حالته (بلوتوث، ۲.۴ گیگاهرتز و USB-C) میز کار شما را ارتقا می‌دهند.",
    categorySlug: "workspace",
    price: 15_900_000,
    compareAtPrice: 18_500_000,
    stock: 19,
    imageUrl: "/images/prod-keyboard.jpg",
    galleryUrls: ["/images/prod-keyboard.jpg"],
    colors: [
      { name: "گرافیت و طلایی", hex: "#23252A" },
      { name: "نقره فضایی", hex: "#6B7280" },
    ],
    specs: [
      { label: "چیدمان", value: "۷۵ درصد فشرده (۸۱ کلید + ولوم برنجی)" },
      { label: "سوئیچ‌ها", value: "خطی لوب‌شده کارخانه‌ای (Hot-Swappable)" },
      { label: "جنس بدنه", value: "آلومینیوم ۶۰۶۳ آنودایز شده CNC" },
      { label: "باتری", value: "۴۰۰۰ میلی‌آمپر (تا ۲۰۰ ساعت بدون نور)" },
      { label: "سازگاری", value: "macOS، Windows، Linux، iPadOS" },
      { label: "وزن", value: "۱۶۲۰ گرم" },
    ],
    badge: "پرفروش",
    isFeatured: true,
    isHero: false,
    heroTagline: null,
    sortOrder: 5,
  },
  {
    slug: "vira-amber-dome-lamp",
    sku: "VR-L210",
    name: "چراغ رومیزی کهربایی گنبدی ویرا",
    shortDescription:
      "کلاهک شیشه دمیده‌شده دودی-کهربایی، پایه برنجی برس‌خورده، دیمر لمسی سه‌مرحله‌ای و شارژ بی‌سیم.",
    description:
      "چراغ رومیزی قابل حمل ویرا با الهام از معماری مدرن اروپایی، نوری گرم و آرامش‌بخش (۲۲۰۰ تا ۳۰۰۰ کلوین) را بدون خیرگی در فضا پخش می‌کند. کلاهک شیشه‌ای آن به‌صورت دستی دمیده شده و روی ستونی از برنج برس‌خورده قرار گرفته است. با باتری داخلی قدرتمند، تا ۴۸ ساعت بدون نیاز به سیم قابل استفاده در تمام نقاط خانه است.",
    categorySlug: "lighting",
    price: 12_400_000,
    compareAtPrice: null,
    stock: 16,
    imageUrl: "/images/prod-lamp.jpg",
    galleryUrls: ["/images/prod-lamp.jpg"],
    colors: [
      { name: "برنج و شیشه کهربایی", hex: "#C59B52" },
      { name: "برنز تیره و دودی", hex: "#5C4735" },
    ],
    specs: [
      { label: "دمای رنگ نور", value: "۲۲۰۰K تا ۳۰۰۰K (CRI 95+)" },
      { label: "کنترل نور", value: "دیمر لمسی پیوسته روی پایه برنجی" },
      { label: "عمر باتری", value: "تا ۴۸ ساعت در حالت نور ملایم" },
      { label: "جنس", value: "شیشه بوروسیلیکات دمیده‌شده و برنج طبیعی" },
      { label: "ارتفاع", value: "۲۹ سانتی‌متر / قطر کلاهک ۲۱ سانتی‌متر" },
      { label: "شارژ", value: "درگاه USB-C مخفی با کابل بافته‌شده" },
    ],
    badge: "جدید",
    isFeatured: true,
    isHero: false,
    heroTagline: null,
    sortOrder: 6,
  },
  {
    slug: "vira-solis-turntable",
    sku: "VR-T400",
    name: "گرامافون آدیوفایل سولیس",
    shortDescription:
      "صفحه شیشه دودی سنگین، بازوی تون‌آرم برنجی دقیق، پری‌امپ داخلی و موتور بی‌لرزش تسمه‌ای.",
    description:
      "گرامافون سولیس گرمای اصیل صفحات وینیل را با طراحی مینیمال قرن بیست‌ویکم به خانه می‌آورد. صفحه چرخان سنگین از شیشه مات دودی در کنار پایه‌های ایزولاتور مغناطیسی، هرگونه لرزش محیطی را حذف می‌کند. کارتریج آهنربای متحرک کالیبره‌شده به همراه پری‌امپ فونو داخلی، اتصال مستقیم به اسپیکرهای مدرن را آسان می‌سازد.",
    categorySlug: "audio",
    price: 54_000_000,
    compareAtPrice: 60_000_000,
    stock: 6,
    imageUrl: "/images/prod-turntable.jpg",
    galleryUrls: ["/images/prod-turntable.jpg", "/images/hero-speaker.jpg"],
    colors: [
      { name: "مشکی مات و طلایی", hex: "#17181B" },
      { name: "گردویی تیره", hex: "#4A3525" },
    ],
    specs: [
      { label: "سیستم چرخش", value: "تسمه‌ای دقیق با سرعت ۳۳.۳ و ۴۵ دور" },
      { label: "پلاتر", value: "شیشه دودی حرارت‌دیده ۱.۸ کیلوگرمی" },
      { label: "تون‌آرم", value: "برنج و فیبر کربن با وزنه تعادل دقیق" },
      { label: "خروجی‌ها", value: "RCA طلاکاری شده، Phono/Line، بلوتوث aptX HD" },
      { label: "نسبت سیگنال به نویز", value: "۷۴ دسی‌بل" },
      { label: "گارانتی", value: "۲۴ ماه گارانتی اصالت ویرا" },
    ],
    badge: "نسخه محدود",
    isFeatured: true,
    isHero: false,
    heroTagline: null,
    sortOrder: 7,
  },
  {
    slug: "vira-bar-espresso-machine",
    sku: "VR-B500",
    name: "اسپرسوساز دقیق صنعتی ویرا بار",
    shortDescription:
      "کنترل دمای PID، فشارسنج آنالوگ برنجی، پورتافیلتر ۵۸ میلی‌متری و بدنه فولاد مشکی مات.",
    description:
      "ویرا بار تجربه عصاره‌گیری در سطح کافه‌های تخصصی را به پیشخوان آشپزخانه شما می‌آورد. سیستم گرمایش سریع ترموبلاک دوگانه با کنترل دقیق دمای PID، عصاره‌گیری یکنواخت با فشار ۹ بار ثابت را تضمین می‌کند. دسته پورتافیلتر و نازل بخار از برنج صیقلی ساخته شده و با بدنه فولادی مشکی مات جلوه‌ای مجلل ایجاد می‌کنند.",
    categorySlug: "smart-home",
    price: 67_000_000,
    compareAtPrice: null,
    stock: 7,
    imageUrl: "/images/prod-espresso.jpg",
    galleryUrls: ["/images/prod-espresso.jpg"],
    colors: [
      { name: "مشکی ابسیدین و برنج", hex: "#141518" },
      { name: "سفید سنگی و برنج", hex: "#E5E2DC" },
    ],
    specs: [
      { label: "فشار پمپ", value: "۹ بار پروفایل‌دار (پمپ ارتعاشی کم‌صدا)" },
      { label: "پورتافیلتر", value: "۵۸ میلی‌متری استاندارد حرفه‌ای" },
      { label: "کنترل دما", value: "PID دیجیتال با دقت ۰.۵ درجه سانتی‌گراد" },
      { label: "ظرفیت مخزن آب", value: "۲.۲ لیتر جداشونده با فیلتر رسوب" },
      { label: "توان مصرفی", value: "۱۶۵۰ وات / زمان آماده‌سازی ۴۵ ثانیه" },
      { label: "گارانتی", value: "۲۴ ماه خدمات پس از فروش ویرا" },
    ],
    badge: "پرچم‌دار",
    isFeatured: true,
    isHero: false,
    heroTagline: null,
    sortOrder: 8,
  },
  {
    slug: "vira-pod-pro-earbuds",
    sku: "VR-E220",
    name: "ایربادز بی‌سیم ویرا پاد پرو",
    shortDescription:
      "کیس شارژ آلومینیومی با حاشیه طلایی، حذف نویز فعال ۴۵ دسی‌بل و صدای سه‌بعدی فراگیر.",
    description:
      "ایربادز ویرا پاد پرو برای همراهی روزانه با بالاترین استاندارد صوتی و زیبایی‌شناسی ساخته شده است. کیس شارژ هندسی آن از آلومینیوم برس‌خورده با لولای مغناطیسی بی‌صدا تولید شده و تا ۳۶ ساعت شارژ همراه فراهم می‌کند. درایورهای دوگانه داینامیک و آرمیچر متعادل، بیس دقیق و جزئیات درخشان را ارائه می‌دهند.",
    categorySlug: "audio",
    price: 11_800_000,
    compareAtPrice: 14_200_000,
    stock: 25,
    imageUrl: "/images/prod-earbuds.jpg",
    galleryUrls: ["/images/prod-earbuds.jpg", "/images/hero-headphones.jpg"],
    colors: [
      { name: "گرافیت و شامپاینی", hex: "#26282C" },
      { name: "طلایی شنی", hex: "#C8A971" },
    ],
    specs: [
      { label: "حذف نویز", value: "ANC تطبیقی تا ۴۵ دسی‌بل + حالت شفافیت" },
      { label: "شارژدهی", value: "۹ ساعت گوشی‌ها / ۳۶ ساعت با کیس شارژ" },
      { label: "استاندارد مقاومت", value: "IP55 مقاوم در برابر آب و گردوغبار" },
      { label: "شارژ کیس", value: "USB-C سریع و شارژ بی‌سیم Qi2" },
      { label: "کدک‌های صوتی", value: "aptX Adaptive، AAC، SBC" },
      { label: "وزن هر گوشی", value: "۵.۴ گرم" },
    ],
    badge: "پرفروش",
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 9,
  },
  {
    slug: "vira-lumin-4k-projector",
    sku: "VR-P400",
    name: "پروژکتور لیزری قابل حمل 4K لومین",
    shortDescription:
      "تصویر ۴K تا ۱۵۰ اینچ، فوکوس خودکار لیزری، پایه چرخان ۱۸۰ درجه و اسپیکر دالبی داخلی.",
    description:
      "سینمای اختصاصی خود را به هر اتاقی ببرید. پروژکتور استوانه‌ای لومین با منبع نور لیزری سه‌گانه RGB و لنز شیشه‌ای چندلایه با حلقه برنجی، تصویری زنده و پرکنتراست تا ابعاد ۱۵۰ اینچ روی دیوار یا سقف ایجاد می‌کند. تصحیح خودکار زاویه (Keystone) و فوکوس آنی باعث می‌شود در کمتر از ۳ ثانیه آماده پخش باشد.",
    categorySlug: "optics",
    price: 49_500_000,
    compareAtPrice: 56_000_000,
    stock: 8,
    imageUrl: "/images/prod-projector.jpg",
    galleryUrls: ["/images/prod-projector.jpg"],
    colors: [
      { name: "مشکی مات و برنج", hex: "#15161A" },
      { name: "خاکستری تیتانیوم", hex: "#474B54" },
    ],
    specs: [
      { label: "وضوح تصویر", value: "4K UHD (3840 × 2160) با HDR10+" },
      { label: "روشنایی", value: "۱۴۰۰ انسی لومن لیزری" },
      { label: "ابعاد تصویر", value: "۴۰ تا ۱۵۰ اینچ با فوکوس خودکار" },
      { label: "سیستم صوتی", value: "دو اسپیکر ۱۰ وات با پشتیبانی Dolby Atmos" },
      { label: "عمر منبع نور", value: "۳۰,۰۰۰ ساعت کارکرد" },
      { label: "اتصالات", value: "HDMI 2.1، USB-C، Wi-Fi 6، بلوتوث ۵.۳" },
    ],
    badge: "جدید",
    isFeatured: true,
    isHero: false,
    heroTagline: null,
    sortOrder: 10,
  },
  {
    slug: "vira-gold-condenser-mic",
    sku: "VR-M800",
    name: "میکروفون کاندنسر استودیویی طلایی",
    shortDescription:
      "کپسول دیافراگم بزرگ با روکش طلا، ضبط ۲۴ بیت / ۱۹۲ کیلوهرتز ویژه پادکست و وکال حرفه‌ای.",
    description:
      "میکروفون استودیویی ویرا M800 با توری آکوستیک طلایی و کپسول ۳۴ میلی‌متری، گرما و شفافیت صدای انسان و سازهای آکوستیک را با حداقل نویز پس‌زمینه ثبت می‌کند. مجهز به خروجی هم‌زمان XLR و USB-C برای اتصال آسان به کارت صدای حرفه‌ای یا لپ‌تاپ.",
    categorySlug: "audio",
    price: 16_400_000,
    compareAtPrice: 19_000_000,
    stock: 13,
    imageUrl:
      "https://images.pexels.com/photos/2337415/pexels-photo-2337415.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/2337415/pexels-photo-2337415.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [
      { name: "طلایی استودیویی", hex: "#D4A853" },
      { name: "مشکی مات", hex: "#1F2024" },
    ],
    specs: [
      { label: "الگوی قطبی", value: "کاردیوئید، دوجهته و همه‌جهته" },
      { label: "پاسخ فرکانسی", value: "۲۰ هرتز تا ۲۰ کیلوهرتز" },
      { label: "کپسول", value: "۳۴ میلی‌متری با روکش طلای ۲۴ عیار" },
      { label: "اتصال", value: "XLR بالانس و USB-C (24-bit/192kHz)" },
      { label: "نویز ذاتی", value: "۶ دسی‌بل (A-weighted)" },
    ],
    badge: null,
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 11,
  },
  {
    slug: "vira-solar-gold-automatic-watch",
    sku: "VR-W620",
    name: "ساعت اتوماتیک طلایی سولار",
    shortDescription:
      "بند استیل ضدزنگ با آبکاری طلای ۱۸ عیار، صفحه مشکی صیقلی و موتور مکانیکی خودکوک.",
    description:
      "ساعت سولار جلوه‌ای جسورانه و کلاسیک برای موقعیت‌های رسمی است. تضاد صفحه مشکی براق با بدنه و بند طلایی برس‌خورده، درخششی بی‌زمان ایجاد می‌کند. موتور مکانیکی اتوماتیک با ۲۸,۸۰۰ نوسان در ساعت از پشت قاب شیشه‌ای قابل مشاهده است.",
    categorySlug: "wearables",
    price: 61_500_000,
    compareAtPrice: null,
    stock: 4,
    imageUrl:
      "https://images.pexels.com/photos/28135838/pexels-photo-28135838.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/28135838/pexels-photo-28135838.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [
      { name: "طلای شامپاینی و مشکی", hex: "#D1A34F" },
      { name: "مشکی یکپارچه", hex: "#1A1B1E" },
    ],
    specs: [
      { label: "نوع موتور", value: "مکانیکی اتوماتیک ۲۴ جواهر" },
      { label: "ذخیره انرژی", value: "۵۲ ساعت" },
      { label: "قطر قاب", value: "۴۰ میلی‌متر" },
      { label: "جنس بدنه", value: "فولاد ۳۱۶L با پوشش PVD طلای ۱۸ عیار" },
      { label: "مقاومت آب", value: "۵۰ متر (5 ATM)" },
    ],
    badge: "نسخه محدود",
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 12,
  },
  {
    slug: "vira-ora-gold-rim-sunglasses",
    sku: "VR-G110",
    name: "عینک آفتابی فریم طلایی اورا",
    shortDescription:
      "فریم فوق‌سبک تیتانیوم طلایی، عدسی‌های پلاریزه UV400 با پوشش ضدخش و لولای فنری ژاپنی.",
    description:
      "عینک آفتابی اورا با طراحی خلبانی مدرن و فریم باریک طلایی، تعادلی ایده‌آل میان سبکی، دوام و استایل لوکس برقرار می‌کند. عدسی‌های دودی با فیلتر پلاریزه پیشرفته، انعکاس نور خورشید را به طور کامل حذف کرده و وضوح رنگی طبیعی ارائه می‌دهند.",
    categorySlug: "wearables",
    price: 9_400_000,
    compareAtPrice: 11_200_000,
    stock: 22,
    imageUrl:
      "https://images.pexels.com/photos/38185097/pexels-photo-38185097.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/38185097/pexels-photo-38185097.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [
      { name: "طلایی و عدسی دودی", hex: "#C8A45D" },
      { name: "مشکی مات", hex: "#1C1D20" },
    ],
    specs: [
      { label: "جنس فریم", value: "بتا تیتانیوم ضدحساسیت" },
      { label: "محافظت عدسی", value: "۱۰۰٪ UV400 + پلاریزه ضدبازتاب" },
      { label: "وزن", value: "۱۹ گرم" },
      { label: "اقلام همراه", value: "کیف چرمی دست‌دوز و دستمال میکروفایبر" },
    ],
    badge: null,
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 13,
  },
  {
    slug: "vira-cinema-prime-50mm-lens",
    sku: "VR-O050",
    name: "لنز پرایم سینمایی ۵۰ میلی‌متر f/1.2",
    shortDescription:
      "دیافراگم فوق‌باز f/1.2 برای بوکه ابریشمی، حلقه فوکوس دستی روان و بدنه تمام‌فلزی ضدآب.",
    description:
      "این لنز پرایم ۵۰ میلی‌متری برای پرتره‌نگاری و فیلم‌برداری در نور کم طراحی شده است. ساختار اپتیکی شامل ۱۴ المان در ۱۱ گروه با پوشش نانوکریستال، خطای رنگی را به حداقل رسانده و شارپنس خارق‌العاده‌ای از مرکز تا گوشه‌های کادر به ارمغان می‌آورد.",
    categorySlug: "optics",
    price: 44_200_000,
    compareAtPrice: 49_800_000,
    stock: 10,
    imageUrl:
      "https://images.pexels.com/photos/6441443/pexels-photo-6441443.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/6441443/pexels-photo-6441443.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [{ name: "مشکی آنودایز شده", hex: "#191A1E" }],
    specs: [
      { label: "فاصله کانونی", value: "۵۰ میلی‌متر (فول‌فریم)" },
      { label: "حداکثر دیافراگم", value: "f/1.2 با ۱۱ تیغه گرد" },
      { label: "حداقل فاصله فوکوس", value: "۴۰ سانتی‌متر" },
      { label: "قطر فیلتر", value: "۷۷ میلی‌متر" },
      { label: "وزن", value: "۷۴۰ گرم" },
    ],
    badge: null,
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 14,
  },
  {
    slug: "vira-book-pro-ultrabook",
    sku: "VR-U160",
    name: "الترابوک آلومینیومی ویرا بوک پرو",
    shortDescription:
      "نمایشگر ۱۴.۵ اینچ OLED ۱۲۰ هرتز، بدنه یکپارچه آلومینیوم تیره و باتری ۲۲ ساعته ویژه طراحان.",
    description:
      "ویرا بوک پرو ترکیبی بی‌نقص از قدرت پردازشی بالا و ظرافت طراحی صنعتی است. صفحه‌نمایش OLED با دقت رنگ ۱۰۰٪ DCI-P3 و روشنایی ۱۰۰۰ نیت، ایده‌آل برای طراحان گرافیک، تدوین‌گران و برنامه‌نویسان حرفه‌ای است. کیبورد کم‌صدا با نورپردازی یکنواخت و شاسی فوق‌باریک ۱۴ میلی‌متری حمل آن را لذت‌بخش می‌کند.",
    categorySlug: "workspace",
    price: 94_000_000,
    compareAtPrice: 102_000_000,
    stock: 8,
    imageUrl:
      "https://images.pexels.com/photos/986774/pexels-photo-986774.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/986774/pexels-photo-986774.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [
      { name: "مشکی فضایی", hex: "#1B1D22" },
      { name: "نقره‌ای مات", hex: "#9CA3AF" },
    ],
    specs: [
      { label: "نمایشگر", value: "۱۴.۵ اینچ 3.2K OLED / ۱۲۰ هرتز" },
      { label: "حافظه رم و ذخیره‌سازی", value: "۳۲ گیگابایت LPDDR5X / ۱ ترابایت NVMe" },
      { label: "پردازنده", value: "۱۶ هسته‌ای نسل جدید با موتور هوش مصنوعی" },
      { label: "درگاه‌ها", value: "۳× Thunderbolt 4، HDMI 2.1، SD Card" },
      { label: "وزن", value: "۱.۳۸ کیلوگرم" },
    ],
    badge: "جدید",
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 15,
  },
  {
    slug: "vira-air-wireless-mouse",
    sku: "VR-A090",
    name: "ماوس بی‌سیم مینیمال ویرا ایر",
    shortDescription:
      "سنسور اپتیکال ۸۰۰۰ DPI، کلیک‌های بی‌صدا، اسکرول مغناطیسی و اتصال هم‌زمان به ۳ دستگاه.",
    description:
      "ماوس ویرا ایر با انحنای ارگونومیک و سطح ابریشمی ضدلک، برای ساعت‌های طولانی کار طراحی و ادیت ساخته شده است. سنسور فوق‌دقیق آن حتی روی سطوح شیشه‌ای بدون وقفه عمل می‌کند و با یک بار شارژ USB-C تا ۷۰ روز همراه شما خواهد بود.",
    categorySlug: "workspace",
    price: 5_600_000,
    compareAtPrice: 6_900_000,
    stock: 32,
    imageUrl:
      "https://images.pexels.com/photos/17821147/pexels-photo-17821147.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/17821147/pexels-photo-17821147.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [
      { name: "سفید چینی", hex: "#EAE8E3" },
      { name: "گرافیت مات", hex: "#2A2D33" },
    ],
    specs: [
      { label: "دقت سنسور", value: "۲۰۰ تا ۸۰۰۰ DPI قابل تنظیم" },
      { label: "اتصال", value: "بلوتوث کم‌مصرف (۳ دستگاه) + دانگل ۲.۴GHz" },
      { label: "عمر باتری", value: "تا ۷۰ روز با شارژ سریع USB-C" },
      { label: "وزن", value: "۷۸ گرم" },
    ],
    badge: "پرفروش",
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 16,
  },
  {
    slug: "vira-linear-desk-lamp",
    sku: "VR-L330",
    name: "چراغ مطالعه معماری خطی نور",
    shortDescription:
      "پرتو نور گرم متمرکز بدون سوسو، بازوی آلومینیومی قابل تنظیم و حسگر نور محیطی.",
    description:
      "چراغ مطالعه خطی نور با تمرکز بر سلامت چشم و زیبایی مینیمال میز کار طراحی شده است. بازوی باریک آن با زاویه چرخش دقیق، سطح مطالعه را بدون ایجاد بازتاب روی مانیتور روشن می‌کند و به صورت خودکار شدت نور را با روشنایی اتاق تطبیق می‌دهد.",
    categorySlug: "lighting",
    price: 8_900_000,
    compareAtPrice: null,
    stock: 17,
    imageUrl:
      "https://images.pexels.com/photos/10440498/pexels-photo-10440498.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/10440498/pexels-photo-10440498.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [
      { name: "مشکی مات", hex: "#1B1C1F" },
      { name: "طلایی کهنه‌کاری", hex: "#B58F4B" },
    ],
    specs: [
      { label: "شار نوری", value: "۹۵۰ لومن (CRI 97)" },
      { label: "دمای رنگ", value: "۲۷۰۰K تا ۵۰۰۰K قابل تنظیم" },
      { label: "جنس بدنه", value: "آلومینیوم اکسترود شده و فولاد" },
      { label: "ویژگی خاص", value: "تایمر تمرکز ۴۵ دقیقه‌ای و دیمر لمسی" },
    ],
    badge: null,
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 17,
  },
  {
    slug: "vira-minimal-amber-sconce",
    sku: "VR-L405",
    name: "آباژور رومیزی مینیمال آمبر",
    shortDescription:
      "نورپردازی محیطی دراماتیک با بدنه فلزی تیره، مناسب میز کنار تخت و کتابخانه مدرن.",
    description:
      "آباژور رومیزی آمبر با پخش نور غیرمستقیم و گرم، فضایی دنج و صمیمی در شب خلق می‌کند. طراحی جمع‌وجور و ساختار فلزی سنگین آن پایداری بالایی دارد و با کلید چرخان آنالوگ می‌توانید شدت روشنایی را از نور شمع تا نور مطالعه تنظیم کنید.",
    categorySlug: "lighting",
    price: 7_300_000,
    compareAtPrice: 8_800_000,
    stock: 20,
    imageUrl:
      "https://images.pexels.com/photos/13046060/pexels-photo-13046060.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/13046060/pexels-photo-13046060.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [
      { name: "برنز دودی", hex: "#3D3229" },
      { name: "مشکی مات", hex: "#18191C" },
    ],
    specs: [
      { label: "منبع نور", value: "LED گرم کم‌مصرف ۸ وات" },
      { label: "دمای رنگ", value: "۲۴۰۰K کهربایی ملایم" },
      { label: "ابعاد", value: "۲۴ × ۱۴ سانتی‌متر" },
      { label: "کابل", value: "کابل پارچه‌ای بافته‌شده ۱.۸ متری" },
    ],
    badge: null,
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 18,
  },
  {
    slug: "vira-ceramic-smart-diffuser",
    sku: "VR-D150",
    name: "دیفیوزر رایحه سرامیکی هوشمند",
    shortDescription:
      "پخش‌کننده اولتراسونیک بی‌صدا با بدنه سرامیک مات دست‌ساز، زمان‌بندی هوشمند و نور مخفی.",
    description:
      "فضای خانه یا محل کار خود را با رایحه طبیعی اسانس‌های خالص متحول کنید. دیفیوزر سرامیکی ویرا با فناوری اولتراسونیک سرد و صدای زیر ۲۲ دسی‌بل، رطوبت ملایم و عطر یکنواخت را در فضایی تا ۴۵ مترمربع منتشر می‌کند و پس از اتمام آب به‌صورت خودکار خاموش می‌شود.",
    categorySlug: "smart-home",
    price: 6_400_000,
    compareAtPrice: null,
    stock: 28,
    imageUrl:
      "https://images.pexels.com/photos/10036639/pexels-photo-10036639.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/10036639/pexels-photo-10036639.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [
      { name: "خاکستری سنگی", hex: "#57534E" },
      { name: "مشکی مات", hex: "#1E1F22" },
    ],
    specs: [
      { label: "ظرفیت مخزن", value: "۲۲۰ میلی‌لیتر (تا ۱۲ ساعت کارکرد)" },
      { label: "پوشش فضا", value: "تا ۴۵ مترمربع" },
      { label: "سطح صدا", value: "کمتر از ۲۲ دسی‌بل (فوق‌العاده آرام)" },
      { label: "جنس بدنه", value: "سرامیک چینی مات با پایه ضدلغزش" },
    ],
    badge: null,
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 19,
  },
  {
    slug: "vira-pulse-smart-hub",
    sku: "VR-S180",
    name: "اسپیکر و هاب خانه هوشمند پالس",
    shortDescription:
      "اسپیکر قابل حمل ضدآب IP67 با پشتیبانی از پروتکل Matter، بیس عمیق و باتری ۲۴ ساعته.",
    description:
      "پالس هم یک اسپیکر قابل حمل قدرتمند برای سفر و فضای باز است و هم مرکز کنترل هوشمند تجهیزات خانه شما. با پشتیبانی از استاندارد Matter و اتصال هم‌زمان چند اسپیکر، موسیقی را در تمام اتاق‌ها با هماهنگی کامل و بیس کوبنده پخش کنید.",
    categorySlug: "smart-home",
    price: 13_900_000,
    compareAtPrice: 16_500_000,
    stock: 15,
    imageUrl:
      "https://images.pexels.com/photos/13650608/pexels-photo-13650608.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    galleryUrls: [
      "https://images.pexels.com/photos/13650608/pexels-photo-13650608.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    colors: [
      { name: "مشکی کربن", hex: "#17191D" },
      { name: "برنز تیره", hex: "#4D3E33" },
    ],
    specs: [
      { label: "توان صوتی", value: "۶۰ وات با دو رادیاتور پسیو بیس" },
      { label: "استاندارد ضدآب", value: "IP67 مقاوم در برابر آب و گردوغبار" },
      { label: "پروتکل خانه هوشمند", value: "Matter، Thread، Wi-Fi و بلوتوث ۵.۳" },
      { label: "عمر باتری", value: "۲۴ ساعت پخش + قابلیت پاوربانک" },
    ],
    badge: "جدید",
    isFeatured: false,
    isHero: false,
    heroTagline: null,
    sortOrder: 20,
  },
];

export const SEED_REVIEWS: SeedReview[] = [
  {
    productSlug: "vira-h1-studio-headphones",
    authorName: "آرش کاظمی",
    rating: 5,
    title: "کیفیت ساخت و صدای فوق‌العاده",
    comment:
      "از لحظه‌ای که جعبه را باز کردم متوجه سطح بالای متریال شدم. حذف نویز در پرواز و محیط کار بی‌نظیر است و تفکیک صدا با هدفون‌های استودیویی گران‌تر برابری می‌کند.",
  },
  {
    productSlug: "vira-h1-studio-headphones",
    authorName: "سارا محمدی",
    rating: 5,
    title: "راحت برای استفاده طولانی",
    comment:
      "روزانه حدود ۶ ساعت از آن استفاده می‌کنم و به خاطر بالشتک‌های نرم چرمی اصلاً گوش را خسته نمی‌کند. ترکیب رنگ مشکی و طلایی هم بسیار شیک است.",
  },
  {
    productSlug: "vira-aura-360-speaker",
    authorName: "پارسا رادمنش",
    rating: 5,
    title: "یک اثر هنری در سالن نشیمن",
    comment:
      "چوب بلوط دودی و ولوم برنجی بالای آن فوق‌العاده خوش‌ساخت است. صدا در تمام نقاط اتاق به صورت یکنواخت و گرم پخش می‌شود.",
  },
  {
    productSlug: "vira-aura-360-speaker",
    authorName: "نیلوفر کریمی",
    rating: 5,
    title: "بیس عمیق و کنترل‌شده",
    comment:
      "حتی در ولوم‌های بالا هیچ‌گونه اعوجاجی ندارد. اتصال از طریق AirPlay 2 و وای‌فای هم بسیار سریع و پایدار است.",
  },
  {
    productSlug: "vira-x9-titanium-chronograph",
    authorName: "ماهان شریفی",
    rating: 5,
    title: "سبک، مقاوم و بسیار لوکس",
    comment:
      "بدنه تیتانیومی باعث شده روی مچ بسیار سبک باشد. شیشه یاقوت کبود گنبدی و عقربه‌های طلایی زیر نور جلوه خاصی دارند.",
  },
  {
    productSlug: "vira-m1-rangefinder-camera",
    authorName: "دریا نیکو",
    rating: 5,
    title: "رنگ‌های سینمایی بی‌رقیب",
    comment:
      "به عنوان عکاس معماری از گستره دینامیکی و شارپنس لنز ۳۵ میلی‌متری شگفت‌زده شدم. حس مکانیکی دکمه شاتر برنجی فوق‌العاده است.",
  },
  {
    productSlug: "vira-k75-cnc-keyboard",
    authorName: "امیرحسین مرادی",
    rating: 5,
    title: "بهترین حس تایپ عمرم",
    comment:
      "وزن سنگین آلومینیوم باعث می‌شود روی میز اصلاً تکان نخورد. صدای سوئیچ‌ها بسیار آرام و عمیق است و نور کهربایی شب‌ها بی‌نظیر است.",
  },
  {
    productSlug: "vira-k75-cnc-keyboard",
    authorName: "نگار موسوی",
    rating: 4,
    title: "طراحی مینیمال و بی‌نقص",
    comment:
      "کیفیت ساخت ۱۰ از ۱۰ است و ولوم برنجی خیلی کاربردی است. برای کسانی که به تایپ بدون حروف عادت دارند انتخاب رویایی است.",
  },
  {
    productSlug: "vira-amber-dome-lamp",
    authorName: "هستی بهرامی",
    rating: 5,
    title: "نور گرم و آرامش‌بخش",
    comment:
      "اینکه بدون سیم می‌توان آن را روی میز شام یا کتابخانه جابه‌جا کرد عالی است. رنگ کهربایی شیشه فضای اتاق را کاملاً متحول کرد.",
  },
  {
    productSlug: "vira-solis-turntable",
    authorName: "فرهاد توکلی",
    rating: 5,
    title: "کیفیت صدای آنالوگ واقعی",
    comment:
      "تنظیم اولیه خیلی ساده بود و بازوی برنجی بسیار دقیق عمل می‌کند. ظاهر آن کنار اسپیکر آورا بی‌نقص است.",
  },
  {
    productSlug: "vira-bar-espresso-machine",
    authorName: "کیانوش احمدی",
    rating: 5,
    title: "عصاره‌گیری در سطح کافه تخصصی",
    comment:
      "ثبات دما و فشار بخار برای لاته آرت حرفه‌ای است. ظاهر مشکی مات و برنجی آن آشپزخانه ما را بسیار مدرن کرده.",
  },
  {
    productSlug: "vira-pod-pro-earbuds",
    authorName: "مینا صادقی",
    rating: 5,
    title: "کیس فلزی فوق‌العاده شیک",
    comment:
      "کیفیت مکالمه در فضای شلوغ عالی است و حذف نویز آن فراتر از انتظارم بود. ارسال هم کمتر از ۲۴ ساعت انجام شد.",
  },
  {
    productSlug: "vira-lumin-4k-projector",
    authorName: "سینا فرهادی",
    rating: 5,
    title: "سینمای خانگی واقعی",
    comment:
      "فوکوس خودکار در دو ثانیه انجام می‌شود و تصویر ۱۲۰ اینچی آن در اتاق نیمه‌تاریک بسیار شفاف و پررنگ است.",
  },
  {
    productSlug: "vira-gold-condenser-mic",
    authorName: "الهام نوری",
    rating: 5,
    title: "عالی برای ضبط پادکست",
    comment:
      "صدای گرم و تمیزی دارد و نویز محیط را خیلی کم می‌گیرد. ظاهر طلایی آن هم در ویدیوها بسیار حرفه‌ای دیده می‌شود.",
  },
  {
    productSlug: "vira-solar-gold-automatic-watch",
    authorName: "بهراد قاسمی",
    rating: 5,
    title: "بسیار چشمگیر و دقیق",
    comment:
      "بسته‌بندی اختصاصی و کیفیت آبکاری طلا فوق‌العاده است. برای استایل رسمی یک انتخاب بی‌نقص محسوب می‌شود.",
  },
  {
    productSlug: "vira-ora-gold-rim-sunglasses",
    authorName: "پرنیا رحیمی",
    rating: 5,
    title: "فوق‌العاده سبک و باکیفیت",
    comment:
      "اصلاً روی بینی فشار نمی‌آورد و لنز پلاریزه آن در رانندگی روزانه وضوح عالی دارد.",
  },
  {
    productSlug: "vira-cinema-prime-50mm-lens",
    authorName: "سامان یوسفی",
    rating: 5,
    title: "بوکه نرم و شارپنس بالا",
    comment:
      "در دیافراگم ۱.۲ هم مرکز تصویر بسیار شارپ است. حلقه فوکوس دستی بسیار نرم و دقیق می‌چرخد.",
  },
  {
    productSlug: "vira-book-pro-ultrabook",
    authorName: "مهسا حسینی",
    rating: 5,
    title: "صفحه‌نمایش OLED بی‌نظیر",
    comment:
      "برای طراحی رابط کاربری و تدوین عالی است. باتری آن راحت یک روز کامل کاری را بدون شارژر جواب می‌دهد.",
  },
  {
    productSlug: "vira-air-wireless-mouse",
    authorName: "پوریا جعفری",
    rating: 5,
    title: "کلیک‌های کاملاً بی‌صدا",
    comment:
      "سوئیچ کردن بین لپ‌تاپ و تبلت با یک دکمه انجام می‌شود و طراحی بسیار تمیزی دارد.",
  },
  {
    productSlug: "vira-linear-desk-lamp",
    authorName: "آیدا رستمی",
    rating: 4,
    title: "نور یکنواخت بدون خستگی چشم",
    comment:
      "برای مطالعه شبانه و کار با مانیتور عالی است. حسگر تنظیم خودکار نور هم خیلی خوب عمل می‌کند.",
  },
  {
    productSlug: "vira-minimal-amber-sconce",
    authorName: "رضا امینی",
    rating: 5,
    title: "نورپردازی دنج و مدرن",
    comment:
      "کنار تخت گذاشتم، نور کهربایی آن بسیار آرامش‌بخش است و کیفیت کابل پارچه‌ای و بدنه عالی است.",
  },
  {
    productSlug: "vira-ceramic-smart-diffuser",
    authorName: "شقایق ملکی",
    rating: 5,
    title: "بی‌صدا و بسیار زیبا",
    comment:
      "بافت سرامیک مات آن خیلی باکلاس است و با چند قطره اسانس کل فضای نشیمن خوشبو می‌شود.",
  },
  {
    productSlug: "vira-pulse-smart-hub",
    authorName: "دانیال عباسی",
    rating: 5,
    title: "قدرتمند و خوش‌دست",
    comment:
      "هم در سفر عالی است و هم در خانه به راحتی با بقیه وسایل هوشمند هماهنگ می‌شود.",
  },
];
