/**
 * Visual smoke check for the WebGL hero.
 *
 * A passing `next build` says nothing about whether the GLSL compiled — that
 * only happens in a real GL context. This drives headless Chromium at the dev
 * server, sweeps the pointer across the viewport, shoots frames at each stop
 * and reports anything three.js logged while compiling shaders.
 *
 *   node scripts/screenshot.mjs [url] [outDir]
 */
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const url = process.argv[2] ?? "http://localhost:3000";
const outDir = process.argv[3] ?? "./.preview";

const VIEWPORT = { width: 1280, height: 800 };

const POINTER_STOPS = [
  { name: "center", x: 0.5, y: 0.5 },
  { name: "top-left", x: 0.12, y: 0.18 },
  { name: "bottom-right", x: 0.88, y: 0.82 },
];

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  args: [
    // Headless has no real GPU; SwiftShader gives us a conformant GL context.
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
    "--ignore-gpu-blocklist",
    "--enable-webgl",
  ],
});

const context = await browser.newContext({
  viewport: VIEWPORT,
  deviceScaleFactor: 1,
  reducedMotion: "no-preference",
});

const page = await context.newPage();

const logs = [];
page.on("console", (msg) => logs.push({ type: msg.type(), text: msg.text() }));
page.on("pageerror", (err) => logs.push({ type: "pageerror", text: err.message }));

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });

// The canvas is mounted by a dynamic import, so it arrives after first paint.
await page.waitForSelector("canvas", { timeout: 60_000 });
await page.waitForTimeout(3000); // let the cross-fade finish and particles spread

const gpu = await page.evaluate(() => {
  const canvas = document.querySelector("canvas");
  const gl = canvas?.getContext("webgl2") ?? canvas?.getContext("webgl");
  if (!gl) return { ok: false, reason: "no GL context" };
  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  return {
    ok: true,
    version: gl.getParameter(gl.VERSION),
    renderer: debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
    drawingBufferWidth: gl.drawingBufferWidth,
    drawingBufferHeight: gl.drawingBufferHeight,
    contextLost: gl.isContextLost(),
  };
});

// SwiftShader renders every particle on the CPU, so a single frame can take
// tens of seconds here. Real GPUs are orders of magnitude faster; this timeout
// only exists for the headless check.
const SHOT_TIMEOUT = 180_000;

for (const stop of POINTER_STOPS) {
  await page.mouse.move(VIEWPORT.width * stop.x, VIEWPORT.height * stop.y, { steps: 24 });
  await page.waitForTimeout(1200); // let the damped camera settle at the new target
  await page.screenshot({ path: `${outDir}/hero-${stop.name}.png`, timeout: SHOT_TIMEOUT });
}

// Scroll with the wheel rather than fullPage: scroll-triggered reveals only fire
// on real intersection changes, and Lenis hijacks programmatic scrollTo anyway.
// A fullPage capture would show every section still at opacity 0.
await page.mouse.move(VIEWPORT.width / 2, VIEWPORT.height / 2, { steps: 10 });
for (let i = 1; i <= 3; i++) {
  await page.mouse.wheel(0, VIEWPORT.height * 0.9);
  await page.waitForTimeout(1600); // smooth scroll + reveal transition
  await page.screenshot({ path: `${outDir}/scroll-${i}.png`, timeout: SHOT_TIMEOUT });
}

const revealed = await page.evaluate(() =>
  Array.from(document.querySelectorAll("main section[id]")).map((el) => ({
    id: el.id,
    opacity: getComputedStyle(el.parentElement ?? el).opacity,
  })),
);

const report = {
  url,
  gpu,
  revealed,
  errors: logs.filter((l) => l.type === "error" || l.type === "pageerror"),
  warnings: logs.filter((l) => l.type === "warning"),
  shaderLogs: logs.filter((l) => /shader|program|glsl|three\./i.test(l.text)),
};

await writeFile(`${outDir}/report.json`, JSON.stringify(report, null, 2));

console.log(JSON.stringify(report, null, 2));

await browser.close();
