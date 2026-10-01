import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Only /api/ is blocked (nothing useful to crawl, POST only). /cv is
      // intentionally NOT disallowed: it is noindex, and a crawler that cannot
      // fetch it never sees that tag and may index the bare URL (see the cv
      // layout). AI crawlers are not blocked either (spec §14).
      disallow: "/api/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
