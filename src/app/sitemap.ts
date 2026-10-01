import type { MetadataRoute } from "next";
import { publishedCases } from "@/data/cases";
import { siteUrl } from "@/lib/site";

// /cv is deliberately absent: it is noindex and reached only by direct link.
const pages = ["/", "/services", "/work", "/pricing", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({
      url: path === "/" ? siteUrl : `${siteUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...publishedCases.map((study) => ({ url: `${siteUrl}/work/${study.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
