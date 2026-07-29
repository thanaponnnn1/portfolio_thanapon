/**
 * Frame-rate probe.
 *
 * Headless runs on SwiftShader (CPU rasterisation), so the absolute numbers are
 * far below what a real GPU produces — they are only meaningful as a *relative*
 * before/after comparison of the same scene on the same machine.
 *
 * Measures twice: with the hero on screen, and scrolled past it. The second
 * number exposes work the page is doing for pixels nobody can see.
 *
 *   node scripts/perf.mjs [url]
 */
import { chromium } from "playwright";

const url = process.argv[2] ?? "http://localhost:3000";
const SAMPLE_MS = 5000;

const browser = await chromium.launch({
  args: [
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
    "--ignore-gpu-blocklist",
    "--enable-webgl",
  ],
});

// Overridable so the same scene can be sampled at several resolutions: if fps
// scales with pixel count, the scene is fragment/fill-rate bound rather than
// CPU bound, and SwiftShader's numbers say nothing about a real GPU.
const context = await browser.newContext({
  viewport: {
    width: Number(process.env.VW ?? 1280),
    height: Number(process.env.VH ?? 800),
  },
  deviceScaleFactor: 1,
  reducedMotion: "no-preference",
});

const page = await context.newPage();

const measure = (ms) =>
  page.evaluate(
    (duration) =>
      new Promise((resolve) => {
        let frames = 0;
        const start = performance.now();
        const tick = () => {
          frames += 1;
          if (performance.now() - start < duration) {
            requestAnimationFrame(tick);
          } else {
            const elapsed = performance.now() - start;
            resolve({ fps: +(frames / (elapsed / 1000)).toFixed(1), frames });
          }
        };
        requestAnimationFrame(tick);
      }),
    ms,
  );

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
await page.waitForSelector("canvas", { timeout: 60_000 });
// Long enough for shader compilation AND for the adaptive-quality governor to
// finish stepping down. Sampling during a downgrade measures the framebuffer
// resize, not the steady state we care about.
await page.waitForTimeout(14_000);

// 1. Hero in view, pointer sweeping (the worst case the user actually meets).
const sweep = (async () => {
  for (let i = 0; i < 12; i++) {
    await page.mouse.move(200 + ((i * 130) % 900), 200 + ((i * 90) % 500), { steps: 8 });
  }
})();
const heroVisible = await measure(SAMPLE_MS);
await sweep;

// 2. Scrolled well past the hero — is the canvas still burning frames?
for (let i = 0; i < 8; i++) {
  await page.mouse.wheel(0, 800);
  await page.waitForTimeout(220);
}
await page.waitForTimeout(2500);
const heroOffscreen = await measure(SAMPLE_MS);

// Backbuffer vs CSS size tells us which resolution the governor settled on.
const settled = await page.evaluate(() => {
  const canvas = document.querySelector("canvas");
  if (!canvas) return null;
  return {
    cssWidth: canvas.clientWidth,
    bufferWidth: canvas.width,
    effectiveDpr: +(canvas.width / Math.max(1, canvas.clientWidth)).toFixed(2),
  };
});

console.log(JSON.stringify({ url, heroVisible, heroOffscreen, settled }, null, 2));

await browser.close();
