import Script from "next/script";

/** Umami: no cookies, so no consent banner, and ~2 KB, so no Lighthouse hit. */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (!id) return null;
  return <Script src="https://cloud.umami.is/script.js" data-website-id={id} strategy="afterInteractive" />;
}
