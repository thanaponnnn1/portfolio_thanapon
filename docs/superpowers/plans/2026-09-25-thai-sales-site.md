# Thai Sales Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the English job-hunting portfolio into a Thai sales site whose one job is to get a clinic or shop owner to tap **ทัก LINE ขอราคา** within two minutes. The old portfolio moves to a hidden, noindex `/cv` page.

**Architecture:** One Next.js 16 App Router app with a single root layout (`<html lang="th">`). The sales pages live in a `(sales)` route group, which adds the header, footer, floating LINE button, analytics and LocalBusiness JSON-LD. `/cv` sits outside the group. Its layout scopes the old Dark Cyber theme with a `.theme-cyber` class and `lang="en"` on a wrapper, and loads its own Latin fonts. The sales pages use a new light theme and Noto Sans Thai. They are server components with almost no client JS and no WebGL. All copy, prices and case studies live in typed data files under `src/data/`, and unit tests pin them to the spec.

**Tech Stack:** Next.js 16.2 (App Router), React 19, Tailwind CSS 4, `next/font` (Noto Sans Thai), `next/og`, Vitest (new), `@playwright/test` (new), the LINE Messaging API push endpoint, Resend (already used), Umami Cloud.

**Spec:** `docs/sales-website-plan.md` (main spec). Supporting: `docs/copywriting-playbook.md` (copy rules), `docs/48-laws-for-clients.md` (tone rules). Read all three before starting.

## Global Constraints

- The only goal of every sales page is a tap on the LINE button. Cut anything that does not help that (spec §1).
- Sales pages are in Thai. `/cv` stays in English, is `noindex`, and is never linked from the sales pages: not in the menu, the footer or anywhere else (spec §3, §13).
- The words `Backend Developer`, `GPA` and `kkumail` must not appear anywhere on a sales page (spec §10).
- Positioning sentence, used verbatim: `ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า ให้คนไข้จองเองได้ ระบบเตือนนัดเอง และเจ้าของเห็นตัวเลขทั้งร้านในหน้าเดียว` (spec §2).
- Prices come from the spec §6 table only. The "starting" prices on the home page are the Starter column of that table. This was decided by the user on 2026-09-25 and overrides the spec §4.4 figures.
- Case order on the home page: dental clinic website first, then clinic booking system, used-car dealer, online store. Decided by the user on 2026-09-25, following spec §6 and §15: never lead with the clinic system.
- Sales pages use a light theme (decided by the user on 2026-09-25). `/cv` keeps the Dark Cyber theme.
- Every number shown must have a real source. If there is no source, leave the number out (playbook §17). Never present seed or demo data as a result.
- The clinic booking system (`cinic_system`) has **no real client**. Its case must say it is a ready-to-install demo system (playbook §6.2).
- No medical outcome claims, and no competitor named in comparisons (playbook §17).
- Lighthouse on mobile must score Performance ≥ 85, Accessibility 100 and SEO 100 on every main sales page (spec §7).
- Analytics tracks exactly two events: `line-click` and `contact-submit` (spec §7).
- Follow existing code style: TypeScript strict, `@/` imports, English code comments that explain *why*, 2-space indent, double quotes.
- Commit after every task. Work on branch `feat/thai-sales-site`, which already exists.

## Deliberate deviations from the spec (the user has not been asked about these; confirm at the Task 0 review)

1. **No WebGL on the sales pages.** Spec §4.1 says the 3D scene *may* stay. The shaders use additive blending tuned for a dark background, so they wash out on the light theme. They also cost Lighthouse points. The home hero shows real screenshots instead, which the playbook ranks as stronger proof (§6.5). The 3D scene stays on `/cv`.
2. **Lenis smooth scrolling runs only on `/cv`.** Sales pages use native scrolling, for less JS and better accessibility.
3. **The "most chosen" badge becomes "แนะนำ" (recommended).** Playbook §12 suggests a "คนเลือกมากที่สุด" badge, but there is no data to support that claim yet (§17).
4. **Hero proof line.** Spec §4.1 says "ส่งมอบแล้ว 5 ระบบ ใช้งานจริง...". The repos do not support this: `cinic_system` is a demo, and V-autocar and ecom_work have no production deploy on record. The line comes from `business.heroProof`, which the user must confirm (Input I-7).

---

## Inputs to collect from the user (Task 0)

These are facts only the user has. **Never guess them.** Task 2's unit test fails while any of them is empty.

| ID | What | Goes into |
|---|---|---|
| I-1 | Thai full name exactly as it should appear (e.g. ธนพล ...) and the brand name to show in titles | `business.nameTh`, `business.brand` |
| I-2 | Production domain, e.g. `https://example.co.th` | `NEXT_PUBLIC_SITE_URL` (Vercel env) |
| I-3 | Email on that domain | `business.email` |
| I-4 | LINE OA basic ID (starts with `@`) and its add-friend URL (`https://lin.ee/...` or `https://line.me/R/ti/p/@id`) | `business.lineId`, `business.lineUrl` |
| I-5 | LINE Messaging API channel access token (long-lived), and the owner's own user ID. The user ID is shown under LINE Developers console → the channel → Basic settings → "Your user ID". | Vercel env `LINE_CHANNEL_ACCESS_TOKEN`, `LINE_OWNER_USER_ID` (never commit) |
| I-6 | Umami Cloud website ID (create a free site at cloud.umami.is) | Vercel env `NEXT_PUBLIC_UMAMI_WEBSITE_ID` |
| I-7 | Hero proof line. Suggested honest default: `เคยทำให้คลินิกทันตกรรม เต็นท์รถมือสอง และร้านอาหารออนไลน์ ดูผลงานได้ทุกชิ้น`. Use a number only if the user confirms how many systems were delivered and are in real use. | `business.heroProof` |
| I-8 | Which clinic name to show: "Beyond B" or "Colon B" (the Colon_b repo uses both), and whether beyondbdentalclinic.com is live | case `dental-clinic-website` |
| I-9 | For V-autocar and ecom_work (ลิ้นเทพ): were they paid client work, and are they live? This decides whether the case says `client` or `demo`. | cases `used-car-dealer`, `online-store` |
| I-10 | What each tier (Starter / Standard / Pro) includes for each service, and what each maintenance plan (Basic / Standard / Pro) includes. Spec §6 refers to an agreed package table that is not in the repo. | `tierIncludes`, `maintenancePlans[].includes` in `src/data/pricing.ts` (optional: the page falls back to a LINE CTA) |
| I-11 | Reply hours and time. The suggested default comes from 48-laws rule 16: `9:00-18:00`, reply within `2 ชั่วโมง`. | `business.hours`, `business.replyWithin` |
| I-12 | Real profile photo file (plain background) | `public/images/profile-sales.jpg` |
| I-13 | Optional: a one-sentence testimonial from the Beyond B dentist, in the "hesitation first" shape from playbook §6.4 | `business.testimonial` |
| I-14 | Optional: an unlisted YouTube URL for the 90-second cinic_system demo video (spec §8) | case `clinic-booking-system` `video` |

### Task 0: Collect inputs and confirm deviations

**Files:** none (conversation only).

- [ ] **Step 1:** Ask the user for I-1 to I-14 in one message. Show the four deviations above and ask for a yes or no on each.
- [ ] **Step 2:** Record the answers in `docs/superpowers/plans/2026-09-25-inputs.md`, one line per ID. Put secrets (I-5) in Vercel only and write "set in Vercel" in the file. Commit the file.

```bash
git add docs/superpowers/plans/2026-09-25-inputs.md
git commit -m "docs: record inputs for the Thai sales site"
```

---

## File structure after the plan

```
src/app/
  layout.tsx                    root: <html lang="th">, Noto Sans Thai, light body (MODIFIED)
  globals.css                   light @theme tokens + .theme-cyber scope (MODIFIED)
  not-found.tsx                 Thai 404 (NEW)
  robots.ts  sitemap.ts         (MODIFIED)
  icon.tsx                      (unchanged)
  api/contact/route.ts          lead → LINE push + email (MODIFIED)
  (sales)/layout.tsx            header, footer, floating LINE, analytics, JSON-LD (NEW)
  (sales)/page.tsx              home (NEW, replaces src/app/page.tsx)
  (sales)/opengraph-image.tsx   Thai OG card (NEW, replaces src/app/opengraph-image.tsx)
  (sales)/services/page.tsx     (NEW)
  (sales)/work/page.tsx         (NEW)
  (sales)/work/[slug]/page.tsx  (NEW)
  (sales)/work/[slug]/opengraph-image.tsx (NEW)
  (sales)/pricing/page.tsx      (NEW)
  (sales)/contact/page.tsx      (NEW)
  cv/layout.tsx                 noindex, lang=en, theme-cyber, Latin fonts, Lenis (NEW)
  cv/page.tsx                   old home composition (NEW, from src/app/page.tsx)
  cv/opengraph-image.tsx        old OG card (MOVED)
src/components/
  cv/                           old sections + Nav (MOVED from components/sections, components/layout)
  site/                         SiteHeader, SiteFooter, LineButton, FloatingLine, Analytics, JsonLd, Container (NEW)
  home/                         Hero, Problems, FeaturedWork, StartingPrices, Process, WhyMe, Trust, FreeCheck (NEW)
  work/                         CaseCard, CaseGallery, MetricList (NEW)
  pricing/                      PriceTable, FaqList (NEW)
  contact/                      LeadForm (NEW)
  three/, ui/                   unchanged (used by /cv)
src/data/
  business.ts services.ts pricing.ts cases.ts faq.ts (NEW)
  profile.ts projects.ts experience.ts certificates.ts skills.ts (unchanged, /cv only)
src/lib/
  site.ts (MODIFIED: trailing-slash normalisation)
  line-links.ts lead.ts og.tsx notify/line.ts notify/email.ts (NEW)
src/types/umami.d.ts (NEW)
scripts/capture-work.mjs scripts/optimize-images.mjs (NEW)
e2e/cv.spec.ts e2e/sales.spec.ts e2e/launch.spec.ts (NEW)
vitest.config.ts playwright.config.ts (NEW)
docs/lighthouse.md (NEW)
```

---

### Task 1: Move the portfolio to a hidden `/cv` and add test tooling

**Files:**
- Create: `vitest.config.ts`, `playwright.config.ts`, `e2e/cv.spec.ts`, `src/app/cv/layout.tsx`, `src/app/cv/page.tsx`
- Move: `src/components/sections/*` → `src/components/cv/*`, `src/components/layout/Nav.tsx` → `src/components/cv/Nav.tsx`, `src/app/opengraph-image.tsx` → `src/app/cv/opengraph-image.tsx`
- Modify: `package.json`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `next.config.ts`, `src/lib/site.ts`, `.gitignore`

**Interfaces:**
- Produces: CSS class `.theme-cyber` (restores the dark tokens and Latin fonts); `npm test` (Vitest) and `npm run e2e` (Playwright); `siteUrl` with no trailing slash.

- [ ] **Step 1: Install the test tooling**

```bash
npm i -D vitest@^3 @playwright/test@^1.62.0
npx playwright install chromium
```

Add these scripts to `package.json`:

```json
"test": "vitest run",
"e2e": "playwright test"
```

Add `/test-results/` and `/playwright-report/` to `.gitignore`.

Create `vitest.config.ts`:

```ts
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
```

Create `playwright.config.ts`:

```ts
import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  use: { baseURL: `http://localhost:${PORT}` },
  // Tests run against a production build: dev mode differs in exactly the
  // things under test (headers, metadata, bundle size).
  webServer: {
    command: `npm run build && npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    timeout: 300_000,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: "android", use: { ...devices["Pixel 7"] } },
    // WebKit is not installed; Chromium with an iPhone viewport still catches
    // the narrow-screen overflow bugs we care about.
    { name: "iphone", use: { ...devices["iPhone SE"], browserName: "chromium" } },
  ],
});
```

- [ ] **Step 2: Write the failing e2e test for `/cv`**

Create `e2e/cv.spec.ts`:

```ts
import { expect, test } from "@playwright/test";

test("/cv renders the English portfolio and is hidden from search", async ({ page, request }) => {
  const response = await request.get("/cv");
  expect(response.status()).toBe(200);
  expect(response.headers()["x-robots-tag"]).toContain("noindex");

  await page.goto("/cv");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('[lang="en"].theme-cyber')).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("THANAPON");
});

test("sitemap never lists /cv", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).not.toContain("/cv");
});
```

- [ ] **Step 3: Run it and check that it fails**

Run: `npm run e2e -- e2e/cv.spec.ts`
Expected: FAIL. `/cv` returns 404.

- [ ] **Step 4: Move the components**

```bash
git mv src/components/sections src/components/cv
git mv src/components/layout/Nav.tsx src/components/cv/Nav.tsx
mkdir -p src/app/cv
git mv src/app/opengraph-image.tsx src/app/cv/opengraph-image.tsx
```

Fix the imports: replace `@/components/sections/` with `@/components/cv/` and `@/components/layout/Nav` with `@/components/cv/Nav` across `src/`. Check with `grep -rn "components/sections\|components/layout" src` (it should print nothing).

- [ ] **Step 5: Scope the dark theme**

In `src/app/globals.css`, cut the colour and font token lines out of `@theme` and paste them into a new class block below `@theme`. Keep `--ease-out-expo` in `@theme`. Task 2 puts the light tokens back into `@theme`. For now, copy the same dark values back into `@theme` too, so the root page still builds.

```css
/* The /cv page keeps the original Dark Cyber look. Tailwind utilities read
   these as CSS variables, so re-declaring them on a wrapper re-themes every
   component inside it without touching the components. */
.theme-cyber {
  --color-background: #05060a;
  --color-surface: #080b12;
  --color-panel: #0c1017;
  --color-panel-2: #121821;
  --color-line: #1b2430;
  --color-accent: #22d3ee;
  --color-accent-2: #a78bfa;
  --color-accent-3: #34d399;
  --color-accent-4: #f5a524;
  --color-ink: #e6edf3;
  --color-ink-dim: #8b98a9;
  --color-ink-faint: #55606e;
  --font-display: var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), ui-monospace, "SFMono-Regular", monospace;
  line-height: 1.5;
  color-scheme: dark;
}
```

- [ ] **Step 6: Create the `/cv` layout and page**

Create `src/app/cv/layout.tsx`:

```tsx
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
        "theme-cyber min-h-svh bg-background font-sans text-ink antialiased",
        spaceGrotesk.variable,
        inter.variable,
        jetbrainsMono.variable,
      )}
    >
      <SmoothScroll>{children}</SmoothScroll>
    </div>
  );
}
```

Create `src/app/cv/page.tsx` with the exact body of the current `src/app/page.tsx`: the Nav, the seven sections and the footer, with the imports updated to `@/components/cv/...`. Rename the component to `CvPage`.

Replace `src/app/page.tsx` with a temporary Thai stub. Task 5 replaces it:

```tsx
export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24">
      <h1 className="text-3xl font-bold">ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า</h1>
    </main>
  );
}
```

In `src/app/layout.tsx`:
- remove the three Latin fonts, `personJsonLd` and its `<script>`, and the `SmoothScroll` wrapper;
- set `<html lang="th">`;
- keep `metadata` and `viewport` as they are for now (Task 2 rewrites them).

- [ ] **Step 7: Add the noindex header and normalise `siteUrl`**

In `next.config.ts`, add this to `nextConfig`:

```ts
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/cv", headers: noindex },
      { source: "/cv/:path*", headers: noindex },
    ];
  },
```

In `src/lib/site.ts`, wrap the existing expression so that `.env.example`'s trailing slash does not produce `//work` URLs:

```ts
const raw =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteUrl = raw.replace(/\/+$/, "");
```

- [ ] **Step 8: Run the checks**

Run: `npm run lint && npm run typecheck && npm run e2e -- e2e/cv.spec.ts`
Expected: all PASS. Also open `http://localhost:3100/cv` by hand and check that the hero, the 3D scene and the smooth scroll look as they did before.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "Move the English portfolio to a noindex /cv page and add test tooling"
```

---

### Task 2: Light theme, Thai font, business config and the sales shell

**Files:**
- Create: `src/data/business.ts`, `src/data/business.test.ts`, `src/lib/line-links.ts`, `src/lib/line-links.test.ts`, `src/components/site/{Container,LineButton,SiteHeader,SiteFooter,FloatingLine,Analytics,JsonLd}.tsx`, `src/types/umami.d.ts`, `src/app/(sales)/layout.tsx`, `src/app/not-found.tsx`, `e2e/sales.spec.ts`
- Move: `src/app/page.tsx` → `src/app/(sales)/page.tsx`
- Modify: `src/app/globals.css`, `src/app/layout.tsx`
- Avatar: reuse existing `public/images/profile.jpg` (I-12 not supplied yet)

**Interfaces:**
- Produces:
  - `business` (the object below)
  - `lineMessageUrl(text: string): string`
  - `<LineButton location: string; size?: "md" | "lg"; href?: string; className?: string; children?: ReactNode>`: renders `<a data-umami-event="line-click" data-umami-event-location={location}>`
  - `<Container className?>`
  - `<JsonLd data: object>`
  - colour tokens `cta`, `cta-ink`, plus all the existing token names in their light versions

- [ ] **Step 1: Write the failing unit tests**

Create `src/data/business.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { business } from "./business";

describe("business config", () => {
  it("has every user-supplied field filled in", () => {
    for (const [key, value] of Object.entries(business)) {
      if (key === "testimonial") continue; // optional (I-13)
      expect(String(value).trim(), key).not.toBe("");
    }
  });

  it("never carries job-hunting details onto the sales site", () => {
    const text = JSON.stringify(business);
    for (const banned of ["kkumail", "Backend Developer", "GPA"]) expect(text).not.toContain(banned);
  });

  it("links LINE to a real LINE account", () => {
    // An OA id starts with "@"; a personal id (used until the OA exists) must not.
    expect(business.lineId.startsWith("@")).toBe(business.lineIsOfficial);
    expect(business.lineUrl).toMatch(/^https:\/\/(lin\.ee|line\.me)\//);
    expect(business.phoneHref).toBe("tel:+66630326643");
  });
});
```

Create `src/lib/line-links.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { business } from "@/data/business";
import { lineMessageUrl } from "./line-links";

describe("lineMessageUrl", () => {
  it("pre-fills the text for an OA, and falls back to the add-friend link for a personal account", () => {
    const url = lineMessageUrl("ขอลองเดโม");
    const expected = business.lineIsOfficial
      ? `https://line.me/R/oaMessage/${encodeURIComponent(business.lineId)}/?${encodeURIComponent("ขอลองเดโม")}`
      : business.lineUrl;
    expect(url).toBe(expected);
  });
});
```

- [ ] **Step 2: Run them and check that they fail**

Run: `npm test`
Expected: FAIL. Modules `./business` and `./line-links` are not found.

- [ ] **Step 3: Implement the config and the helper**

Create `src/data/business.ts`. The values come from `docs/superpowers/plans/2026-09-25-inputs.md`:

```ts
/**
 * Everything a visitor needs to trust and reach the business. Single source
 * for the header, footer, contact page, JSON-LD and OG cards, so the name,
 * phone and LINE ID are spelled identically everywhere (spec §15 citations).
 */
export const business = {
  brand: "Thnp.Make.Web",
  // Thai spelling not supplied yet; swap in when the owner provides it.
  nameTh: "Thanapon Jianjoho",
  nameEn: "Thanapon Jianjoho",
  province: "นครราชสีมา",
  city: "โคราช",
  phoneDisplay: "063-032-6643",
  phoneHref: "tel:+66630326643",
  email: "wwe12xx@gmail.com",
  // Personal account until the LINE OA is opened. When it is: set the "@id",
  // its lin.ee URL, and flip lineIsOfficial so links pre-fill messages.
  lineId: "thanapon5678",
  lineUrl: "https://line.me/ti/p/~thanapon5678",
  lineIsOfficial: false,
  hours: "9:00-18:00",
  replyWithin: "2 ชั่วโมง",
  heroProof: "เคยทำให้คลินิกทันตกรรม เต็นท์รถมือสอง และร้านอาหารออนไลน์ ดูผลงานได้ทุกชิ้น",
  avatar: "/images/profile.jpg",
  testimonial: "", // I-13, optional; the Trust block hides itself when empty
} as const;
```

(`lineIsOfficial` is a boolean, so the "every field filled" test's `String(value)` check passes for it.)

Create `src/lib/line-links.ts`:

```ts
import { business } from "@/data/business";

/**
 * Opens the chat with a pre-filled message, so the visitor only has to press
 * send. Only an Official Account supports pre-filled text (oaMessage); a
 * personal account gets the plain add-friend link.
 */
export function lineMessageUrl(text: string): string {
  if (!business.lineIsOfficial) return business.lineUrl;
  return `https://line.me/R/oaMessage/${encodeURIComponent(business.lineId)}/?${encodeURIComponent(text)}`;
}
```

- [ ] **Step 4: Run the unit tests**

Run: `npm test`
Expected: PASS.

- [ ] **Step 5: Light tokens and the Thai font**

In `src/app/globals.css`, replace the colour and font tokens in `@theme` (the dark copies left there in Task 1) with the light theme below. Leave `.theme-cyber` untouched.

```css
  /* Light sales theme. Contrast checked against --color-background:
     ink 16:1, ink-dim 8:1, ink-faint 4.8:1, accent 7.2:1. The CTA uses
     dark ink on LINE green: white on #06c755 is only 2.3:1 and fails AA. */
  --color-background: #fbfaf7;
  --color-surface: #ffffff;
  --color-panel: #f3f1ec;
  --color-panel-2: #ebe8e1;
  --color-line: #e2ded5;

  --color-accent: #0f5f73;
  --color-accent-2: #b45309;
  --color-accent-3: #15803d;
  --color-accent-4: #b45309;

  --color-cta: #06c755;
  --color-cta-ink: #032b12;

  --color-ink: #16181d;
  --color-ink-dim: #4a505c;
  --color-ink-faint: #6b7280;

  --font-display: var(--font-noto-thai), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-noto-thai), ui-sans-serif, system-ui, sans-serif;
  --font-mono: ui-monospace, "SFMono-Regular", monospace;
```

In `@layer base`, add `line-height: 1.75;` to `body`. Thai stacked vowels and tone marks clip at Tailwind's default 1.5. `.theme-cyber` resets it to 1.5 for `/cv`.

Rewrite `src/app/layout.tsx`:

```tsx
import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import { business } from "@/data/business";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Variable font: every weight in one file, which matters for mobile LCP.
const notoThai = Noto_Sans_Thai({ subsets: ["thai", "latin"], variable: "--font-noto-thai", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `รับทำเว็บคลินิกและระบบนัดหมาย LINE โคราช | ${business.brand}`,
    template: `%s | ${business.brand}`,
  },
  description:
    "ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้าในโคราช คนไข้จองเองได้ ระบบเตือนนัดผ่าน LINE เจ้าของเห็นตัวเลขทั้งร้านในหน้าเดียว",
  openGraph: { type: "website", locale: "th_TH", siteName: business.brand },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#fbfaf7", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={notoThai.variable}>
      <body className="bg-background font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 6: Shell components**

Create `src/types/umami.d.ts`:

```ts
export {};

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string | number>) => void };
  }
}
```

Create `src/components/site/Container.tsx`:

```tsx
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-5xl px-4 sm:px-6", className)}>{children}</div>;
}
```

Create `src/components/site/LineButton.tsx`:

```tsx
import { business } from "@/data/business";
import { cn } from "@/lib/utils";

/**
 * The page's one primary action (playbook §9). Every LINE link on the site
 * goes through here so the `line-click` event is never forgotten; `location`
 * tells us which placement earned the tap.
 */
export function LineButton({
  location,
  size = "md",
  href = business.lineUrl,
  className,
  children = "ทัก LINE ขอราคา",
}: {
  location: string;
  size?: "md" | "lg";
  href?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-umami-event="line-click"
      data-umami-event-location={location}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-cta font-bold text-cta-ink shadow-sm transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        size === "lg" ? "min-h-14 px-7 text-lg" : "min-h-11 px-5 text-base",
        className,
      )}
    >
      {children}
    </a>
  );
}
```

Create `src/components/site/SiteHeader.tsx`. It is a client component, used only for the mobile menu toggle:

```tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { business } from "@/data/business";
import { Container } from "./Container";
import { LineButton } from "./LineButton";

export const navLinks = [
  { href: "/services", label: "บริการ" },
  { href: "/work", label: "ผลงาน" },
  { href: "/pricing", label: "ราคา" },
  { href: "/contact", label: "ติดต่อ" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-lg font-bold" onClick={() => setOpen(false)}>
          {business.brand}
        </Link>
        <nav aria-label="เมนูหลัก" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-ink-dim hover:text-accent">
              {link.label}
            </Link>
          ))}
          <LineButton location="header" />
        </nav>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-md border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </Container>
      {open ? (
        <nav id="mobile-nav" aria-label="เมนูหลัก" className="border-t border-line bg-surface md:hidden">
          <Container className="flex flex-col py-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="py-3 text-lg" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
```

Create `src/components/site/SiteFooter.tsx`. The anchor texts are "service + province" on purpose, for SEO (spec §14 internal links). There is **no `/cv` link**.

```tsx
import Link from "next/link";
import { business } from "@/data/business";
import { Container } from "./Container";

const seoLinks = [
  { href: "/services#clinic-website", label: "รับทำเว็บคลินิก โคราช" },
  { href: "/services#booking-system", label: "ระบบนัดหมายคลินิกผ่าน LINE" },
  { href: "/services#back-office", label: "รับทำระบบหลังบ้าน" },
  { href: "/pricing", label: "ราคารับทำเว็บไซต์" },
  { href: "/work/dental-clinic-website", label: "ผลงานเว็บคลินิกทันตกรรม โคราช" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-panel py-12 pb-28">
      <Container className="grid gap-8 sm:grid-cols-2">
        <div>
          <p className="font-bold">{business.nameTh}</p>
          <p className="text-ink-dim">รับทำเว็บและระบบ · {business.province}</p>
          <p className="mt-3">
            โทร <a href={business.phoneHref} className="text-accent underline">{business.phoneDisplay}</a>
          </p>
          <p>LINE {business.lineId}</p>
          <p>
            อีเมล <a href={`mailto:${business.email}`} className="text-accent underline">{business.email}</a>
          </p>
        </div>
        <ul className="space-y-2">
          {seoLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-ink-dim hover:text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <Container className="mt-8 text-sm text-ink-faint">© {new Date().getFullYear()} {business.brand}</Container>
    </footer>
  );
}
```

Create `src/components/site/FloatingLine.tsx`:

```tsx
import { LineButton } from "./LineButton";

/** Bottom-right on every sales page (spec §7). Clears the iOS home indicator. */
export function FloatingLine() {
  return (
    <div className="fixed right-4 z-30 bottom-[max(1rem,env(safe-area-inset-bottom))]">
      <LineButton location="float" className="shadow-lg">
        ทัก LINE
      </LineButton>
    </div>
  );
}
```

Create `src/components/site/Analytics.tsx`:

```tsx
import Script from "next/script";

/** Umami: no cookies, so no consent banner, and ~2 KB, so no Lighthouse hit. */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (!id) return null;
  return <Script src="https://cloud.umami.is/script.js" data-website-id={id} strategy="afterInteractive" />;
}
```

Create `src/components/site/JsonLd.tsx`:

```tsx
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Serialized from local literals — no user input reaches this string.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

- [ ] **Step 7: The sales layout, the moved home stub and the Thai 404**

```bash
mkdir -p "src/app/(sales)"
git mv src/app/page.tsx "src/app/(sales)/page.tsx"
```

Create `src/app/(sales)/layout.tsx`. Task 9 adds the JSON-LD `priceRange`, once pricing exists.

```tsx
import { Analytics } from "@/components/site/Analytics";
import { FloatingLine } from "@/components/site/FloatingLine";
import { JsonLd } from "@/components/site/JsonLd";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { business } from "@/data/business";
import { siteUrl } from "@/lib/site";

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: business.brand,
  url: siteUrl,
  image: `${siteUrl}${business.avatar}`,
  telephone: "+66630326643",
  email: business.email,
  areaServed: { "@type": "AdministrativeArea", name: business.province },
  address: { "@type": "PostalAddress", addressLocality: business.province, addressCountry: "TH" },
  founder: { "@type": "Person", name: business.nameTh },
  sameAs: [business.lineUrl],
};

export default function SalesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={businessJsonLd} />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <FloatingLine />
      <Analytics />
    </>
  );
}
```

Create `src/app/not-found.tsx`:

```tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-32 text-center">
      <h1 className="text-3xl font-bold">ไม่พบหน้านี้</h1>
      <p className="mt-4 text-ink-dim">ลิงก์อาจเปลี่ยนไปแล้ว</p>
      <Link href="/" className="mt-8 inline-block text-accent underline">กลับหน้าแรก</Link>
    </main>
  );
}
```

- [ ] **Step 8: E2E test for the shell**

Create `e2e/sales.spec.ts`:

```ts
import { expect, test } from "@playwright/test";

test("home has the sales shell and no link to /cv", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
  const line = page.locator('a[data-umami-event="line-click"]');
  await expect(line.first()).toBeVisible();
  expect(await line.count()).toBeGreaterThanOrEqual(2); // header or float
  await expect(page.locator('a[href^="tel:"]').first()).toBeAttached();
  await expect(page.locator('a[href^="/cv"]')).toHaveCount(0);
  await expect(page.locator('script[type="application/ld+json"]')).toContainText("ProfessionalService");
});
```

- [ ] **Step 9: Run the checks**

Run: `npm test && npm run lint && npm run typecheck && npm run e2e`
Expected: all PASS, including `e2e/cv.spec.ts`. That test proves the dark theme still applies on `/cv`.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "Add the light Thai sales shell with LINE button, footer and analytics"
```

---

### Task 3: Sales content data (pricing, services, cases, FAQ), with a user review gate

**Files:**
- Create: `src/data/pricing.ts`, `src/data/pricing.test.ts`, `src/data/services.ts`, `src/data/cases.ts`, `src/data/cases.test.ts`, `src/data/faq.ts`, `src/data/content.test.ts`

**Interfaces:**
- Consumes: `lineMessageUrl` from Task 2.
- Produces:
  - `type ServiceId = "website" | "online-store" | "business-system" | "clinic-booking" | "line-bot" | "mobile-app"`
  - `type Tier = "starter" | "standard" | "pro"`; `tiers: readonly Tier[]`; `tierLabels: Record<Tier, string>`; `recommendedTier: Tier`
  - `priceRows: PriceRow[]` with `PriceRow = { id: ServiceId; label: string; prices: Record<Tier, number> }`; `getPriceRow(id: ServiceId): PriceRow`
  - `tierIncludes: Partial<Record<ServiceId, Record<Tier, string[]>>>`
  - `maintenancePlans: { name: string; monthly: number; includes: string[] }[]`
  - `clinicSubscription: { setup: number; monthly: number }`; `clinicBundle: { from: number; to: number }`
  - `pricingTerms: string[]`
  - `homeStartingPrices: { serviceId: ServiceId; label: string; from: number }[]`
  - `formatBaht(n: number): string`; `priceRangeLabel(): string`
  - `services: Service[]`
  - `caseStudies: CaseStudy[]`, `publishedCases`, `featuredCases`, `getCase(slug: string): CaseStudy | undefined`
  - `faqs: { q: string; a: string }[]`

- [ ] **Step 1: Write the failing pricing tests**

Create `src/data/pricing.test.ts`. The numbers are copied verbatim from spec §6:

```ts
import { describe, expect, it } from "vitest";
import {
  clinicSubscription, formatBaht, getPriceRow, homeStartingPrices, maintenancePlans, priceRangeLabel, priceRows, pricingTerms,
} from "./pricing";

describe("pricing matches docs/sales-website-plan.md §6", () => {
  it("has the six service rows with the agreed prices", () => {
    expect(priceRows.map((row) => [row.id, row.prices.starter, row.prices.standard, row.prices.pro])).toEqual([
      ["website", 30000, 70000, 150000],
      ["online-store", 80000, 150000, 250000],
      ["business-system", 60000, 150000, 280000],
      ["clinic-booking", 120000, 200000, 400000],
      ["line-bot", 35000, 60000, 80000],
      ["mobile-app", 250000, 400000, 600000],
    ]);
  });

  it("has the maintenance plans and the clinic subscription option", () => {
    expect(maintenancePlans.map((plan) => [plan.name, plan.monthly])).toEqual([
      ["Basic", 1500], ["Standard", 3500], ["Pro", 8900],
    ]);
    expect(clinicSubscription).toEqual({ setup: 20000, monthly: 3500 });
  });

  it("lists the five terms", () => {
    expect(pricingTerms).toHaveLength(5);
    expect(pricingTerms.join(" ")).toContain("มัดจำ 40%");
    expect(pricingTerms.join(" ")).toContain("ไม่เกิน 2 โปรเจกต์");
  });

  it("derives the home page starting prices from the Starter column (user decision 2026-09-25)", () => {
    for (const item of homeStartingPrices) expect(item.from).toBe(getPriceRow(item.serviceId).prices.starter);
    expect(homeStartingPrices.map((item) => item.from)).toEqual([30000, 60000, 120000, 250000]);
  });

  it("never quotes below the 30,000 floor (spec §13)", () => {
    for (const row of priceRows) expect(row.prices.starter).toBeGreaterThanOrEqual(30000);
  });

  it("formats baht the way Thai owners read it", () => {
    expect(formatBaht(150000)).toBe("150,000");
    expect(priceRangeLabel()).toBe("฿30,000-฿600,000");
  });
});
```

- [ ] **Step 2: Run them and check that they fail**

Run: `npm test -- src/data/pricing.test.ts`
Expected: FAIL. The module is not found.

- [ ] **Step 3: Implement `src/data/pricing.ts`**

```ts
export type ServiceId = "website" | "online-store" | "business-system" | "clinic-booking" | "line-bot" | "mobile-app";
export type Tier = "starter" | "standard" | "pro";
export type PriceRow = { id: ServiceId; label: string; prices: Record<Tier, number> };

export const tiers = ["starter", "standard", "pro"] as const satisfies readonly Tier[];
export const tierLabels: Record<Tier, string> = { starter: "Starter", standard: "Standard", pro: "Pro" };
/** The tier we want chosen; Pro exists to make it look reasonable (playbook §12, 48-laws rule 31). */
export const recommendedTier: Tier = "standard";

// Row order puts the website first: never open the sale with the clinic
// system, where a 9,900/yr off-the-shelf product wins on price (spec §6).
export const priceRows: PriceRow[] = [
  { id: "website", label: "เว็บไซต์", prices: { starter: 30000, standard: 70000, pro: 150000 } },
  { id: "online-store", label: "ร้านค้าออนไลน์", prices: { starter: 80000, standard: 150000, pro: 250000 } },
  { id: "business-system", label: "ระบบจัดการธุรกิจ", prices: { starter: 60000, standard: 150000, pro: 280000 } },
  { id: "clinic-booking", label: "ระบบนัดหมายคลินิก", prices: { starter: 120000, standard: 200000, pro: 400000 } },
  { id: "line-bot", label: "บอท LINE รับออเดอร์", prices: { starter: 35000, standard: 60000, pro: 80000 } },
  { id: "mobile-app", label: "แอปมือถือ", prices: { starter: 250000, standard: 400000, pro: 600000 } },
];

export function getPriceRow(id: ServiceId): PriceRow {
  const row = priceRows.find((candidate) => candidate.id === id);
  if (!row) throw new Error(`Unknown service ${id}`);
  return row;
}

/** Filled from input I-10. A service with no entry shows prices only, plus a LINE prompt for details. */
export const tierIncludes: Partial<Record<ServiceId, Record<Tier, string[]>>> = {};

export const maintenancePlans = [
  { name: "Basic", monthly: 1500, includes: [] as string[] },
  { name: "Standard", monthly: 3500, includes: [] as string[] },
  { name: "Pro", monthly: 8900, includes: [] as string[] },
];

export const clinicSubscription = { setup: 20000, monthly: 3500 };
/** Website + system + LINE automation + face-to-face in Korat: the offer nobody else can match (spec §6). */
export const clinicBundle = { from: 150000, to: 250000 };

export const pricingTerms = [
  "ราคาไม่รวม VAT โดเมน โฮสต์ และค่าบริการภายนอก",
  "มัดจำ 40% เริ่มงาน",
  "แก้ไขฟรี 2 รอบต่อขั้นตอน",
  "รับประกัน 90 วัน",
  "รับงานพร้อมกันไม่เกิน 2 โปรเจกต์",
];

export const homeStartingPrices = (
  [
    { serviceId: "website", label: "เว็บไซต์คลินิกและธุรกิจ" },
    { serviceId: "business-system", label: "ระบบจัดการธุรกิจ + Dashboard" },
    { serviceId: "clinic-booking", label: "ระบบนัดหมาย + LINE อัตโนมัติ" },
    { serviceId: "mobile-app", label: "แอปมือถือ iOS และ Android" },
  ] as const
).map((item) => ({ ...item, from: getPriceRow(item.serviceId).prices.starter }));

export function formatBaht(amount: number): string {
  return amount.toLocaleString("en-US");
}

export function priceRangeLabel(): string {
  const all = priceRows.flatMap((row) => Object.values(row.prices));
  return `฿${formatBaht(Math.min(...all))}-฿${formatBaht(Math.max(...all))}`;
}
```

Fill `tierIncludes` and each `maintenancePlans[].includes` from I-10 if the user gave them. Otherwise leave them empty.

- [ ] **Step 4: Run the tests**

Run: `npm test -- src/data/pricing.test.ts`
Expected: PASS.

- [ ] **Step 5: Write the failing case and content tests**

Create `src/data/cases.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { caseStudies, featuredCases, publishedCases } from "./cases";

describe("case studies follow spec §5", () => {
  it("features the four agreed cases in the agreed order (user decision 2026-09-25)", () => {
    expect(featuredCases.map((c) => c.slug)).toEqual([
      "dental-clinic-website", "clinic-booking-system", "used-car-dealer", "online-store",
    ]);
  });

  it.each(caseStudies.filter((c) => c.published))("$slug has the full structure", (study) => {
    expect(study.work.length).toBeGreaterThanOrEqual(3);
    expect(study.work.length).toBeLessThanOrEqual(5);
    expect(study.images.length).toBeGreaterThanOrEqual(3);
    expect(study.images.length).toBeLessThanOrEqual(6);
    if (study.hasBackOffice) expect(study.images.some((image) => image.side === "back")).toBe(true);
    for (const image of study.images) {
      expect(image.alt.trim()).not.toBe("");
      expect(image.caption.trim()).not.toBe("");
      expect(existsSync(join(process.cwd(), "public", image.src)), image.src).toBe(true);
    }
    for (const metric of study.metrics) expect(metric.source.trim()).not.toBe("");
  });

  it("never dresses a demo up as a client", () => {
    for (const study of caseStudies.filter((c) => c.kind === "demo")) {
      expect(study.business.clientName).toBeUndefined();
      expect(study.result).toContain("ระบบตัวอย่าง");
    }
  });

  it("has unique slugs", () => {
    expect(new Set(caseStudies.map((c) => c.slug)).size).toBe(caseStudies.length);
    expect(publishedCases.every((c) => c.published)).toBe(true);
  });
});
```

Create `src/data/content.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { business } from "./business";
import { caseStudies } from "./cases";
import { faqs } from "./faq";
import { priceRows, pricingTerms } from "./pricing";
import { services } from "./services";

// Spec §10: none of these may reach a sales page. Playbook §6.1: words every
// competitor also says are noise. Checked at the data layer so a regression
// fails in milliseconds, not in a browser.
const BANNED = ["Backend Developer", "GPA", "kkumail", "ครบวงจร", "ดีที่สุด", "มาตรฐานสากล", "ใส่ใจทุกรายละเอียด"];

describe("sales copy", () => {
  it("contains no banned words", () => {
    const text = JSON.stringify({ business, caseStudies, faqs, priceRows, pricingTerms, services });
    for (const word of BANNED) expect(text, word).not.toContain(word);
  });
});
```

- [ ] **Step 6: Run them and check that they fail**

Run: `npm test`
Expected: FAIL. `./cases`, `./faq` and `./services` are not found.

- [ ] **Step 7: Implement `src/data/cases.ts`**

The copy below is a **draft** built from facts in the source repos. Each fact's source is noted in a comment. Strings marked `// CONFIRM` are reasonable inferences that need the user's yes at Step 11. The image files are created in Task 4. Until Task 4 is done, keep `published: false` on every case, so the file-exists assertion is skipped. Task 4 Step 6 flips the flags.

```ts
import { lineMessageUrl } from "@/lib/line-links";

export type CaseImage = { src: string; alt: string; caption: string; side: "front" | "back" };
export type CaseMetric = { label: string; value: string; source: string };

export type CaseStudy = {
  slug: string;
  published: boolean;
  /** 1-4 = home page order; 0 = not featured. */
  featured: number;
  kind: "client" | "demo";
  hasBackOffice: boolean;
  title: string;
  cardTitle: string;
  cardResult: string;
  /** Internal-link anchor text: service + place, never "อ่านต่อ" (spec §14). */
  linkText: string;
  business: { type: string; province?: string; clientName?: string };
  problem: string;
  work: string[];
  /** A number when one exists; otherwise what changed (spec §5.4). */
  result: string;
  metrics: CaseMetric[];
  images: CaseImage[];
  demo?: { href: string; label: string };
  video?: string;
  seo: { title: string; description: string };
};

const img = (slug: string, file: string) => `/images/work/${slug}/${file}`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "dental-clinic-website",
    published: false,
    featured: 1,
    kind: "client",
    hasBackOffice: false, // content lives in data files; Colon_b has no admin UI
    title: "เว็บไซต์คลินิกทันตกรรมในโคราช ที่ Google ให้คะแนน SEO เต็ม 100",
    cardTitle: "เว็บคลินิกทันตกรรม",
    cardResult: "คะแนน SEO และการเข้าถึง 100 เต็มทุกหน้าที่วัด",
    linkText: "ดูเคสเว็บคลินิกทันตกรรม โคราช",
    business: { type: "คลินิกทันตกรรม", province: "นครราชสีมา", clientName: "Beyond B" },
    // CONFIRM: inferred from Colon_b site.ts (Facebook page + 4.9 from 64 Google reviews) and spec §16 ("เว็บเปิดไม่กี่วัน")
    problem:
      "คลินิกมีเพจ Facebook และรีวิวจากคนไข้อยู่แล้ว แต่ยังไม่มีเว็บของตัวเอง คนที่ค้น Google หาจัดฟันหรือรากฟันเทียมในโคราชจึงไปเจอคลินิกอื่นก่อน",
    work: [
      "เว็บ 9 หน้า มีหน้าแยกให้บริการ 11 รายการ ให้ Google จับคู่กับคำที่คนค้นได้ตรง", // Colon_b docs/deploy.md:87 + route count
      "แกลเลอรีเคสก่อนและหลังพร้อมตัวกรองตามบริการ คนไข้เลือกดูเฉพาะเรื่องที่สนใจ",
      "บทความ 5 เรื่อง ตอบคำถามที่คนไข้ถามก่อนตัดสินใจ", // frontend/content/articles
      "ปุ่ม LINE และปุ่มโทรลอยอยู่ทุกหน้า กดแล้วคุยกับคลินิกได้ทันที", // docs/00-design-spec.md:122
      "ลดขนาดหน้าแรกจาก 1,061 KB เหลือ 597 KB ให้เปิดบนมือถือได้ไวขึ้น", // docs/lighthouse.md:35
    ],
    result:
      'เว็บเปิดได้ไม่กี่วัน ขึ้นหน้า 3 ของ Google แล้วสำหรับคำว่า "จัดฟันใสโคราช ราคา" (ประมาณอันดับ 22-23 วัดแบบไม่ระบุตัวตน 24 ก.ย. 2569)', // spec §16
    metrics: [
      { label: "SEO (Lighthouse)", value: "100", source: "Colon_b docs/lighthouse.md, 16 ก.ย. 2569" },
      { label: "การเข้าถึง (Lighthouse)", value: "100", source: "Colon_b docs/lighthouse.md, 16 ก.ย. 2569" },
      { label: "ความเร็วบนคอมพิวเตอร์", value: "95-99", source: "Colon_b docs/lighthouse.md:9-13" },
    ],
    images: [
      { src: img("dental-clinic-website", "home-desktop.webp"), side: "front", alt: "หน้าแรกเว็บคลินิกทันตกรรมบนคอมพิวเตอร์", caption: "หน้าแรกบอกบริการ ราคา และปุ่มจองในจอแรก คนไข้ไม่ต้องเลื่อนหา" },
      { src: img("dental-clinic-website", "home-mobile.webp"), side: "front", alt: "หน้าแรกเว็บคลินิกบนมือถือ", caption: "คนไข้ส่วนใหญ่เปิดจากมือถือ ปุ่ม LINE และโทรจึงอยู่ใต้นิ้วโป้งเสมอ" },
      { src: img("dental-clinic-website", "service-invisalign.webp"), side: "front", alt: "หน้าบริการจัดฟันใส", caption: "หน้าบริการแยกรายการ Google จึงส่งคนที่ค้นเรื่องนั้นมาที่หน้านี้ตรงๆ" },
      { src: img("dental-clinic-website", "reviews-gallery.webp"), side: "front", alt: "แกลเลอรีเคสก่อนและหลังพร้อมตัวกรอง", caption: "ตัวกรองตามบริการ คนไข้เห็นเคสที่ใกล้กับตัวเองก่อนตัดสินใจ" },
      { src: img("dental-clinic-website", "lighthouse.webp"), side: "front", alt: "รายงาน Lighthouse คะแนน SEO 100", caption: "คะแนนจากเครื่องมือของ Google เอง ไม่ใช่คำโฆษณา" },
    ],
    seo: {
      title: "ผลงานรับทำเว็บคลินิกทันตกรรม โคราช",
      description: "เคสเว็บไซต์คลินิกทันตกรรมในโคราช คะแนน SEO 100 จาก Lighthouse ขึ้นหน้า 3 ของ Google ภายในไม่กี่วันหลังเปิดเว็บ",
    },
  },
  {
    slug: "clinic-booking-system",
    published: false,
    featured: 2,
    kind: "demo", // cinic_system: demo brand "THNP Clinic", no real client, not deployed
    hasBackOffice: true,
    title: "ระบบนัดหมายคลินิกที่เตือนนัดและหาคนมาเสียบคิวว่างผ่าน LINE ให้เอง",
    cardTitle: "ระบบนัดหมายและดูแลลูกค้าคลินิก",
    cardResult: "เตือนนัดก่อน 1 วันและ 2 ชั่วโมง คิวที่ยกเลิกส่งให้คนที่รอคิวทันที",
    linkText: "ดูระบบนัดหมายคลินิกผ่าน LINE",
    business: { type: "คลินิกความงามและสปา" },
    problem:
      "คนไข้ลืมนัด คิวที่ยกเลิกกลางวันไม่มีใครรู้จนเลยเวลา และลูกค้าที่หายไปหลายเดือนก็ไม่มีใครตามกลับมา เงินที่หายไปตรงนี้ไม่มีตัวเลขให้เจ้าของเห็น",
    work: [
      "ส่ง LINE เตือนนัดก่อน 1 วันและก่อน 2 ชั่วโมง พร้อมปุ่มยืนยันและปุ่มขอเลื่อน", // README.md:11
      "คิวที่ถูกยกเลิก ระบบส่งให้คนที่รอคิวอยู่ ใครกดก่อนได้คิวนั้น", // README.md:12
      "ลูกค้าที่ไม่กลับมา 3 เดือนขึ้นไป ระบบส่งข้อความตามให้เอง และมีหน้าดูว่ากลับมากี่คน ได้เงินเท่าไร", // README.md:13, plan:592
      "เตือนคอร์สใกล้หมดอายุ และส่งสรุปยอดประจำวันเข้า LINE เจ้าของตอน 3 ทุ่ม", // README.md:14, plan:541
      "แบ่งสิทธิ์ 3 ระดับ พนักงานบางตำแหน่งมองไม่เห็นเบอร์โทรลูกค้า", // README.md:63-67
    ],
    result:
      "นี่คือระบบตัวอย่างที่พร้อมติดตั้ง ยังไม่ได้ใช้งานกับคลินิกจริง จึงยังไม่มีตัวเลขผลลัพธ์มาอวด ทัก LINE มาขอลองเดโมแล้วกดดูเองได้เลย",
    metrics: [],
    images: [
      { src: img("clinic-booking-system", "queue-board.webp"), side: "back", alt: "กระดานคิววันนี้แยกตามพนักงาน", caption: "เปิดมาเห็นทันทีว่าใครว่าง ใครติดลูกค้า สีบอกสถานะแต่ละคิว" },
      { src: img("clinic-booking-system", "calendar.webp"), side: "back", alt: "ปฏิทินนัดหมายของคลินิก", caption: "นัดทั้งสัปดาห์ในหน้าเดียว ไม่ต้องเปิดสมุดทีละหน้า" },
      { src: img("clinic-booking-system", "winback.webp"), side: "back", alt: "หน้าแคมเปญตามลูกค้าเก่า", caption: "ส่งไปกี่คน กลับมากี่คน ได้เงินเท่าไร เห็นเป็นตัวเลข" },
      { src: img("clinic-booking-system", "daily-summary.webp"), side: "back", alt: "สรุปยอดประจำวันพร้อมกราฟ 7 วัน", caption: "สรุปยอดวันนี้ เทียบ 7 วันย้อนหลัง แยกตามพนักงาน" },
      { src: img("clinic-booking-system", "line-reminder.webp"), side: "front", alt: "ข้อความเตือนนัดใน LINE พร้อมปุ่มยืนยัน", caption: "คนไข้กดยืนยันหรือขอเลื่อนได้ในแชต ไม่ต้องโทรกลับ" },
    ],
    demo: { href: lineMessageUrl("ขอลองเดโมระบบนัดหมายคลินิก"), label: "ขอลองเดโม ทาง LINE" },
    // video: "<I-14 unlisted YouTube URL>" — add when provided
    seo: {
      title: "ระบบนัดหมายคลินิก เตือนนัดผ่าน LINE อัตโนมัติ",
      description: "ระบบจองคิวและเตือนนัดผ่าน LINE สำหรับคลินิก คิวที่ยกเลิกส่งให้คนรอคิวเอง ตามลูกค้าเก่าให้อัตโนมัติ ขอลองเดโมได้",
    },
  },
  {
    slug: "used-car-dealer",
    published: false,
    featured: 3,
    kind: "client", // CONFIRM via I-9
    hasBackOffice: true,
    title: "เว็บเต็นท์รถมือสองพร้อมหลังบ้าน ร้านลงรถ แก้ราคา และดูรายชื่อคนสนใจได้เอง",
    cardTitle: "เว็บเต็นท์รถมือสอง",
    cardResult: 'ค้นรถด้วยคำที่คนพิมพ์จริง พิมพ์ "ดีแมค" ก็เจอ D-Max',
    linkText: "ดูเคสเว็บเต็นท์รถมือสองพร้อมหลังบ้าน",
    business: { type: "เต็นท์รถมือสอง", province: "นครราชสีมา", clientName: "วี ออโต้คาร์ส" }, // V-autocar constants.ts:14
    // CONFIRM
    problem:
      "รถในเต็นท์เปลี่ยนทุกสัปดาห์ แต่ข้อมูลรถกระจายอยู่ในโพสต์เพจกับคลิป คนที่อยากรู้ราคาหรือค่างวดต้องทักมาถามทีละคัน",
    work: [
      'หน้ารวมรถพร้อมค้นหาภาษาไทยและตัวกรอง พิมพ์ "ดีแมค" ก็เจอ D-Max',
      "หน้ารถแต่ละคันมีแกลเลอรีและเครื่องคำนวณค่างวด ลูกค้าเห็นตัวเลขก่อนทักมา",
      "ฟอร์มขายรถ บันทึกข้อมูลเข้าหลังบ้าน แล้วเปิดแชต LINE ของร้านพร้อมข้อความให้ทันที", // lead-service.ts:42-48
      "หลังบ้าน 11 หน้า ร้านเพิ่มรถ อัปรูป แก้โปรโมชัน และดูรายชื่อคนสนใจได้เอง",
    ],
    result:
      "สิ่งที่เปลี่ยน: ร้านอัปเดตรถและราคาได้เองจากหลังบ้าน และข้อมูลคนที่อยากขายรถเข้ามาอยู่ที่เดียว ไม่จมหายในแชต",
    metrics: [],
    // NEVER capture the reviews page: its names are invented and sit next to real customer photos (reviews.ts:8-11).
    images: [
      { src: img("used-car-dealer", "car-list.webp"), side: "front", alt: "หน้ารวมรถพร้อมช่องค้นหาและตัวกรอง", caption: "ค้นด้วยคำที่ลูกค้าพิมพ์จริง ไม่ต้องสะกดชื่อรุ่นให้ถูก" },
      { src: img("used-car-dealer", "car-detail-loan.webp"), side: "front", alt: "หน้ารายละเอียดรถพร้อมเครื่องคำนวณค่างวด", caption: "ลูกค้าเห็นค่างวดเองก่อนทัก คำถามที่มาถึงร้านจึงเป็นคนที่พร้อมซื้อ" },
      { src: img("used-car-dealer", "admin-dashboard.webp"), side: "back", alt: "หน้าแดชบอร์ดหลังบ้านเต็นท์รถ", caption: "หลังบ้านสรุปรถในเต็นท์และคนที่ติดต่อเข้ามา" },
      { src: img("used-car-dealer", "admin-car-edit.webp"), side: "back", alt: "หน้าแก้ไขข้อมูลรถและอัปโหลดรูป", caption: "ลงรถคันใหม่และอัปรูปได้เอง ไม่ต้องรอโปรแกรมเมอร์" },
      { src: img("used-car-dealer", "admin-leads.webp"), side: "back", alt: "กล่องรายชื่อคนที่ส่งฟอร์มขายรถ", caption: "คนที่อยากขายรถอยู่ในรายการเดียว ตามต่อได้ทุกราย" },
    ],
    seo: {
      title: "ผลงานรับทำเว็บเต็นท์รถมือสอง พร้อมระบบหลังบ้าน",
      description: "เว็บเต็นท์รถมือสอง ค้นหารถภาษาไทย คำนวณค่างวด ฟอร์มขายรถเข้า LINE และหลังบ้านที่ร้านลงรถเองได้",
    },
  },
  {
    slug: "online-store",
    published: false,
    featured: 4,
    kind: "client", // CONFIRM via I-9
    hasBackOffice: true,
    title: "ร้านค้าออนไลน์พร้อมหลังบ้าน ลูกค้าจ่ายด้วย QR พร้อมเพย์ เจ้าของดูยอดขายได้ในหน้าเดียว",
    cardTitle: "ร้านค้าออนไลน์พร้อมหลังบ้าน",
    cardResult: "ออเดอร์ที่ไม่จ่ายภายในเวลา ระบบคืนของเข้าสต็อกเอง",
    linkText: "ดูเคสร้านค้าออนไลน์พร้อมระบบหลังบ้าน",
    business: { type: "แบรนด์อาหารพร้อมทาน ขายปลีกและขายส่ง", clientName: "ลิ้นเทพ" },
    // CONFIRM
    problem:
      "ขายทั้งออนไลน์ ออกบูธ และรับออเดอร์ขายส่ง ออเดอร์กับการจ่ายเงินแยกกันอยู่หลายที่ ต้องมานั่งไล่เช็กยอดเองทีละรายการ",
    work: [
      "หน้าร้านออนไลน์ ตะกร้า คูปอง และค่าส่งตามพื้นที่",
      "จ่ายด้วย QR พร้อมเพย์ผ่าน Omise พร้อมนับถอยหลัง 15 นาที", // docs/frontend-plan.md:52
      "ฟอร์มขอใบเสนอราคาขายส่ง และตารางออกบูธ",
      "หลังบ้านเห็นยอดขายวันนี้ เดือนนี้ ออเดอร์รอจ่าย และรีวิวรออนุมัติในหน้าเดียว", // DashboardPage.tsx:57-68
      "ออเดอร์ที่ไม่จ่ายภายในเวลา ระบบปล่อยของคืนเอง และส่งออกออเดอร์เป็นไฟล์ CSV ได้", // releaseExpiredOrders.job.ts
    ],
    result:
      "สิ่งที่เปลี่ยน: ออเดอร์จากทุกช่องทางอยู่ในหลังบ้านเดียว เจ้าของเปิดดูยอดได้ทันทีโดยไม่ต้องรวมไฟล์เอง",
    metrics: [],
    // Do not use tv-show-*.jpg or booth-celeb.jpg (a celebrity), and never capture with the shared Supabase keys.
    images: [
      { src: img("online-store", "home.webp"), side: "front", alt: "หน้าแรกร้านค้าออนไลน์", caption: "สินค้าขายดีและโปรโมชันอยู่จอแรก" },
      { src: img("online-store", "checkout-promptpay.webp"), side: "front", alt: "หน้าชำระเงินด้วย QR พร้อมเพย์พร้อมตัวนับเวลา", caption: "สแกนจ่ายได้ทันที นับถอยหลังให้ลูกค้ารู้ว่าต้องจ่ายภายในเมื่อไร" },
      { src: img("online-store", "admin-dashboard.webp"), side: "back", alt: "แดชบอร์ดหลังบ้านยอดขายวันนี้และเดือนนี้", caption: "ยอดวันนี้ เดือนนี้ และสิ่งที่ต้องทำต่อ อยู่ในหน้าเดียว" },
      { src: img("online-store", "admin-orders.webp"), side: "back", alt: "รายการออเดอร์พร้อมสถานะ", caption: "ทุกออเดอร์มีประวัติสถานะ ตอบลูกค้าได้ว่าของอยู่ขั้นไหน" },
    ],
    seo: {
      title: "ผลงานรับทำร้านค้าออนไลน์พร้อมระบบหลังบ้าน",
      description: "ร้านค้าออนไลน์รับจ่าย QR พร้อมเพย์ คูปอง ค่าส่งตามพื้นที่ และหลังบ้านดูยอดขาย ออเดอร์ และสต็อกได้ในหน้าเดียว",
    },
  },
];

export const publishedCases = caseStudies.filter((study) => study.published);
export const featuredCases = caseStudies
  .filter((study) => study.featured > 0)
  .sort((a, b) => a.featured - b.featured);

export function getCase(slug: string): CaseStudy | undefined {
  return publishedCases.find((study) => study.slug === slug);
}
```

The `featuredCases` test checks slugs only, so it passes while `published` is still false. The home page (Task 5) renders `featuredCases.filter(c => c.published)`.

- [ ] **Step 8: Implement `src/data/services.ts`**

```ts
import type { ServiceId } from "./pricing";

export type Service = {
  /** Also the #anchor the footer links to. */
  id: "clinic-website" | "booking-system" | "back-office" | "line-bot" | "mobile-app";
  /** H2 carries the target keyword (spec §7 SEO list). */
  heading: string;
  lead: string;
  bullets: string[];
  priceFrom: ServiceId;
  proofSlugs: string[];
  note?: string;
};

export const services: Service[] = [
  {
    id: "clinic-website",
    heading: "รับทำเว็บคลินิกและเว็บไซต์ธุรกิจ ในโคราช",
    lead: "เว็บที่ Google อ่านง่าย เปิดบนมือถือไว และขึ้นตามคำที่คนในจังหวัดพิมพ์หาจริง ไม่ใช่แค่หน้าสวยที่ไม่มีใครเจอ",
    bullets: [
      "หน้าแยกสำหรับทุกบริการ ให้ Google จับคู่กับคำที่คนค้นได้ตรง",
      "ปุ่ม LINE และปุ่มโทรอยู่ทุกหน้า",
      "ข้อมูลที่ Google ใช้แสดงดาวรีวิวและเวลาเปิดในผลค้นหา",
      "วัดคะแนนด้วยเครื่องมือของ Google ก่อนส่งมอบ พร้อมรายงาน",
    ],
    priceFrom: "website",
    proofSlugs: ["dental-clinic-website"],
  },
  {
    id: "booking-system",
    heading: "ระบบนัดหมายคลินิกและระบบจองคิวผ่าน LINE",
    lead: "เตือนนัดให้เอง หาคนมาเสียบคิวที่ว่างให้เอง และตามลูกค้าเก่าให้เอง เจ้าของดูตัวเลขทั้งหมดได้ในหน้าเดียว",
    bullets: [
      "เตือนนัดผ่าน LINE ก่อน 1 วันและก่อน 2 ชั่วโมง คนไข้กดยืนยันหรือขอเลื่อนได้ในแชต",
      "คิวที่ยกเลิก ระบบส่งให้คนที่รอคิว ใครกดก่อนได้คิว",
      "ตามลูกค้าที่หายไป 3 เดือนขึ้นไปอัตโนมัติ",
      "สรุปยอดประจำวันส่งเข้า LINE เจ้าของทุกคืน",
    ],
    priceFrom: "clinic-booking",
    proofSlugs: ["clinic-booking-system"],
    // Honest positioning against off-the-shelf clinic software (spec §6, 48-laws rule 12).
    note: "ถ้าคลินิกใช้โปรแกรมสำเร็จรูปอยู่แล้วและพอใจ ใช้ต่อได้เลย ระบบนี้เหมาะกับคลินิกที่มีขั้นตอนเฉพาะ มีหลายสาขา หรืออยากเป็นเจ้าของข้อมูลคนไข้เอง",
  },
  {
    id: "back-office",
    heading: "รับทำระบบหลังบ้านและ Dashboard สำหรับร้านค้า",
    lead: "เลิกจดออเดอร์ในสมุดหรือ Excel หลายไฟล์ ทุกคนในร้านเห็นข้อมูลชุดเดียวกัน และเจ้าของดูยอดได้ทันที",
    bullets: [
      "ออเดอร์ สต็อก และสถานะจัดส่งในที่เดียว",
      "ยอดขายวันนี้และเดือนนี้บนหน้าแรกของหลังบ้าน",
      "แบ่งสิทธิ์พนักงาน ใครเห็นอะไรได้บ้าง",
      "ส่งออกข้อมูลเป็นไฟล์ Excel ได้ทุกเมื่อ",
    ],
    priceFrom: "business-system",
    proofSlugs: ["online-store", "used-car-dealer"],
  },
  {
    id: "line-bot",
    heading: "บอท LINE รับออเดอร์และแจ้งเตือนอัตโนมัติ",
    lead: "ลูกค้าถามราคา สั่งของ และส่งสลิปในแชตเดิม ร้านเห็นคิวงานทั้งหมดในหน้าเดียว",
    bullets: [
      "ส่งรายการราคาให้อัตโนมัติเมื่อลูกค้าทักมา",
      "สร้าง QR พร้อมเพย์ตามยอดจริงของแต่ละออเดอร์",
      "รับสลิปในแชต แล้วรวมเข้าคิวให้ร้านกดอนุมัติ",
      "ส่งต่อให้แอดมินคุยเองได้ทุกเมื่อ",
    ],
    priceFrom: "line-bot",
    proofSlugs: [], // auto_messenger case is not published yet (see Follow-ups)
  },
  {
    id: "mobile-app",
    heading: "แอปมือถือ iOS และ Android",
    lead: "สำหรับร้านที่ลูกค้ากลับมาซื้อซ้ำบ่อย เช่น สะสมแต้ม สั่งล่วงหน้า และรับของที่ร้าน",
    bullets: ["เมนูและตะกร้าสินค้าในแอป", "ระบบสะสมแต้มและแลกของรางวัล", "ใช้ได้ทั้ง iPhone และ Android จากโค้ดชุดเดียว"],
    priceFrom: "mobile-app",
    proofSlugs: [], // coffee app case is not published yet (see Follow-ups)
  },
];
```

- [ ] **Step 9: Implement `src/data/faq.ts`**

The order follows objection weight (playbook §10). Every answer uses only facts from the spec. Do not add a delivery-time question until the user gives real timelines.

```ts
export const faqs = [
  {
    q: "ทำไมแพงกว่าคนรับทำเว็บราคาหลักพัน",
    a: "เว็บราคาหลักพันส่วนใหญ่เป็นแม่แบบสำเร็จรูป สวยได้แต่ไม่ได้ทำให้ Google เจอ งานนี้ขายผลที่วัดได้ คะแนน SEO อันดับการค้นหา และปุ่มที่ทำให้คนทักมา ถ้างบต่ำกว่า 30,000 ผมไม่ใช่คนที่เหมาะ",
  },
  {
    q: "ทำงานคนเดียว ถ้าหายไปกลางทางจะทำยังไง",
    a: "จ่ายเป็นงวด เริ่มด้วยมัดจำ 40% และเห็นความคืบหน้าทุกสัปดาห์ ส่งมอบพร้อมสอนใช้และเอกสาร ทุกงานมีระบบสำรองข้อมูลและแจ้งเตือนเมื่อระบบมีปัญหา",
  },
  {
    q: "คลินิกใช้โปรแกรมสำเร็จรูปอยู่แล้ว ต้องเปลี่ยนไหม",
    a: "ไม่ต้อง ถ้าใช้แล้วพอใจ ใช้ต่อได้เลย สิ่งที่โปรแกรมสำเร็จรูปไม่ได้ทำคือเว็บที่ทำให้คนไข้ใหม่ค้นเจอ ส่วนนั้นผมช่วยได้",
  },
  {
    q: "ราคารวมอะไร ไม่รวมอะไร",
    a: "ราคาไม่รวม VAT ค่าโดเมน ค่าโฮสต์ และค่าบริการภายนอก แก้ไขได้ฟรี 2 รอบต่อขั้นตอน และรับประกัน 90 วันหลังส่งมอบ",
  },
  {
    q: "หลังส่งมอบใครดูแล",
    a: "มีค่าดูแลรายเดือน 3 ระดับ เริ่มเดือนละ 1,500 บาท สำหรับระบบคลินิกเลือกจ่ายแบบรายเดือนได้ ค่าติดตั้ง 20,000 บาท และเดือนละ 3,500 บาท",
  },
  {
    q: "รับยิงแอดด้วยไหม",
    a: "ไม่รับ ผมไม่ถนัดและไม่อยากรับเงินในเรื่องที่ทำได้ไม่ดี ผมทำเว็บ ระบบ และ SEO ให้คนค้นเจอเอง",
  },
  {
    q: "ทำไมรับพร้อมกันแค่ 2 งาน",
    a: "เพราะทำเองทุกงาน ไม่ส่งต่อให้คนอื่น รับเกินนี้งานจะช้าและคุณภาพตก ถ้าคิวเต็มจะบอกตรงๆ ว่าเริ่มได้เมื่อไร",
  },
];
```

- [ ] **Step 10: Run the tests**

Run: `npm test`
Expected: PASS. The case structure test is `it.each` over published cases, which is currently an empty list. That is expected until Task 4.

- [ ] **Step 11: USER REVIEW GATE (spec §8: write the cases before they go on the site)**

Write `docs/content/cases-draft.md` by hand from the data in Step 7, so the user can review readable Thai instead of TypeScript. For each case include: title, business, problem, work bullets, result, and every line marked `// CONFIRM`. Also include the FAQ answers (Step 9) and the service leads (Step 8). Ask the user to confirm or correct each item. Apply the corrections **verbatim** to the data files, re-run `npm test`, then commit.

```bash
git add src/data docs/content/cases-draft.md
git commit -m "Add Thai pricing, services, FAQ and case-study data"
```

---

### Task 4: Capture and optimise the case screenshots

No real screenshots exist in any source repo. This task produces the 19 image files that `cases.ts` references.

**Files:**
- Create: `scripts/capture-work.mjs`, `scripts/optimize-images.mjs`, `scripts/capture/<slug>.json` (4 files)
- Create: `public/images/work/<slug>/*.webp`
- Modify: `src/data/cases.ts` (flip `published: true`), `package.json` (devDependency `sharp`)

**Interfaces:**
- Consumes: the image file names listed in `cases.ts` (Task 3).
- Produces: `public/images/work/{dental-clinic-website,clinic-booking-system,used-car-dealer,online-store}/*.webp`

- [ ] **Step 1: Install sharp and write the capture script**

```bash
npm i -D sharp
```

Create `scripts/capture-work.mjs`:

```js
/**
 * Screenshots a locally running client project for its case study.
 *
 *   node scripts/capture-work.mjs scripts/capture/<slug>.json
 *
 * Config: { "slug": "...", "baseUrl": "http://localhost:3000",
 *           "storageState": "optional/path/to/login.json",
 *           "shots": [{ "name": "home-desktop", "path": "/", "viewport": "desktop", "fullPage": false,
 *                       "waitFor": "optional css selector" }] }
 *
 * Log-in flows differ per project, so authenticate once by hand with
 *   npx playwright codegen --save-storage=.capture/<slug>.json <url>
 * and point storageState at that file. Raw PNGs land in .capture/ (gitignored);
 * scripts/optimize-images.mjs turns them into the WebPs the site serves.
 */
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "playwright";

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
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
  if (shot.waitFor) await page.waitForSelector(shot.waitFor);
  await page.screenshot({ path: `${outDir}/${shot.name}.png`, fullPage: Boolean(shot.fullPage) });
  console.log("captured", shot.name);
  await context.close();
}
await browser.close();
```

Create `scripts/optimize-images.mjs`:

```js
/**
 * .capture/<slug>/*.png → public/images/work/<slug>/*.webp
 * Desktop shots are capped at 1600px wide, phone shots at 780px: that is the
 * largest the case gallery ever renders them, so anything bigger is wasted bytes
 * on a page that must score 85+ on mobile.
 *
 *   node scripts/optimize-images.mjs <slug>
 */
import { mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";

const slug = process.argv[2];
const from = `.capture/${slug}`;
const to = `public/images/work/${slug}`;
await mkdir(to, { recursive: true });

for (const file of await readdir(from)) {
  if (!file.endsWith(".png")) continue;
  const input = sharp(`${from}/${file}`);
  const { width = 0 } = await input.metadata();
  const maxWidth = file.includes("mobile") || width <= 800 ? 780 : 1600;
  const out = `${to}/${file.replace(/\.png$/, ".webp")}`;
  await input.resize({ width: Math.min(width, maxWidth), withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
  console.log("wrote", out);
}
```

Add `/.capture/` to `.gitignore`.

- [ ] **Step 2: Capture `dental-clinic-website` (Colon_b)**

```bash
cd ../Colon_b/frontend && npm install && npm run build && npm run start   # port 3000
```

Read `../Colon_b/frontend/src/app` to find the real routes for the Invisalign service page and the reviews gallery. Then create `scripts/capture/dental-clinic-website.json` with the shots `home-desktop` (/, desktop), `home-mobile` (/, mobile), `service-invisalign` (desktop), `reviews-gallery` (desktop). For `lighthouse`: run `npx lighthouse@12 http://localhost:3000/ --only-categories=seo,accessibility,best-practices --output=html --output-path=.capture/dental-clinic-website/lh.html`, open that file in the capture script as `"baseUrl": "file:///<absolute path>"`, and shoot it as `lighthouse`.

Run: `node scripts/capture-work.mjs scripts/capture/dental-clinic-website.json && node scripts/optimize-images.mjs dental-clinic-website`

**Check before you keep it:** the reviews gallery shows real patients' before and after photos. The user has confirmed the clinic's permission (Task 0). If the clinic objects, crop the shot to the filter bar plus blurred thumbnails.

- [ ] **Step 3: Capture `clinic-booking-system` (cinic_system)**

```bash
cd ../cinic_system && pnpm install && docker compose up -d && pnpm db:reset && pnpm dev
```

Log in as the demo admin (README.md:61-67, password `demo1234`) with `npx playwright codegen --save-storage=.capture/clinic-booking-system.json http://localhost:<frontend port>`. Map the routes from `frontend/src/app/(app)/`: queue board, calendar, win-back campaign, daily summary. Shoot all four at desktop size. `line-reminder` is a **phone screenshot of the real LINE Flex reminder**. Trigger it with the demo "time machine" (needs `DEMO_MODE=1`), take the screenshot on the phone, and save it as `.capture/clinic-booking-system/line-reminder-mobile.png`.

**Check:** only seed data is visible (fictional). No `.env` values or tokens are on screen.

- [ ] **Step 4: Capture `used-car-dealer` (V-autocar)**

```bash
cd ../V-autocar && docker compose -f docker-compose.dev.yml up -d && npm run seed   # see README.md:37-45
```

Admin login: the seed admin login in V-autocar README.md:37. Shots: `car-list`, `car-detail-loan` (scroll so the loan calculator is in view, e.g. with `waitFor` on its heading), `admin-dashboard`, `admin-car-edit`, `admin-leads`. **Never shoot the reviews page** (invented names next to real customer photos).

- [ ] **Step 5: Capture `online-store` (ecom_work)**

Point the backend at a **local** Postgres, not the shared Supabase. Its keys were shared and are due to be rotated (docs/docker.md:92). Start one with `docker run -d -p 5433:5432 -e POSTGRES_PASSWORD=dev postgres:17`, set `DATABASE_URL` to it, run the migrations, then run `seed:admin` and `seed:demo --force`. Run the frontend with `DEMO_MODE=1` and the admin app. Shots: `home`, `checkout-promptpay` (add a product, go to checkout, pick PromptPay), `admin-dashboard`, `admin-orders`. Check that no celebrity or TV-show image is in frame.

- [ ] **Step 6: Review all images and publish the cases**

Open every file in `public/images/work/` and check it against this list: no real personal data, no secrets, no third-party logos that imply a partnership, and the text is readable at phone width. Then set `published: true` on all four cases in `src/data/cases.ts`.

Run: `npm test`
Expected: PASS. The `it.each` now runs for all four cases and checks that each image exists.

- [ ] **Step 7: Commit**

```bash
git add scripts/capture-work.mjs scripts/optimize-images.mjs scripts/capture public/images/work src/data/cases.ts package.json package-lock.json .gitignore
git commit -m "Capture case-study screenshots and publish the four cases"
```

---

### Task 5: Home page

**Files:**
- Create: `src/components/home/{Hero,Problems,FeaturedWork,StartingPrices,Process,WhyMe,Trust,FreeCheck}.tsx`, `src/components/work/CaseCard.tsx`
- Modify: `src/app/(sales)/page.tsx`, `e2e/sales.spec.ts`

**Interfaces:**
- Consumes: `business`, `LineButton`, `Container`, `featuredCases`, `homeStartingPrices`, `formatBaht`.
- Produces: `<CaseCard study: CaseStudy; priority?: boolean>` (reused in Task 6).

- [ ] **Step 1: Write the failing e2e test**

Add to `e2e/sales.spec.ts`:

```ts
test("home answers the five questions in order (spec §1)", async ({ page }) => {
  await page.goto("/");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveText("ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า");
  await expect(page.getByText("ให้คนไข้จองเองได้ ระบบเตือนนัดเอง และเจ้าของเห็นตัวเลขทั้งร้านในหน้าเดียว")).toBeVisible();

  const order = ["#problems", "#work", "#prices", "#process", "#why", "#trust", "#free-check"];
  const tops = await Promise.all(order.map((id) => page.locator(id).evaluate((el) => el.getBoundingClientRect().top)));
  expect([...tops].sort((a, b) => a - b)).toEqual(tops);

  // Prices are on the home page, no click needed (spec §10).
  for (const price of ["30,000", "60,000", "120,000", "250,000"]) await expect(page.locator("#prices")).toContainText(price);
  const cards = page.locator("#work a[href^='/work/']");
  await expect(cards.first()).toHaveAttribute("href", "/work/dental-clinic-website");
});
```

- [ ] **Step 2: Run it and check that it fails**

Run: `npm run e2e -- e2e/sales.spec.ts`
Expected: FAIL. The heading and sections do not exist yet.

- [ ] **Step 3: Build the components**

`src/components/home/Hero.tsx`. The LCP element is the H1 text, and the screenshot is `priority` but sits beside the H1 on desktop and below it on mobile:

```tsx
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { business } from "@/data/business";

export function Hero() {
  return (
    <section className="border-b border-line bg-surface">
      <Container className="grid items-center gap-10 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
        <div>
          <p className="text-sm font-semibold text-accent">รับทำเว็บและระบบ · {business.city}</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า
          </h1>
          <p className="mt-4 text-lg text-ink-dim">
            ให้คนไข้จองเองได้ ระบบเตือนนัดเอง และเจ้าของเห็นตัวเลขทั้งร้านในหน้าเดียว
          </p>
          <p className="mt-3 font-medium">{business.heroProof}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LineButton location="hero" size="lg" />
            <Link href="/work" className="min-h-11 content-center px-4 font-semibold text-accent underline underline-offset-4">
              ดูผลงาน
            </Link>
          </div>
          {/* Playbook §9: say who answers, when, and that nothing is committed yet. */}
          <p className="mt-3 text-sm text-ink-faint">
            ผมตอบเองภายใน {business.replyWithin} ในเวลา {business.hours} ยังไม่ต้องตัดสินใจอะไร
          </p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line shadow-xl">
          <Image
            src="/images/work/dental-clinic-website/home-desktop.webp"
            alt="ตัวอย่างผลงาน เว็บคลินิกทันตกรรมในโคราช"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover object-top"
          />
        </div>
      </Container>
    </section>
  );
}
```

`src/components/home/Problems.tsx`. SEO first (user decision). Each box links to proof, with keyword anchor text:

```tsx
import Link from "next/link";
import { Container } from "@/components/site/Container";

const problems = [
  {
    pain: "ค้น Google แล้วไม่เจอร้าน",
    fix: "เว็บที่ Google ให้คะแนน SEO เต็ม 100 เปิดบนมือถือไว และมีหน้าแยกตามคำที่คนค้นจริง",
    href: "/work/dental-clinic-website",
    link: "ดูเคสเว็บคลินิกทันตกรรม โคราช",
  },
  {
    pain: "คนไข้ไม่มาตามนัด เสียคิวฟรีทุกวัน",
    fix: "เตือนนัดอัตโนมัติผ่าน LINE คิวที่ยกเลิก ระบบหาคนมาเสียบแทน",
    href: "/work/clinic-booking-system",
    link: "ดูระบบนัดหมายคลินิกผ่าน LINE",
  },
  {
    pain: "จดออเดอร์ในสมุดหรือ Excel หลายไฟล์",
    fix: "ระบบเดียว ทุกคนเห็นข้อมูลตรงกัน ดูยอดได้ทันที",
    href: "/work/online-store",
    link: "ดูเคสระบบหลังบ้านร้านค้าออนไลน์",
  },
] as const;

export function Problems() {
  return (
    <section id="problems" className="py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ปัญหาที่แก้ให้</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {problems.map((item) => (
            <li key={item.pain} className="rounded-xl border border-line bg-surface p-6">
              <p className="text-lg font-bold">{item.pain}</p>
              <p className="mt-2 text-ink-dim">{item.fix}</p>
              <Link href={item.href} className="mt-4 inline-block font-semibold text-accent underline underline-offset-4">
                {item.link}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
```

`src/components/work/CaseCard.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/data/cases";

export function CaseCard({ study, priority = false }: { study: CaseStudy; priority?: boolean }) {
  const cover = study.images[0];
  return (
    <Link href={`/work/${study.slug}`} className="group block overflow-hidden rounded-xl border border-line bg-surface">
      <div className="relative aspect-[16/10] bg-panel">
        <Image src={cover.src} alt={cover.alt} fill priority={priority} sizes="(max-width: 768px) 100vw, 480px" className="object-cover object-top" />
      </div>
      <div className="p-5">
        <p className="text-sm text-ink-faint">
          {study.business.clientName ?? study.business.type}
          {study.kind === "demo" ? " · ระบบตัวอย่าง" : ""}
        </p>
        <p className="mt-1 text-lg font-bold">{study.cardTitle}</p>
        <p className="mt-1 text-ink-dim">{study.cardResult}</p>
        <p className="mt-3 font-semibold text-accent underline underline-offset-4">{study.linkText}</p>
      </div>
    </Link>
  );
}
```

`src/components/home/FeaturedWork.tsx`:

```tsx
import Link from "next/link";
import { Container } from "@/components/site/Container";
import { CaseCard } from "@/components/work/CaseCard";
import { featuredCases } from "@/data/cases";

export function FeaturedWork() {
  const cases = featuredCases.filter((study) => study.published);
  return (
    <section id="work" className="bg-panel py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ผลงานที่ดูได้จริง</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {cases.map((study) => <CaseCard key={study.slug} study={study} />)}
        </div>
        <Link href="/work" className="mt-8 inline-block font-semibold text-accent underline underline-offset-4">ดูผลงานทั้งหมด</Link>
      </Container>
    </section>
  );
}
```

`src/components/home/StartingPrices.tsx`:

```tsx
import Link from "next/link";
import { Container } from "@/components/site/Container";
import { formatBaht, homeStartingPrices } from "@/data/pricing";

export function StartingPrices() {
  return (
    <section id="prices" className="py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ราคาเริ่มต้น</h2>
        <dl className="mt-6 divide-y divide-line rounded-xl border border-line bg-surface">
          {homeStartingPrices.map((item) => (
            <div key={item.serviceId} className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
              <dt>{item.label}</dt>
              <dd className="font-bold">เริ่มต้น {formatBaht(item.from)} บาท</dd>
            </div>
          ))}
        </dl>
        <Link href="/pricing" className="mt-6 inline-block font-semibold text-accent underline underline-offset-4">ดูแพ็กเกจและราคาทั้งหมด</Link>
      </Container>
    </section>
  );
}
```

`src/components/home/Process.tsx` (spec §4.5, four steps verbatim):

```tsx
import { Container } from "@/components/site/Container";

const steps = [
  "คุยโจทย์ฟรี",
  "เสนอราคาและขอบเขตชัดเจน",
  "ทำงานเป็นงวด เห็นความคืบหน้าทุกสัปดาห์",
  "ส่งมอบพร้อมสอนใช้และดูแลต่อ",
];

export function Process() {
  return (
    <section id="process" className="bg-panel py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ทำงานยังไง</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step} className="rounded-xl border border-line bg-surface p-5">
              <span className="text-sm font-bold text-accent">ขั้นที่ {index + 1}</span>
              <p className="mt-1 font-semibold">{step}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
```

`src/components/home/WhyMe.tsx` (spec §4.6, verbatim), with a LINE button after the reasons (playbook §9: repeat the CTA after each reason):

```tsx
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";

const reasons = [
  "ทำได้ทั้งหน้าบ้านที่สวยและหลังบ้านที่ใช้จริง ในคนเดียว ไม่ต้องจ้างสองเจ้า",
  "ทุกงานมีระบบสำรองข้อมูล ระบบแจ้งเตือนเมื่อพัง และเอกสารส่งมอบ",
  "อยู่โคราช นัดเจอได้ ไม่ใช่บริษัทที่ไม่รู้ว่าใครทำ",
];

export function WhyMe() {
  return (
    <section id="why" className="py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ทำไมต้องจ้างคนนี้</h2>
        <ul className="mt-6 space-y-3">
          {reasons.map((reason) => <li key={reason} className="rounded-lg border border-line bg-surface p-4">{reason}</li>)}
        </ul>
        <LineButton location="why" className="mt-8" />
      </Container>
    </section>
  );
}
```

`src/components/home/Trust.tsx` (spec §4.7: real name, photo, province, phone, LINE ID):

```tsx
import Image from "next/image";
import { Container } from "@/components/site/Container";
import { business } from "@/data/business";

export function Trust() {
  return (
    <section id="trust" className="bg-panel py-16">
      <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <Image src={business.avatar} alt={`รูป ${business.nameTh}`} width={144} height={144} className="rounded-full border border-line object-cover" />
        <div>
          <h2 className="text-2xl font-bold">{business.nameTh}</h2>
          <p className="text-ink-dim">อยู่{business.province} รับงานเองทุกชิ้น</p>
          <p className="mt-3">โทร <a href={business.phoneHref} className="font-semibold text-accent underline">{business.phoneDisplay}</a></p>
          <p>LINE <span className="font-semibold">{business.lineId}</span></p>
          {business.testimonial ? <blockquote className="mt-4 border-l-4 border-accent pl-4 italic">{business.testimonial}</blockquote> : null}
        </div>
      </Container>
    </section>
  );
}
```

`src/components/home/FreeCheck.tsx` (spec §4.8: a free offer with real value):

```tsx
import Link from "next/link";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { lineMessageUrl } from "@/lib/line-links";

export function FreeCheck() {
  return (
    <section id="free-check" className="py-16">
      <Container className="rounded-2xl bg-ink px-6 py-12 text-background sm:px-10">
        <h2 className="text-2xl font-bold sm:text-3xl">ส่งชื่อคลินิกมา ผมเช็กอันดับ Google และความเร็วเว็บให้ฟรี</h2>
        <p className="mt-3 text-lg opacity-90">ตอบภายใน 1 วัน ไม่มีค่าใช้จ่าย ไม่ต้องจ้างต่อ</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <LineButton location="free-check" size="lg" href={lineMessageUrl("ขอเช็กอันดับ Google ฟรี ชื่อคลินิก/ร้าน: ")}>
            ส่งชื่อทาง LINE
          </LineButton>
          <Link href="/contact" className="font-semibold underline underline-offset-4">หรือกรอกฟอร์ม</Link>
        </div>
      </Container>
    </section>
  );
}
```

Replace `src/app/(sales)/page.tsx`:

```tsx
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { FreeCheck } from "@/components/home/FreeCheck";
import { Hero } from "@/components/home/Hero";
import { Problems } from "@/components/home/Problems";
import { Process } from "@/components/home/Process";
import { StartingPrices } from "@/components/home/StartingPrices";
import { Trust } from "@/components/home/Trust";
import { WhyMe } from "@/components/home/WhyMe";

export default function Home() {
  return (
    <>
      <Hero />
      <Problems />
      <FeaturedWork />
      <StartingPrices />
      <Process />
      <WhyMe />
      <Trust />
      <FreeCheck />
    </>
  );
}
```

- [ ] **Step 4: Run the checks**

Run: `npm run lint && npm run typecheck && npm run e2e -- e2e/sales.spec.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "Build the Thai sales home page"
```

---

### Task 6: Work index and case pages

**Files:**
- Create: `src/app/(sales)/work/page.tsx`, `src/app/(sales)/work/[slug]/page.tsx`, `src/components/work/CaseGallery.tsx`, `src/components/work/MetricList.tsx`
- Modify: `e2e/sales.spec.ts`

**Interfaces:**
- Consumes: `publishedCases`, `getCase`, `CaseCard`, `Lightbox` from `@/components/ui/Lightbox`. Read its props first; it is reused as is and inherits the light tokens.

- [ ] **Step 1: Write the failing e2e test**

```ts
test("every published case page follows the spec §5 structure", async ({ page }) => {
  await page.goto("/work");
  const links = await page.locator("main a[href^='/work/']").evaluateAll((els) => els.map((el) => el.getAttribute("href")));
  expect(links.length).toBeGreaterThanOrEqual(4);

  for (const href of links) {
    await page.goto(href!);
    for (const heading of ["ธุรกิจ", "ปัญหาก่อนทำ", "สิ่งที่ทำ", "ผลลัพธ์"]) {
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    }
    expect(await page.locator("main figure img").count()).toBeGreaterThanOrEqual(3);
    await expect(page.locator('main a[data-umami-event="line-click"]').first()).toBeVisible();
  }
});

test("demo case says it is a demo and offers the demo", async ({ page }) => {
  await page.goto("/work/clinic-booking-system");
  await expect(page.getByText("ระบบตัวอย่าง").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "ขอลองเดโม ทาง LINE" })).toBeVisible();
});

test("unknown case slug is a 404", async ({ request }) => {
  expect((await request.get("/work/nope")).status()).toBe(404);
});
```

- [ ] **Step 2: Run it and check that it fails**

Run: `npm run e2e -- e2e/sales.spec.ts`
Expected: FAIL. `/work` returns 404.

- [ ] **Step 3: Implement the pages**

`src/app/(sales)/work/page.tsx`:

```tsx
import type { Metadata } from "next";
import { Container } from "@/components/site/Container";
import { CaseCard } from "@/components/work/CaseCard";
import { publishedCases } from "@/data/cases";

export const metadata: Metadata = {
  title: "ผลงานรับทำเว็บและระบบ คลินิก เต็นท์รถ ร้านค้าออนไลน์",
  description: "ผลงานเว็บไซต์และระบบที่ทำให้คลินิกทันตกรรม เต็นท์รถมือสอง และร้านค้าออนไลน์ พร้อมภาพหน้าบ้านและหลังบ้าน",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const cases = [...publishedCases].sort((a, b) => (a.featured || 99) - (b.featured || 99));
  return (
    <Container className="py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">ผลงาน</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {cases.map((study, index) => <CaseCard key={study.slug} study={study} priority={index < 2} />)}
      </div>
    </Container>
  );
}
```

`src/components/work/MetricList.tsx`:

```tsx
import type { CaseMetric } from "@/data/cases";

export function MetricList({ metrics }: { metrics: CaseMetric[] }) {
  if (metrics.length === 0) return null;
  return (
    <dl className="mt-4 grid gap-3 sm:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-lg border border-line bg-surface p-4">
          <dt className="text-sm text-ink-dim">{metric.label}</dt>
          <dd className="text-2xl font-bold">{metric.value}</dd>
          <dd className="mt-1 text-xs text-ink-faint">ที่มา: {metric.source}</dd>
        </div>
      ))}
    </dl>
  );
}
```

`src/components/work/CaseGallery.tsx`. It is a client component because it opens the existing `Lightbox` (`{ open, onClose, src, alt, caption? }`). `Lightbox` imports `motion`, so this is the only sales page that ships it. That is acceptable on case pages, but check the result in Task 10's Lighthouse run.

```tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import type { CaseImage } from "@/data/cases";

export function CaseGallery({ images }: { images: CaseImage[] }) {
  const [zoomed, setZoomed] = useState<CaseImage | null>(null);
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {images.map((image) => (
          <figure key={image.src}>
            <button type="button" onClick={() => setZoomed(image)} className="relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-panel" aria-label={`ขยายรูป ${image.alt}`}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 480px" className="object-contain" />
            </button>
            <figcaption className="mt-2 text-sm text-ink-dim">
              <span className="mr-2 rounded bg-panel-2 px-1.5 py-0.5 text-xs">{image.side === "back" ? "หลังบ้าน" : "หน้าบ้าน"}</span>
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <Lightbox
        open={zoomed !== null}
        src={zoomed?.src ?? null}
        alt={zoomed?.alt ?? ""}
        caption={zoomed?.caption}
        onClose={() => setZoomed(null)}
      />
    </>
  );
}
```

`src/app/(sales)/work/[slug]/page.tsx`:

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { CaseGallery } from "@/components/work/CaseGallery";
import { MetricList } from "@/components/work/MetricList";
import { getCase, publishedCases } from "@/data/cases";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedCases.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const study = getCase((await params).slug);
  if (!study) return {};
  return { title: study.seo.title, description: study.seo.description, alternates: { canonical: `/work/${study.slug}` } };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCase((await params).slug);
  if (!study) notFound();

  return (
    <Container className="py-14">
      <p className="text-sm text-ink-faint">{study.kind === "demo" ? "ระบบตัวอย่าง พร้อมติดตั้ง" : "ผลงานลูกค้า"}</p>
      <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{study.title}</h1>

      <h2 className="mt-10 text-xl font-bold">ธุรกิจ</h2>
      <p className="mt-2">
        {[study.business.clientName, study.business.type, study.business.province].filter(Boolean).join(" · ")}
      </p>

      <h2 className="mt-8 text-xl font-bold">ปัญหาก่อนทำ</h2>
      <p className="mt-2 text-ink-dim">{study.problem}</p>

      <h2 className="mt-8 text-xl font-bold">สิ่งที่ทำ</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">{study.work.map((item) => <li key={item}>{item}</li>)}</ul>

      <h2 className="mt-8 text-xl font-bold">ผลลัพธ์</h2>
      <p className="mt-2">{study.result}</p>
      <MetricList metrics={study.metrics} />

      <div className="mt-10"><CaseGallery images={study.images} /></div>

      {study.video ? (
        <div className="mt-10 aspect-video overflow-hidden rounded-lg">
          <iframe src={study.video} title={`วิดีโอสาธิต ${study.cardTitle}`} loading="lazy" allowFullScreen className="size-full" />
        </div>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-3">
        {study.demo ? <LineButton location={`case-demo:${study.slug}`} href={study.demo.href}>{study.demo.label}</LineButton> : null}
        <LineButton location={`case:${study.slug}`} />
      </div>
    </Container>
  );
}
```

- [ ] **Step 4: Run the checks**

Run: `npm run lint && npm run typecheck && npm run e2e -- e2e/sales.spec.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "Add the work index and case-study pages"
```

---

### Task 7: Services and pricing pages

**Files:**
- Create: `src/app/(sales)/services/page.tsx`, `src/app/(sales)/pricing/page.tsx`, `src/components/pricing/PriceTable.tsx`, `src/components/pricing/FaqList.tsx`
- Modify: `e2e/sales.spec.ts`

**Interfaces:**
- Consumes: `services`, `priceRows`, `tiers`, `tierLabels`, `recommendedTier`, `tierIncludes`, `maintenancePlans`, `clinicSubscription`, `clinicBundle`, `pricingTerms`, `faqs`, `getPriceRow`, `formatBaht`, `getCase`, `JsonLd`.

- [ ] **Step 1: Write the failing e2e test**

```ts
test("pricing shows the full table, terms and FAQ schema", async ({ page }) => {
  await page.goto("/pricing");
  const table = page.getByRole("table");
  for (const value of ["30,000", "70,000", "150,000+", "600,000+"]) await expect(table).toContainText(value);
  await expect(page.getByText("แนะนำ").first()).toBeVisible();
  for (const term of ["มัดจำ 40% เริ่มงาน", "รับประกัน 90 วัน", "รับงานพร้อมกันไม่เกิน 2 โปรเจกต์"]) await expect(page.getByText(term)).toBeVisible();
  await expect(page.locator('script[type="application/ld+json"]', { hasText: "FAQPage" })).toHaveCount(1);
});

test("services has one anchored section per keyword with a price", async ({ page }) => {
  await page.goto("/services");
  for (const id of ["clinic-website", "booking-system", "back-office", "line-bot", "mobile-app"]) {
    await expect(page.locator(`#${id} h2`)).toBeVisible();
    await expect(page.locator(`#${id}`)).toContainText("เริ่มต้น");
  }
});
```

- [ ] **Step 2: Run it and check that it fails**

Run: `npm run e2e -- e2e/sales.spec.ts`
Expected: FAIL. Both routes return 404.

- [ ] **Step 3: Implement**

`src/components/pricing/PriceTable.tsx`. It must scroll horizontally *inside* its wrapper so the page itself never scrolls sideways (spec §10):

```tsx
import { formatBaht, priceRows, recommendedTier, tierLabels, tiers } from "@/data/pricing";

export function PriceTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-surface">
      <table className="w-full min-w-[34rem] text-left">
        <caption className="sr-only">ราคาแพ็กเกจแยกตามบริการ หน่วยบาท</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="p-4">บริการ</th>
            {tiers.map((tier) => (
              <th key={tier} scope="col" className="p-4">
                {tierLabels[tier]}
                {tier === recommendedTier ? <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs text-surface">แนะนำ</span> : null}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {priceRows.map((row) => (
            <tr key={row.id} className="border-b border-line last:border-0">
              <th scope="row" className="p-4 font-semibold">{row.label}</th>
              {tiers.map((tier) => (
                <td key={tier} className={tier === recommendedTier ? "bg-panel p-4 font-bold" : "p-4"}>
                  {formatBaht(row.prices[tier])}{tier === "pro" ? "+" : ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

`src/components/pricing/FaqList.tsx`:

```tsx
import { faqs } from "@/data/faq";

export function FaqList() {
  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-surface">
      {faqs.map((item) => (
        <details key={item.q} className="group p-5">
          <summary className="cursor-pointer list-none font-semibold">{item.q}</summary>
          <p className="mt-3 text-ink-dim">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
```

`src/app/(sales)/pricing/page.tsx`:

```tsx
import type { Metadata } from "next";
import { FaqList } from "@/components/pricing/FaqList";
import { PriceTable } from "@/components/pricing/PriceTable";
import { Container } from "@/components/site/Container";
import { JsonLd } from "@/components/site/JsonLd";
import { LineButton } from "@/components/site/LineButton";
import { faqs } from "@/data/faq";
import { clinicBundle, clinicSubscription, formatBaht, maintenancePlans, pricingTerms } from "@/data/pricing";

export const metadata: Metadata = {
  title: "ราคารับทำเว็บไซต์และระบบนัดหมายคลินิก เริ่มต้น 30,000 บาท",
  description: "ตารางราคารับทำเว็บไซต์ ร้านค้าออนไลน์ ระบบหลังบ้าน ระบบนัดหมายคลินิก บอท LINE และแอปมือถือ พร้อมค่าดูแลรายเดือนและเงื่อนไขชัดเจน",
  alternates: { canonical: "/pricing" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

export default function PricingPage() {
  return (
    <Container className="py-14">
      <JsonLd data={faqJsonLd} />
      <h1 className="text-3xl font-bold sm:text-4xl">ราคาแพ็กเกจ</h1>
      <p className="mt-3 text-ink-dim">ราคาเป็นบาท ยังไม่รวม VAT</p>
      <div className="mt-8"><PriceTable /></div>

      <section className="mt-10 rounded-xl border-2 border-accent bg-surface p-6">
        <h2 className="text-xl font-bold">แพ็กเกจรวมสำหรับคลินิก: เว็บ + ระบบนัดหมาย + LINE อัตโนมัติ</h2>
        <p className="mt-2">{formatBaht(clinicBundle.from)}-{formatBaht(clinicBundle.to)} บาท พร้อมนัดเจอหน้ากันที่โคราช</p>
        <p className="mt-2 text-ink-dim">
          หรือจ่ายแบบรายเดือนสำหรับระบบคลินิก ค่าติดตั้ง {formatBaht(clinicSubscription.setup)} บาท และเดือนละ {formatBaht(clinicSubscription.monthly)} บาท
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">ค่าดูแลรายเดือน</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {maintenancePlans.map((plan) => (
            <li key={plan.name} className="rounded-xl border border-line bg-surface p-5">
              <p className="font-semibold">{plan.name}</p>
              <p className="text-2xl font-bold">{formatBaht(plan.monthly)} <span className="text-base font-normal">บาท/เดือน</span></p>
              {plan.includes.length ? <ul className="mt-2 list-disc pl-5 text-sm text-ink-dim">{plan.includes.map((line) => <li key={line}>{line}</li>)}</ul> : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">เงื่อนไข</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6">{pricingTerms.map((term) => <li key={term}>{term}</li>)}</ul>
      </section>

      {/* Playbook §6.3: say who this is not for. */}
      <section className="mt-10 rounded-xl bg-panel p-6">
        <h2 className="text-xl font-bold">งานแบบไหนที่ผมไม่ใช่คนที่เหมาะ</h2>
        <p className="mt-2 text-ink-dim">
          ถ้างบต่ำกว่า 30,000 บาท หรือต้องการคนยิงแอด Facebook ผมไม่รับ และจะบอกตรงๆ แทนการรับแล้วทำได้ไม่ดี
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">คำถามที่เจอบ่อย</h2>
        <div className="mt-4"><FaqList /></div>
      </section>

      <div className="mt-10"><LineButton location="pricing" size="lg">ทัก LINE ขอใบเสนอราคา</LineButton></div>
    </Container>
  );
}
```

If `tierIncludes` has entries (I-10), render them under the table as one `<details>` per service. If it is empty, render nothing extra; the LINE button covers "ask for details".

`src/app/(sales)/services/page.tsx`:

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { getCase } from "@/data/cases";
import { formatBaht, getPriceRow } from "@/data/pricing";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "รับทำเว็บไซต์ โคราช ระบบนัดหมายคลินิก และระบบหลังบ้าน",
  description: "รับทำเว็บคลินิก ระบบนัดหมายและจองคิวผ่าน LINE ระบบหลังบ้าน บอท LINE รับออเดอร์ และแอปมือถือ สำหรับคลินิกและร้านค้าในโคราช",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <Container className="py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">บริการ</h1>
      <p className="mt-3 text-ink-dim">ผมไม่รับยิงแอด ทำเฉพาะเว็บ ระบบ และ SEO ที่ทำได้ดี</p>
      {services.map((service) => {
        const proofs = service.proofSlugs.map(getCase).filter((study) => study !== undefined);
        return (
          <section key={service.id} id={service.id} className="mt-12 scroll-mt-24 border-t border-line pt-10">
            <h2 className="text-2xl font-bold">{service.heading}</h2>
            <p className="mt-3 text-lg">{service.lead}</p>
            <ul className="mt-4 list-disc space-y-1 pl-6">{service.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            {service.note ? <p className="mt-4 rounded-lg bg-panel p-4 text-ink-dim">{service.note}</p> : null}
            <p className="mt-4 font-bold">เริ่มต้น {formatBaht(getPriceRow(service.priceFrom).prices.starter)} บาท</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {proofs.map((study) => (
                <Link key={study.slug} href={`/work/${study.slug}`} className="font-semibold text-accent underline underline-offset-4">{study.linkText}</Link>
              ))}
              <LineButton location={`service:${service.id}`} />
            </div>
          </section>
        );
      })}
    </Container>
  );
}
```

- [ ] **Step 4: Run the checks**

Run: `npm run lint && npm run typecheck && npm run e2e -- e2e/sales.spec.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "Add the services and pricing pages"
```

---

### Task 8: Contact page, and form notifications sent to LINE

**Files:**
- Create: `src/lib/lead.ts`, `src/lib/lead.test.ts`, `src/lib/notify/line.ts`, `src/lib/notify/line.test.ts`, `src/lib/notify/email.ts`, `src/app/api/contact/route.test.ts`, `src/components/contact/LeadForm.tsx`, `src/app/(sales)/contact/page.tsx`
- Modify: `src/app/api/contact/route.ts`, `.env.example`, `e2e/sales.spec.ts`
- Delete: nothing. The old `src/components/cv/Contact.tsx` stays for `/cv`. Check that it still works against the new API: it sends `email`, which the new schema accepts as `contact`. See Step 3.

**Interfaces:**
- Produces:
  - `type Lead = { name: string; contact: string; business: string; message: string }`
  - `parseLead(body: unknown): { ok: true; lead: Lead } | { ok: false; error: string }`
  - `formatLeadText(lead: Lead): string`
  - `type NotifyResult = "sent" | "not_configured" | "failed"`
  - `pushToOwner(text: string, env?: Env, fetchImpl?: typeof fetch): Promise<NotifyResult>`
  - `sendLeadEmail(lead: Lead, env?: Env, fetchImpl?: typeof fetch): Promise<NotifyResult>`
  - `type Env = Record<string, string | undefined>`

- [ ] **Step 1: Write the failing unit tests**

`src/lib/lead.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { formatLeadText, parseLead } from "./lead";

describe("parseLead", () => {
  it("accepts the minimum: a name and one way to reach them (playbook §9)", () => {
    expect(parseLead({ name: "หมอเอ", contact: "0812345678" })).toEqual({
      ok: true,
      lead: { name: "หมอเอ", contact: "0812345678", business: "", message: "" },
    });
  });

  it("keeps the legacy /cv form working, which sends `email`", () => {
    const result = parseLead({ name: "HR", email: "hr@example.com", message: "Hello there, a role for you" });
    expect(result.ok && result.lead.contact).toBe("hr@example.com");
  });

  it("rejects a missing name or contact in Thai", () => {
    expect(parseLead({ name: "", contact: "0812345678" })).toEqual({ ok: false, error: "กรุณากรอกชื่อ" });
    expect(parseLead({ name: "หมอเอ", contact: "" })).toEqual({ ok: false, error: "กรุณากรอกเบอร์โทร LINE ID หรืออีเมล" });
  });

  it("caps field lengths", () => {
    expect(parseLead({ name: "ก".repeat(101), contact: "x" }).ok).toBe(false);
    expect(parseLead({ name: "หมอเอ", contact: "081", message: "ก".repeat(2001) }).ok).toBe(false);
  });
});

describe("formatLeadText", () => {
  it("fits in one LINE notification with the essentials first", () => {
    const text = formatLeadText({ name: "หมอเอ", contact: "0812345678", business: "คลินิก A", message: "" });
    expect(text.split("\n")[0]).toBe("มีคนกรอกฟอร์มจากเว็บ");
    expect(text).toContain("ชื่อ: หมอเอ");
    expect(text).toContain("ติดต่อ: 0812345678");
    expect(text).toContain("ธุรกิจ/เว็บ: คลินิก A");
    expect(text).not.toContain("ข้อความ:");
  });
});
```

`src/lib/notify/line.test.ts`:

```ts
import { describe, expect, it, vi } from "vitest";
import { pushToOwner } from "./line";

const env = { LINE_CHANNEL_ACCESS_TOKEN: "token", LINE_OWNER_USER_ID: "U123" };

describe("pushToOwner", () => {
  it("is not_configured without both env vars, and does not call LINE", async () => {
    const fetchImpl = vi.fn();
    expect(await pushToOwner("hi", {}, fetchImpl)).toBe("not_configured");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("pushes a text message to the owner", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    expect(await pushToOwner("hi", env, fetchImpl)).toBe("sent");
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://api.line.me/v2/bot/message/push");
    expect(init.headers.Authorization).toBe("Bearer token");
    expect(JSON.parse(init.body)).toEqual({ to: "U123", messages: [{ type: "text", text: "hi" }] });
  });

  it("reports failure instead of throwing", async () => {
    expect(await pushToOwner("hi", env, vi.fn().mockResolvedValue(new Response("", { status: 400 })))).toBe("failed");
    expect(await pushToOwner("hi", env, vi.fn().mockRejectedValue(new Error("down")))).toBe("failed");
  });
});
```

`src/app/api/contact/route.test.ts`:

```ts
import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

let ip = 0;
const post = (body: unknown) =>
  POST(new Request("http://x/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${++ip}` },
    body: JSON.stringify(body),
  }));

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("POST /api/contact", () => {
  it("returns 503 not_configured when no channel is set up", async () => {
    vi.stubEnv("LINE_CHANNEL_ACCESS_TOKEN", "");
    vi.stubEnv("RESEND_API_KEY", "");
    const response = await post({ name: "หมอเอ", contact: "0812345678" });
    expect(response.status).toBe(503);
    expect((await response.json()).code).toBe("not_configured");
  });

  it("succeeds when LINE delivers even if email is not configured", async () => {
    vi.stubEnv("LINE_CHANNEL_ACCESS_TOKEN", "t");
    vi.stubEnv("LINE_OWNER_USER_ID", "U1");
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 200 })));
    expect((await post({ name: "หมอเอ", contact: "0812345678" })).status).toBe(200);
  });

  it("returns 502 when every configured channel fails", async () => {
    vi.stubEnv("LINE_CHANNEL_ACCESS_TOKEN", "t");
    vi.stubEnv("LINE_OWNER_USER_ID", "U1");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
    expect((await post({ name: "หมอเอ", contact: "0812345678" })).status).toBe(502);
  });

  it("silently accepts honeypot submissions", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    expect((await post({ name: "bot", contact: "x", company: "spam" })).status).toBe(200);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: Run them and check that they fail**

Run: `npm test`
Expected: FAIL. The modules are not found, and the route still requires `email`.

- [ ] **Step 3: Implement**

`src/lib/lead.ts`:

```ts
export type Lead = { name: string; contact: string; business: string; message: string };

const field = (body: Record<string, unknown>, key: string) => String(body[key] ?? "").trim();

export function parseLead(body: unknown): { ok: true; lead: Lead } | { ok: false; error: string } {
  const record = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const name = field(record, "name");
  // `email` is what the /cv form still sends; accept it as the contact channel.
  const contact = field(record, "contact") || field(record, "email");
  const business = field(record, "business");
  const message = field(record, "message");

  if (name.length < 1 || name.length > 100) return { ok: false, error: "กรุณากรอกชื่อ" };
  if (contact.length < 1 || contact.length > 200) return { ok: false, error: "กรุณากรอกเบอร์โทร LINE ID หรืออีเมล" };
  if (business.length > 200) return { ok: false, error: "ชื่อธุรกิจยาวเกินไป" };
  if (message.length > 2000) return { ok: false, error: "ข้อความยาวเกิน 2,000 ตัวอักษร" };
  return { ok: true, lead: { name, contact, business, message } };
}

export function formatLeadText(lead: Lead): string {
  return [
    "มีคนกรอกฟอร์มจากเว็บ",
    `ชื่อ: ${lead.name}`,
    `ติดต่อ: ${lead.contact}`,
    lead.business ? `ธุรกิจ/เว็บ: ${lead.business}` : "",
    lead.message ? `ข้อความ: ${lead.message}` : "",
  ].filter(Boolean).join("\n");
}
```

`src/lib/notify/line.ts`. It follows the proven pattern in `C:\thanapon\auto_messenger\server\src\notify.ts:20-29`: swallow errors so a LINE outage never loses the lead's other channel.

```ts
export type NotifyResult = "sent" | "not_configured" | "failed";
export type Env = Record<string, string | undefined>;

const PUSH_URL = "https://api.line.me/v2/bot/message/push";

/**
 * Push to the owner's own LINE via the OA's Messaging API. LINE Notify was
 * shut down in 2025, so this is the supported way. The 4s timeout keeps the
 * whole request inside spec §10's "notification within 5 seconds".
 */
export async function pushToOwner(text: string, env: Env = process.env, fetchImpl: typeof fetch = fetch): Promise<NotifyResult> {
  const token = env.LINE_CHANNEL_ACCESS_TOKEN;
  const to = env.LINE_OWNER_USER_ID;
  if (!token || !to) return "not_configured";

  try {
    const response = await fetchImpl(PUSH_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ to, messages: [{ type: "text", text: text.slice(0, 5000) }] }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      console.error("LINE push rejected", response.status);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("LINE push failed", error);
    return "failed";
  }
}
```

`src/lib/notify/email.ts`. Move the Resend call out of the current route unchanged, except for the input shape:

```ts
import { business } from "@/data/business";
import type { Lead } from "@/lib/lead";
import { formatLeadText } from "@/lib/lead";
import type { Env, NotifyResult } from "./line";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendLeadEmail(lead: Lead, env: Env = process.env, fetchImpl: typeof fetch = fetch): Promise<NotifyResult> {
  const apiKey = env.RESEND_API_KEY;
  const from = env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return "not_configured";

  try {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [env.CONTACT_TO_EMAIL ?? business.email],
        ...(EMAIL_PATTERN.test(lead.contact) ? { reply_to: lead.contact } : {}),
        subject: `ฟอร์มจากเว็บ: ${lead.name}`,
        text: formatLeadText(lead),
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      // Never surface the provider's body: it can contain the key id.
      console.error("Resend rejected the message", response.status);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("Resend failed", error);
    return "failed";
  }
}
```

Rewrite `src/app/api/contact/route.ts`. Keep the existing `rateLimited()` and its comment exactly as they are, and replace everything from `const EMAIL_PATTERN` down:

```ts
import { NextResponse } from "next/server";
import { formatLeadText, parseLead } from "@/lib/lead";
import { sendLeadEmail } from "@/lib/notify/email";
import { pushToOwner } from "@/lib/notify/line";

// … MAX_PER_WINDOW, WINDOW_MS, hits, rateLimited() unchanged …

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  // Bots fill every field they find; humans never see this one.
  if (String((body as Record<string, unknown>)?.company ?? "").trim()) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const parsed = parseLead(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "ส่งถี่เกินไป ลองใหม่ภายหลัง หรือทัก LINE แทน" }, { status: 429 });
  }

  // LINE is the channel the owner actually watches (spec §7); email is the
  // backup. The lead counts as delivered if either one lands.
  const results = await Promise.all([pushToOwner(formatLeadText(parsed.lead)), sendLeadEmail(parsed.lead)]);

  if (results.includes("sent")) return NextResponse.json({ ok: true }, { status: 200 });
  if (results.every((result) => result === "not_configured")) {
    return NextResponse.json({ code: "not_configured", error: "ยังไม่ได้ตั้งค่าการส่งข้อความ" }, { status: 503 });
  }
  return NextResponse.json({ error: "ส่งไม่สำเร็จ ลองทัก LINE แทน" }, { status: 502 });
}
```

Add this to `.env.example`:

```
# Form notifications pushed to your own LINE (spec §7). From LINE Developers →
# your OA's Messaging API channel: a long-lived channel access token, and
# "Your user ID" under Basic settings. The OA must be added as a friend.
LINE_CHANNEL_ACCESS_TOKEN=
LINE_OWNER_USER_ID=

# Umami Cloud website id (analytics: only line-click and contact-submit).
NEXT_PUBLIC_UMAMI_WEBSITE_ID=
```

Also change `NEXT_PUBLIC_SITE_URL` in `.env.example` to the I-2 domain.

- [ ] **Step 4: Run the unit tests**

Run: `npm test`
Expected: PASS.

- [ ] **Step 5: Build the form and the page**

`src/components/contact/LeadForm.tsx`. It asks for the minimum (playbook §9). On success it fires the second tracked event:

```tsx
"use client";

import { useState } from "react";
import { LineButton } from "@/components/site/LineButton";

type Status = "idle" | "sending" | "sent" | "error" | "unconfigured";

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await response.json().catch(() => ({}));
      if (response.ok) {
        window.umami?.track("contact-submit");
        setStatus("sent");
      } else if (json.code === "not_configured") {
        setStatus("unconfigured");
      } else {
        setError(json.error ?? "ส่งไม่สำเร็จ");
        setStatus("error");
      }
    } catch {
      setError("เชื่อมต่อไม่ได้");
      setStatus("error");
    }
  }

  if (status === "sent") return <p role="status" className="rounded-lg bg-panel p-5 font-semibold">ได้รับข้อความแล้ว ผมจะติดต่อกลับภายใน 1 วัน</p>;
  if (status === "unconfigured") return <div role="status" className="space-y-3"><p>ฟอร์มยังใช้ไม่ได้ชั่วคราว ทัก LINE แทนได้เลย</p><LineButton location="form-fallback" /></div>;

  const input = "mt-1 block w-full rounded-lg border border-line bg-surface px-4 py-3 text-base";
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <label className="block">ชื่อ<input name="name" required autoComplete="name" className={input} /></label>
      <label className="block">เบอร์โทร LINE ID หรืออีเมล<input name="contact" required className={input} /></label>
      <label className="block">ชื่อคลินิก ร้าน หรือเว็บไซต์ (ถ้ามี)<input name="business" className={input} /></label>
      <label className="block">อยากให้ช่วยเรื่องอะไร (ถ้ามี)<textarea name="message" rows={4} className={input} /></label>
      {/* Honeypot: visually hidden, skipped by keyboard and screen readers. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {status === "error" ? <p role="alert" className="text-red-700">{error}</p> : null}
      <button type="submit" disabled={status === "sending"} className="min-h-12 rounded-full bg-ink px-6 font-bold text-background disabled:opacity-60">
        {status === "sending" ? "กำลังส่ง…" : "ส่งข้อความ"}
      </button>
    </form>
  );
}
```

`src/app/(sales)/contact/page.tsx`:

```tsx
import type { Metadata } from "next";
import { LeadForm } from "@/components/contact/LeadForm";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "ติดต่อรับทำเว็บคลินิก โคราช ทัก LINE หรือโทร",
  description: `ทัก LINE ${business.lineId} หรือโทร ${business.phoneDisplay} ตอบเองภายใน ${business.replyWithin} ในเวลา ${business.hours}`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="grid gap-12 py-14 md:grid-cols-2">
      <div>
        <h1 className="text-3xl font-bold sm:text-4xl">ติดต่อ</h1>
        <p className="mt-3 text-lg">ทาง LINE เร็วที่สุด ผมตอบเองภายใน {business.replyWithin} ในเวลา {business.hours}</p>
        <LineButton location="contact" size="lg" className="mt-6" />
        <dl className="mt-8 space-y-2">
          <div><dt className="inline font-semibold">LINE: </dt><dd className="inline">{business.lineId}</dd></div>
          <div><dt className="inline font-semibold">โทร: </dt><dd className="inline"><a href={business.phoneHref} className="text-accent underline">{business.phoneDisplay}</a></dd></div>
          <div><dt className="inline font-semibold">อีเมล: </dt><dd className="inline"><a href={`mailto:${business.email}`} className="text-accent underline">{business.email}</a></dd></div>
          <div><dt className="inline font-semibold">อยู่ที่: </dt><dd className="inline">{business.province} นัดเจอได้</dd></div>
        </dl>
      </div>
      <div>
        <h2 className="text-xl font-bold">หรือฝากข้อความไว้</h2>
        <div className="mt-4"><LeadForm /></div>
      </div>
    </Container>
  );
}
```

- [ ] **Step 6: E2E test for the form**

Add to `e2e/sales.spec.ts`. It mocks the API, so no real LINE message is sent:

```ts
test("contact form submits and confirms", async ({ page }) => {
  await page.route("**/api/contact", (route) => route.fulfill({ status: 200, json: { ok: true } }));
  await page.goto("/contact");
  await page.getByLabel("ชื่อ", { exact: true }).fill("หมอเอ");
  await page.getByLabel("เบอร์โทร LINE ID หรืออีเมล").fill("0812345678");
  await page.getByRole("button", { name: "ส่งข้อความ" }).click();
  await expect(page.getByRole("status")).toContainText("ได้รับข้อความแล้ว");
});
```

Run: `npm run lint && npm run typecheck && npm test && npm run e2e`
Expected: all PASS, including `e2e/cv.spec.ts`. Also submit the `/cv` contact form once by hand against `npm run dev` with no env set, and check that it still shows its mailto fallback on 503.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "Add the contact page and push form leads to the owner's LINE"
```

---

### Task 9: SEO wiring: Thai OG images, sitemap, robots, JSON-LD

**Files:**
- Create: `src/lib/og.tsx`, `src/app/(sales)/opengraph-image.tsx`, `src/app/(sales)/work/[slug]/opengraph-image.tsx`, `src/app/sitemap.test.ts`
- Modify: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/(sales)/layout.tsx`, `package.json` (dependency `@fontsource/noto-sans-thai`)

**Interfaces:**
- Consumes: `publishedCases`, `getCase`, `priceRangeLabel`, `business`.
- Produces: `renderOgCard({ eyebrow: string; title: string; footer: string }): Promise<ImageResponse>`

- [ ] **Step 1: Write the failing sitemap and robots test**

`src/app/sitemap.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { publishedCases } from "@/data/cases";
import robots from "./robots";
import sitemap from "./sitemap";

describe("sitemap and robots", () => {
  it("lists every sales page and published case, and never /cv", () => {
    const urls = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(urls).toEqual(expect.arrayContaining(["/", "/services", "/work", "/pricing", "/contact", ...publishedCases.map((c) => `/work/${c.slug}`)]));
    expect(urls.some((path) => path.startsWith("/cv"))).toBe(false);
  });

  it("does not block /cv (so its noindex is seen) or AI crawlers (spec §14)", () => {
    const rules = [robots().rules].flat();
    const disallowed = rules.flatMap((rule) => [rule.disallow ?? []].flat());
    expect(disallowed).toEqual(["/api/"]);
    expect(rules.every((rule) => rule.userAgent === "*")).toBe(true);
  });
});
```

Run: `npm test -- src/app/sitemap.test.ts`
Expected: FAIL. The sitemap only has `/`.

- [ ] **Step 2: Implement the sitemap. `robots.ts` already passes, so leave it as is and only update its comment.**

`src/app/sitemap.ts`:

```ts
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
```

The test uses `new URL(entry.url).pathname`, so the root entry `siteUrl` gives `/`. Change the `robots.ts` comment to say `/cv` is intentionally *not* disallowed, and why (see the cv layout comment).

Run: `npm test -- src/app/sitemap.test.ts`
Expected: PASS.

- [ ] **Step 3: Thai OG card**

```bash
npm i @fontsource/noto-sans-thai
ls node_modules/@fontsource/noto-sans-thai/files | grep -E "(thai|latin)-700-normal\.woff$"
```

Expected: `noto-sans-thai-latin-700-normal.woff` and `noto-sans-thai-thai-700-normal.woff`. Satori reads WOFF but not WOFF2. If the names differ, use the ones printed.

`src/lib/og.tsx`:

```tsx
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Read from node_modules at build time: the cards are prerendered, so this
// never hits the network (the reason the old card avoided custom fonts).
const fontDir = join(process.cwd(), "node_modules/@fontsource/noto-sans-thai/files");
const fonts = () =>
  Promise.all(
    ["thai", "latin"].map(async (subset) => ({
      name: "Noto Sans Thai",
      data: await readFile(join(fontDir, `noto-sans-thai-${subset}-700-normal.woff`)),
      weight: 700 as const,
      style: "normal" as const,
    })),
  );

export async function renderOgCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#fbfaf7", fontFamily: "Noto Sans Thai" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#0f5f73" }}>{eyebrow}</div>
        <div style={{ display: "flex", fontSize: 64, lineHeight: 1.3, color: "#16181d" }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#4a505c" }}>
          <div style={{ display: "flex", background: "#06c755", color: "#032b12", borderRadius: 999, padding: "10px 28px" }}>LINE</div>
          {footer}
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
```

`src/app/(sales)/opengraph-image.tsx`:

```tsx
import { business } from "@/data/business";
import { ogSize, renderOgCard } from "@/lib/og";

export const alt = "ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: `รับทำเว็บและระบบ · ${business.city}`,
    title: "ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า",
    footer: `${business.lineId} · ${business.phoneDisplay}`,
  });
}
```

`src/app/(sales)/work/[slug]/opengraph-image.tsx`:

```tsx
import { getCase, publishedCases } from "@/data/cases";
import { business } from "@/data/business";
import { ogSize, renderOgCard } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "ผลงาน";

export function generateStaticParams() {
  return publishedCases.map((study) => ({ slug: study.slug }));
}

export default async function CaseOg({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCase((await params).slug);
  return renderOgCard({
    eyebrow: `ผลงาน · ${study?.business.type ?? ""}`,
    title: study?.cardTitle ?? "ผลงาน",
    footer: study?.cardResult ?? business.lineId,
  });
}
```

- [ ] **Step 4: Add `priceRange` to the business JSON-LD**

In `src/app/(sales)/layout.tsx`, import `priceRangeLabel` from `@/data/pricing` and add `priceRange: priceRangeLabel()` to `businessJsonLd`.

- [ ] **Step 5: E2E checks for meta tags**

Add to `e2e/sales.spec.ts`:

```ts
const SALES_ROUTES = ["/", "/services", "/work", "/pricing", "/contact", "/work/dental-clinic-website"];

for (const route of SALES_ROUTES) {
  test(`${route} has Thai title, description, canonical and an OG image`, async ({ page, request }) => {
    await page.goto(route);
    expect(await page.title()).toMatch(/[\u0E00-\u0E7F]/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /[\u0E00-\u0E7F]/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /.+/);
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toBeTruthy();
    const image = await request.get(new URL(og!).pathname);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toBe("image/png");
  });
}
```

Run: `npm run lint && npm run typecheck && npm test && npm run e2e`
Expected: PASS. Open `http://localhost:3100/opengraph-image` in a browser and check that the Thai text renders, with no empty boxes.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "Add Thai OG cards, full sitemap and structured data"
```

---

### Task 10: Launch checks, Lighthouse and docs

**Files:**
- Create: `e2e/launch.spec.ts`, `docs/lighthouse.md`
- Modify: `.github/workflows/ci.yml`, `README.md`

- [ ] **Step 1: Write the launch checklist test (spec §10, the parts that can be automated)**

`e2e/launch.spec.ts`:

```ts
import { expect, test } from "@playwright/test";

const SALES_ROUTES = ["/", "/services", "/work", "/pricing", "/contact", "/work/dental-clinic-website", "/work/clinic-booking-system", "/work/used-car-dealer", "/work/online-store"];

for (const route of SALES_ROUTES) {
  test(`${route} passes the launch checklist`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);

    // No horizontal scroll on phones.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    // No job-hunting words on a sales page.
    const html = await page.content();
    for (const banned of ["Backend Developer", "GPA", "kkumail"]) expect(html).not.toContain(banned);
    await expect(page.locator('a[href^="/cv"]')).toHaveCount(0);

    // The LINE button is always one tap away.
    await expect(page.locator('a[data-umami-event="line-click"]').last()).toBeInViewport();
    await expect(page.locator('a[href^="tel:"]').first()).toBeAttached();
  });
}
```

Run: `npm run e2e -- e2e/launch.spec.ts`
Expected: PASS. If a page overflows, find the element with `document.querySelectorAll('*')` filtered by `el.getBoundingClientRect().right > innerWidth`, and fix it (usually a long Thai word without `break-words`, or the price table wrapper).

- [ ] **Step 2: Measure Lighthouse on mobile and fix until it passes**

```bash
npm run build && npm run start &
CHROME_PATH="$(node -e "console.log(require('playwright').chromium.executablePath())")" \
  npx lighthouse@12 http://localhost:3000/ --only-categories=performance,accessibility,seo,best-practices \
  --output=json --output-path=.capture/lh-home.json --quiet --chrome-flags="--headless=new"
```

Repeat for `/services`, `/work`, `/work/dental-clinic-website`, `/pricing` and `/contact`. Lighthouse's default form factor is mobile. Read the scores with `node -e "const r=require('./.capture/lh-home.json');for(const [k,v] of Object.entries(r.categories))console.log(k,Math.round(v.score*100))"`.

Targets: Performance ≥ 85, Accessibility 100, SEO 100 on every page. If a page misses:
- Performance: check that the hero image is the right size (`sizes`), that no client component pulls in `motion` or `three` (look for them in `.next/static/chunks` with `grep -l three .next/static/chunks/*.js`), and that Umami loads `afterInteractive`.
- Accessibility: usually contrast or a missing label. Fix it in the token or the component, never by hiding the element.

Once the targets pass, stop polishing (spec §14: speed only breaks ties).

- [ ] **Step 3: Record the results**

Create `docs/lighthouse.md`, following the format of `C:\thanapon\Colon_b\docs\lighthouse.md`: date, Lighthouse version, build type, a table per page (Performance, Accessibility, Best Practices, SEO, LCP, CLS), and a list of the fixes that moved the numbers.

- [ ] **Step 4: CI**

In `.github/workflows/ci.yml`:
- change `branches: [main]` to `branches: [master]` (the repo's default branch is `master`, so pushes never triggered CI);
- after the Typecheck step, add:

```yaml
      - name: Unit tests
        run: npm test
```

- add a job:

```yaml
  e2e:
    name: End-to-end
    runs-on: ubuntu-latest
    needs: verify
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm run e2e
        env:
          CI: "1"
          NEXT_TELEMETRY_DISABLED: 1
```

- [ ] **Step 5: README**

In `README.md`, replace the description with: what the site sells, the route map (`/`, `/services`, `/work`, `/work/[slug]`, `/pricing`, `/contact`, and `/cv` as noindex and not linked), where the content lives (`src/data/*.ts`), the new env vars, and the commands `npm test`, `npm run e2e`, and screenshot capture (`scripts/capture-work.mjs`).

- [ ] **Step 6: Run everything and commit**

Run: `npm run lint && npm run typecheck && npm test && npm run e2e`
Expected: all PASS.

```bash
git add -A
git commit -m "Add launch checks, Lighthouse record and CI for the sales site"
```

- [ ] **Step 7: Manual launch checklist (spec §10). The user does these after deploying with the Vercel env vars from Task 0 set.**

- [ ] Open every page on 3 real phones (iPhone and Android) and check that nothing scrolls sideways.
- [ ] Tap the LINE button and check that the OA chat opens.
- [ ] Submit the form and check that a LINE notification arrives within 5 seconds.
- [ ] Get the clinic demo in with a test account over the Cloudflare Tunnel (spec §8), and check that the data resets (`pnpm db:reset`).
- [ ] Share `/`, `/pricing` and one case link in LINE and on Facebook, and check that the Thai OG card shows.
- [ ] Add the domain to Google Search Console and Bing Webmaster, and submit `/sitemap.xml`.
- [ ] A week after launch, search `site:<domain>` and check that `/cv` is not listed.
- [ ] Give the home page to 2 people who are not programmers. If they cannot say "what does this person do, and how much?" within 30 seconds, rewrite the hero.

---

## Follow-ups (not in this plan: separate plans or work in other repos)

| Item | Why it is separate | Blocker to clear first |
|---|---|---|
| `line-order-bot` case (auto_messenger) | Spec §5 lists it. The repo is a game top-up bot with no real client. | Record a 30-second screen clip. Replace the RoV and EA Sports artwork. **Never show `server/data/slips/`**: these are real bank slips with full names. |
| `coffee-app` case (starbucks_coffee_app) | Spec §5 lists it. | Rename about 10 lines (see the brand list in the Task 0 research). Replace the "Tall/Grande/Venti" sizes, the "Frappuccino" name and the look-alike greens. Replace the real mall names in the seed. There is no back office, so the case needs `hasBackOffice: false`. |
| `paris-travel` case (paris-web) | Spec §5 lists it. | Fix the loading of 300 frames at once (12.3 MB, `ScrollSequence.tsx:107-113`). **Remove the "Trusted by" section**, which implies partnerships with Air France, Eurostar and others (`site-content.ts:27`). |
| Free SEO audit tool (spec §15) | A separate product: SerpAPI, PageSpeed and Places APIs. | Its own spec and plan. |
| Business operations (spec §9 week 4, §11-13, §16) | Not code. | none |
| Pricing mismatch outside the site | auto_messenger's Fastwork packages are 4,900-14,900 ฿ (`docs/05-fastwork-gtm.md:6-9`). The site's LINE bot row starts at 35,000. | The user decides whether to withdraw the Fastwork listing. |
