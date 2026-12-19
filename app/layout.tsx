import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Yuva — Kadıköy ve Maltepe'de Kiralık Evler",
  description: "İstanbul Anadolu Yakası'nda, Kadıköy ve Maltepe'de sana iyi hissettirecek kiralık evi keşfet.",
};

export const viewport: Viewport = {
  themeColor: "#f4f5ef",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={`${dmSans.variable} ${playfair.variable} min-h-full bg-background antialiased`}>
      <body className="min-h-screen bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
