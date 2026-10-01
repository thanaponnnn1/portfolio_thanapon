/**
 * Storefront shots for the online-store case. They need clicks (add to cart, open checkout),
 * which the declarative capture-work.mjs config cannot express, so this one is scripted.
 *
 *   NEXT_PUBLIC_DEMO_MODE=1 next dev -p 3000   # in ecom_work/frontend; no backend needed
 *   node scripts/capture/online-store-storefront.mjs
 *
 * The home shot is scrolled past the hero on purpose: the hero carries a photo of the owner
 * and the page marquee rotates in booth/celebrity photos that are not ours to show.
 * Hardcoded demo star ratings and review counts are removed from the DOM first.
 * The checkout form is left empty so no personal data is ever on screen.
 */
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const OUT = ".capture/online-store";
await mkdir(OUT, { recursive: true });

// Dev-only chrome and stuck scroll-reveal states must not reach a marketing screenshot.
const CLEAN_CSS =
  "nextjs-portal, #__next-build-watcher, [data-nextjs-toast] { display: none !important; } " +
  "[style*='opacity: 0'], [style*='opacity:0'] { opacity: 1 !important; transform: none !important; }";

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  locale: "th-TH",
  reducedMotion: "reduce",
});
const page = await context.newPage();

await page.goto(BASE, { waitUntil: "networkidle" });
await page.addStyleTag({ content: CLEAN_CSS });
// The demo catalogue ships hardcoded star ratings and review counts (demo-data.ts). Those are
// invented numbers on a real client's case, so strip every rating row before shooting.
await page.evaluate(() => {
  for (const el of document.querySelectorAll("p")) {
    if (/★\s*\d/.test(el.textContent ?? "") && /รีวิว/.test(el.textContent ?? "")) el.remove();
  }
});
const heading = page.getByRole("heading", { name: /สินค้าขายดี/ }).first();
const top = await heading.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
await page.evaluate((y) => window.scrollTo(0, y - 110), top);
await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/home.png` });

await page.goto(`${BASE}/products/sous-vide-beef-tongue`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /เพิ่มลงตะกร้า/ }).first().click();
await page.waitForTimeout(600);
await page.goto(`${BASE}/checkout`, { waitUntil: "networkidle" });
await page.addStyleTag({ content: CLEAN_CSS });
await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/checkout-promptpay.png` });

await browser.close();
console.log("captured home, checkout-promptpay");
