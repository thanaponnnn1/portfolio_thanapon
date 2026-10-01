/**
 * Screenshots a locally running client project for its case study.
 *
 *   node scripts/capture-work.mjs scripts/capture/<slug>.json
 *
 * Config: { "slug": "...", "baseUrl": "http://localhost:3000",
 *           "storageState": "optional/path/to/login.json",
 *           "shots": [{ "name": "home-desktop", "path": "/", "viewport": "desktop", "fullPage": false,
 *                       "waitFor": "optional css selector",
 *                       "clipHeight": "optional px, crops the shot to the top N px of the viewport" }] }
 *
 * Log-in flows differ per project, so authenticate once by hand with
 *   npx playwright codegen --save-storage=.capture/<slug>.json <url>
 * and point storageState at that file. Raw PNGs land in .capture/ (gitignored);
 * scripts/optimize-images.mjs turns them into the WebPs the site serves.
 */
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "playwright";

// `viewport` must be nested for Playwright to apply it — a flat { width, height }
// on newContext() is silently ignored and falls back to the 1280x720 default.
const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const config = JSON.parse(await readFile(process.argv[2], "utf8"));
const outDir = `.capture/${config.slug}`;
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
for (const shot of config.shots) {
  const context = await browser.newContext({
    ...VIEWPORTS[shot.viewport],
    storageState: config.storageState,
    locale: "th-TH",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(new URL(shot.path, config.baseUrl).href, { waitUntil: "networkidle" });
  // Dev-mode chrome (Next.js's dev-tools indicator, any build-error toast) never ships to
  // production and has no business in a marketing screenshot — hide it unconditionally.
  // A stylesheet rule applies live, so it also covers the portal even though the custom
  // element mounts asynchronously after this call.
  await page.addStyleTag({
    content: [
      "nextjs-portal, #__next-build-watcher, [data-nextjs-toast] { display: none !important; }",
      // Some sites' scroll-reveal components (a client-only `useReducedMotion` check that
      // disagrees with the server-rendered markup) hydrate straight into a hydration
      // mismatch and get stuck at their pre-animation opacity: 0 under prefers-reduced-motion,
      // permanently hiding real content. Since reduced motion means "skip straight to the
      // end state" anyway, force anything stuck mid-fade back to visible.
      '[style*="opacity: 0"], [style*="opacity:0"] { opacity: 1 !important; transform: none !important; }',
    ].join("\n"),
  });
  if (shot.waitFor) {
    const target = page.locator(shot.waitFor).first();
    await target.waitFor();
    // A non-fullPage shot only captures the viewport at whatever scroll position the
    // page loaded at, so a waitFor target below the fold (e.g. a loan calculator)
    // needs an explicit scroll to actually land in frame.
    if (!shot.fullPage) {
      const top = await target.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
      await page.evaluate((y) => window.scrollTo(0, Math.max(y - 100, 0)), top);
      await page.waitForTimeout(300);
    }
  }
  const clip = shot.clipHeight
    ? { x: 0, y: 0, width: VIEWPORTS[shot.viewport].viewport.width, height: shot.clipHeight }
    : undefined;
  await page.screenshot({ path: `${outDir}/${shot.name}.png`, fullPage: Boolean(shot.fullPage), clip });
  console.log("captured", shot.name);
  await context.close();
}
await browser.close();
