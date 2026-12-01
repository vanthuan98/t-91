import "./globals.css";
import { cn } from "@/lib/utils";
import { MobileContactBar } from "@/features/home/components/mobile-contact-bar";
import { AppFooter } from "@/shared/components/app-footer";
import { AppHeader } from "@/shared/components/app-header";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";

const bodyFont = Hanken_Grotesk({
  subsets: ["latin", "vietnamese"],
  variable: "--font-t91-body",
  display: "swap",
});

const displayFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-t91-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "T91 — Đồng phục & Trang phục thể thao cao cấp",
    template: "%s · T91",
  },
  description:
    "Giải pháp đồng phục doanh nghiệp và trang phục thể thao thi đấu thiết kế riêng, sản xuất trực tiếp tại xưởng với chuẩn mực hoàn thiện châu Âu.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={cn(bodyFont.variable, displayFont.variable)}>
      <body className="flex min-h-dvh flex-col">
        <AppHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <AppFooter />
        <MobileContactBar />
      </body>
    </html>
  );
}
