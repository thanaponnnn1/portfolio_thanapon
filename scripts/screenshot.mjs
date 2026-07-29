/**
 * Visual + interaction smoke check.
 *
 * A passing `next build` says nothing about whether the GLSL compiled — that
 * only happens in a real GL context. This drives headless Chromium at a running
 * server, shoots frames, exercises the interactive pieces and reports anything
 * the console logged.
 *
 * Runs two passes:
 *  1. Visual, with animation enabled — real Lenis scrolling and a live WebGL hero.
 *  2. Interaction, with prefers-reduced-motion. Lenis owns the scroll position
 *     in pass 1, so Playwright's scrollIntoViewIfNeeded fights it: the element
 *     moves between the stability check and the click, and the click misses.
 *     The app disables Lenis under reduced motion, which makes clicks land.
 *
 *   node scripts/screenshot.mjs [url] [outDir]
 */
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const url = process.argv[2] ?? "http://localhost:3000";
const outDir = process.argv[3] ?? "./.preview";

// Overridable so the same checks can run against a phone-sized viewport.
const VIEWPORT = {
  width: Number(process.env.VW ?? 1280),
  height: Number(process.env.VH ?? 800),
};
const TOUCH = process.env.TOUCH === "1";

const POINTER_STOPS = [
  { name: "center", x: 0.5, y: 0.5 },
  { name: "top-left", x: 0.12, y: 0.18 },
  { name: "bottom-right", x: 0.88, y: 0.82 },
];

// SwiftShader renders every particle on the CPU, so a single frame can take
// tens of seconds here. Real GPUs are orders of magnitude faster; this timeout
// only exists for the headless check.
const SHOT_TIMEOUT = 180_000;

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

const logs = [];
const collectLogs = (page) => {
  page.on("console", (msg) => logs.push({ type: msg.type(), text: msg.text() }));
  page.on("pageerror", (err) => logs.push({ type: "pageerror", text: err.message }));
};

/* ── Pass 1: visuals, animation on ────────────────────────────────────── */

const visualContext = await browser.newContext({
  viewport: VIEWPORT,
  deviceScaleFactor: 1,
  hasTouch: TOUCH,
  isMobile: TOUCH,
  reducedMotion: "no-preference",
});
const page = await visualContext.newPage();
collectLogs(page);

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
await page.waitForSelector("canvas", { timeout: 60_000 });
await page.waitForTimeout(3000); // cross-fade in and let particles spread

const gpu = await page.evaluate(() => {
  const canvas = document.querySelector("canvas");
  const gl = canvas?.getContext("webgl2") ?? canvas?.getContext("webgl");
  if (!gl) return { ok: false, reason: "no GL context" };
  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  return {
    ok: true,
    version: gl.getParameter(gl.VERSION),
    renderer: debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
    contextLost: gl.isContextLost(),
  };
});

for (const stop of POINTER_STOPS) {
  await page.mouse.move(VIEWPORT.width * stop.x, VIEWPORT.height * stop.y, { steps: 24 });
  await page.waitForTimeout(1200); // let the damped camera settle
  await page.screenshot({ path: `${outDir}/hero-${stop.name}.png`, timeout: SHOT_TIMEOUT });
}

// Wheel rather than fullPage: scroll-triggered reveals only fire on real
// intersection changes, and a fullPage capture would show every section at
// opacity 0.
await page.mouse.move(VIEWPORT.width / 2, VIEWPORT.height / 2, { steps: 10 });
const SCROLL_STEPS = Number(process.env.SCROLL_STEPS ?? 10);
for (let i = 1; i <= SCROLL_STEPS; i++) {
  await page.mouse.wheel(0, VIEWPORT.height * 0.85);
  // Lenis eases for ~1.1s; shooting earlier catches the page mid-glide and the
  // fixed header lands in the wrong place.
  await page.waitForTimeout(2200);
  await page.screenshot({
    path: `${outDir}/scroll-${String(i).padStart(2, "0")}.png`,
    timeout: SHOT_TIMEOUT,
  });
}

const revealed = await page.evaluate(() =>
  Array.from(document.querySelectorAll("main section[id]")).map((el) => ({
    id: el.id,
    opacity: getComputedStyle(el.parentElement ?? el).opacity,
  })),
);

await visualContext.close();

/* ── Pass 2: interactions, reduced motion ─────────────────────────────── */

const uiContext = await browser.newContext({
  viewport: VIEWPORT,
  deviceScaleFactor: 1,
  hasTouch: TOUCH,
  isMobile: TOUCH,
  reducedMotion: "reduce",
});
const ui = await uiContext.newPage();
collectLogs(ui);

const apiCalls = [];
ui.on("response", (response) => {
  if (response.url().includes("/api/")) {
    apiCalls.push({ status: response.status(), url: new URL(response.url()).pathname });
  }
});

await ui.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
await ui.waitForSelector("#projects", { timeout: 60_000 });
await ui.waitForTimeout(1500);

const dialog = ui.locator("[role=dialog]");
const interactions = {};

// Certificate viewer in the experience timeline.
const certButton = ui.locator("button", { hasText: "Research Assistant Certification" }).first();
if (await certButton.count()) {
  await certButton.scrollIntoViewIfNeeded();
  await certButton.click();
  // The dialog mounts its <Image> on open, so the optimizer round-trip starts
  // here; shooting too early captures an empty frame.
  await ui.waitForTimeout(2500);
  interactions.lightbox = (await dialog.count()) ? "opened" : "click-did-nothing";
  await ui.screenshot({ path: `${outDir}/lightbox.png`, timeout: SHOT_TIMEOUT });
  await ui.keyboard.press("Escape");
  await ui.waitForTimeout(500);
  if ((await dialog.count()) === 0) interactions.lightbox += "+closes-on-escape";
}

// Project filter tabs: the count in the tab label must match the cards shown.
const cards = ui.locator("#projects article");
const devopsTab = ui.locator("[role=tab]", { hasText: "DevOps" }).first();
if (await devopsTab.count()) {
  await devopsTab.scrollIntoViewIfNeeded();
  const all = await cards.count();
  await devopsTab.click();
  await ui.waitForTimeout(900);
  const devops = await cards.count();
  const shown = await ui.evaluate(() =>
    Array.from(document.querySelectorAll("#projects article h3")).map((h) => h.textContent.trim()),
  );
  await ui.screenshot({ path: `${outDir}/projects-filtered.png`, timeout: SHOT_TIMEOUT });

  await ui.locator("[role=tab]", { hasText: "All" }).first().click();
  await ui.waitForTimeout(900);
  interactions.filter = { all, devops, shown, backToAll: await cards.count() };
}

// Case-study modal.
const caseStudy = ui.locator("button", { hasText: "Case study" }).first();
if (await caseStudy.count()) {
  await caseStudy.scrollIntoViewIfNeeded();
  await caseStudy.click();
  await ui.waitForTimeout(2500);
  interactions.caseStudy = (await dialog.count()) ? "opened" : "click-did-nothing";
  await ui.screenshot({ path: `${outDir}/case-study.png`, timeout: SHOT_TIMEOUT });
  await ui.keyboard.press("Escape");
  await ui.waitForTimeout(500);
  if ((await dialog.count()) === 0) interactions.caseStudy += "+closes-on-escape";
}

// Contact form. With no mail credentials the API answers 503 and the UI must
// offer the mailto fallback rather than claiming the message was sent.
const nameField = ui.locator("#contact-name");
if (await nameField.count()) {
  await nameField.scrollIntoViewIfNeeded();
  await nameField.fill("Playwright Smoke");
  await ui.locator("#contact-email").fill("smoke@example.com");
  await ui.locator("#contact-message").fill("Checking that the contact pipeline responds.");
  await ui.locator("button[type=submit]").click();
  await ui.waitForTimeout(2500);

  const bodyText = await ui.evaluate(() => document.body.innerText);
  interactions.contact = bodyText.includes("Open in my email app")
    ? "fallback-shown"
    : bodyText.includes("get back to you soon")
      ? "sent"
      : "no-feedback";
  await ui.screenshot({ path: `${outDir}/contact.png`, timeout: SHOT_TIMEOUT });
}

interactions.apiCalls = apiCalls;

const report = {
  url,
  gpu,
  revealed,
  interactions,
  // A 503 from /api/contact is expected without mail credentials, so it is not
  // counted as a failure here.
  errors: logs.filter(
    (l) => (l.type === "error" || l.type === "pageerror") && !l.text.includes("503"),
  ),
  warnings: logs.filter((l) => l.type === "warning"),
};

await writeFile(`${outDir}/report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

await browser.close();
