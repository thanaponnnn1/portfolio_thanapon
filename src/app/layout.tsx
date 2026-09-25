import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import { business } from "@/data/business";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Variable font: every weight in one file, which matters for mobile LCP.
const notoThai = Noto_Sans_Thai({ subsets: ["thai", "latin"], variable: "--font-noto-thai", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `รับทำเว็บคลินิกและระบบนัดหมาย LINE โคราช | ${business.brand}`,
    template: `%s | ${business.brand}`,
  },
  description:
    "ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้าในโคราช คนไข้จองเองได้ ระบบเตือนนัดผ่าน LINE เจ้าของเห็นตัวเลขทั้งร้านในหน้าเดียว",
  openGraph: { type: "website", locale: "th_TH", siteName: business.brand },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#fbfaf7", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={notoThai.variable}>
      <body className="bg-background font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
