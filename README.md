# Thnp.Make.Web

Thai sales site for a freelance web developer in Korat (Nakhon Ratchasima). It
sells websites and appointment systems to clinics and shops: a clinic can let
patients book online, send reminders by LINE, and see the numbers for the whole
shop on one page. Every page exists to get one tap on the LINE button.

The sales pages are in Thai with a light theme. The old English portfolio
(Dark Cyber theme, WebGL hero) still lives at `/cv`.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Vitest · Playwright. The `/cv` page also uses three.js / React Three Fiber,
GSAP ScrollTrigger, Lenis and Motion.

---

## Routes

| Route | What it is |
| --- | --- |
| `/` | Home: the offer, problems, featured work, starting prices, process, why me, contact |
| `/services` | The services and what each one starts at |
| `/work` | Case studies index |
| `/work/[slug]` | One case study: `dental-clinic-website`, `clinic-booking-system` (a ready-to-install demo, labelled as such), `used-car-dealer`, `online-store` |
| `/pricing` | Price table (one starting price per service), clinic subscription option, maintenance plans, terms and FAQ |
| `/contact` | LINE, phone, email and the lead form |
| `/api/contact` | POST target for the lead form: pushes the lead to the owner's LINE and emails it; delivered if either lands |
| `/cv` | English portfolio. `noindex` and **intentionally not linked** from any sales page, the sitemap or the footer |

---

## Running it

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build (standalone output) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (flat config, `eslint-config-next`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest unit tests (data checks, lead parsing, LINE links, sitemap, API route) |
| `npm run e2e` | Playwright against a production build on port 3100, on a Pixel 7 and an iPhone SE viewport (Chromium for both). Includes the launch checks in `e2e/launch.spec.ts` |
| `node scripts/capture-work.mjs scripts/capture/<slug>.json` | Screenshot a locally running client project for its case study (see the header of the script) |
| `node scripts/optimize-images.mjs <slug>` | Turn the raw captures into the WebPs the site serves |

Playwright needs its browsers once: `npx playwright install chromium`.

Mobile Lighthouse results are recorded in [`docs/lighthouse.md`](docs/lighthouse.md).
The steps that need real phones and the owner's accounts are in
[`docs/launch-checklist.md`](docs/launch-checklist.md).

### Environment

Everything is optional: the site runs fully without any of it. Copy
`.env.example` to `.env.local` and fill in what you need. Never commit tokens.

| Variable | Effect if unset |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | OG tags, `robots.txt` and `sitemap.xml` fall back to the Vercel URL, then `localhost:3000` |
| `LINE_CHANNEL_ACCESS_TOKEN` | Form leads are not pushed to LINE (needs the Messaging API enabled on the OA) |
| `LINE_OWNER_USER_ID` | Same as above: both are required for the LINE push |
| `RESEND_API_KEY` | Leads are not emailed |
| `CONTACT_FROM_EMAIL` | Same as above: both are required to send email |
| `CONTACT_TO_EMAIL` | Defaults to `business.email` in `src/data/business.ts` |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Analytics stays off. When set, only two events are tracked: `line-click` and `contact-submit` |

If neither LINE nor email is configured, `/api/contact` answers `not_configured`
and the form shows a LINE button instead.

---

## Editing the content

All copy lives in [`src/data/`](src/data). Components read from it, so a price,
a phone number or a case study changes in one place.

| File | Contains |
| --- | --- |
| `business.ts` | Brand, phone, email, LINE ID and URL, opening hours, reply time. The single source for header, footer, contact page, JSON-LD and OG cards |
| `pricing.ts` | The price table (one price per service), clinic subscription, maintenance plans, terms and the "starting from" prices on the home page |
| `services.ts` | The service list on `/services` |
| `cases.ts` | The case studies: problem, work, result, metrics (each with a source) and screenshots |
| `faq.ts` | Questions and answers on `/pricing`, also emitted as FAQPage JSON-LD |
| `profile.ts`, `skills.ts`, `experience.ts`, `projects.ts`, `certificates.ts` | Content of the English `/cv` page only |

Case screenshots live in `public/images/work/<slug>/`. Brand assets (logo,
covers, LINE QR) are in `public/images/brand/`. Rules for the copy are in
`docs/copywriting-playbook.md` and `docs/sales-website-plan.md`. Every number
shown must have a real source; leave it out if there is none.

---

## How the 3D hero works (`/cv` only)

| File | Role |
| --- | --- |
| `components/three/Backdrop.tsx` | Full-screen fbm-noise nebula pinned to the far plane |
| `components/three/ParticleField.tsx` | Rising particles, animated entirely in the vertex shader |
| `components/three/DataStreams.tsx` | Falling light beams, weighted away from the hero copy |
| `components/three/NeonGrid.tsx` | Horizon grid, antialiased with `fwidth` |
| `components/three/CameraRig.tsx` | Orbits the scene centre toward the pointer |
| `components/three/AdaptiveQuality.tsx` | Measures fps once, steps quality down at most twice |
| `shaders/*.ts` | GLSL as template strings — no bundler loader needed |

Things worth knowing before changing it:

- **The scene is fill-rate bound.** Cost scales with pixel count, not scene
  complexity. Lower `maxDpr` in `HeroScene.tsx` before cutting particle counts.
- **It stops rendering off-screen.** `HeroCanvas` flips `frameloop` to `never`
  when the hero scrolls away; the tag sphere gates its rAF the same way.
- **`prefers-reduced-motion` skips WebGL and Lenis entirely** and falls back to
  a CSS gradient. Keep that path working.
- **Don't name a Tailwind theme colour `base`.** `--color-base` turns
  `text-base` into a colour utility that silently overrides the built-in
  font-size one. The token is `--color-background` for this reason.

---

## Verification scripts (`/cv` 3D hero)

`next build` passing says nothing about whether the GLSL compiled — that only
happens in a real GL context. Both scripts drive headless Chromium.

```bash
node scripts/screenshot.mjs http://localhost:3000 .preview
node scripts/perf.mjs       http://localhost:3000
```

`screenshot.mjs` shoots the hero at three pointer positions, scrolls the page,
then exercises the filter tabs, both modals and the contact form, and reports
console errors. `perf.mjs` samples the frame rate with the hero on screen and
scrolled past it.

Two caveats:

- Headless runs on SwiftShader (CPU rasterisation), so absolute fps is far
  below a real GPU. The numbers are only useful as a before/after comparison.
- Interaction checks run in a second, reduced-motion context. With Lenis
  driving the scroll, Playwright's `scrollIntoViewIfNeeded` sets the position
  directly, Lenis pulls it back, and clicks miss.

Set `VW`, `VH` and `TOUCH=1` to check a phone viewport, `SCROLL_STEPS` to
control how many frames are captured.

---

## Deploying

### Vercel (recommended)

```bash
npx vercel            # preview
npx vercel --prod     # production
```

Add `NEXT_PUBLIC_SITE_URL`, the LINE variables (and the Resend variables, if you
want leads emailed too) and `NEXT_PUBLIC_UMAMI_WEBSITE_ID` under Project →
Settings → Environment Variables.

### Docker

```bash
docker compose up --build     # http://localhost:3000
```

The image is a three-stage build on `node:24-alpine` using Next's `standalone`
output, and runs as a non-root user. `NEXT_PUBLIC_SITE_URL` is a **build arg**,
not just a runtime variable — it is baked into the client bundle.
`docker-compose.yml` forwards the LINE, Resend and contact variables at runtime
(blank by default); `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is a build-time variable too
and is not wired into the image.

### CI

`.github/workflows/ci.yml` runs lint, typecheck, unit tests and build on every
push to `master` and on every PR, then the Playwright end-to-end job, then
verifies the Docker image builds. Publishing is deliberately left out until a
registry is chosen.
