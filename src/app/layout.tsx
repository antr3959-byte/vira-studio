import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Vazirmatn } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { SearchModal } from "@/components/SearchModal";
import { QuickViewModal } from "@/components/QuickViewModal";
import { CompareBar } from "@/components/CompareBar";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "استودیو ویرا | گالری محصولات مدرن، صوتی و فناوری لوکس",
  description:
    "فروشگاه و کلکسیون تخصصی محصولات طراحی مدرن شامل تجهیزات صوتی استودیویی، ساعت‌های تیتانیومی، دوربین‌های اپتیک، نورپردازی معماری و گجت‌های هوشمند.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen bg-[#07080B] font-sans text-[#F5F3EE] antialiased">
        <StoreProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
          <WishlistDrawer />
          <SearchModal />
          <QuickViewModal />
          <CompareBar />
        </StoreProvider>
      </body>
    </html>
  );
}
