import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

// Declared here rather than in the root layout so the sales pages never
// download or preload three Latin font families they do not use.
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: `${profile.name} — ${profile.role}` },
  description: profile.summary,
  alternates: { canonical: "/cv" },
  // Sent directly to HR only. Not blocked in robots.txt on purpose: a crawler
  // that cannot fetch the page never sees this noindex and may index the URL.
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: { type: "profile", locale: "en_US", title: `${profile.name} — ${profile.role}`, description: profile.summary, url: "/cv" },
};

export const viewport: Viewport = { themeColor: "#05060a", colorScheme: "dark" };

export default function CvLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      lang="en"
      className={cn(
        // isolate: keeps the sections' -z-10 backdrops above this opaque background.
        "theme-cyber isolate min-h-svh bg-background font-sans text-ink antialiased",
        spaceGrotesk.variable,
        inter.variable,
        jetbrainsMono.variable,
      )}
    >
      <SmoothScroll>{children}</SmoothScroll>
    </div>
  );
}
