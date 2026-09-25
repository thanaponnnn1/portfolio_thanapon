/**
 * Canonical origin for absolute URLs (OG tags, sitemap, robots).
 *
 * Vercel injects VERCEL_PROJECT_PRODUCTION_URL, so preview and production both
 * resolve without hardcoding a domain. Override with NEXT_PUBLIC_SITE_URL once
 * a custom domain is attached.
 */
const raw =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteUrl = raw.replace(/\/+$/, "");
