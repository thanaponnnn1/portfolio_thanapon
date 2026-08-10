# Thanapon Jianjoho — Portfolio

Interactive 3D portfolio for a backend developer. Dark cyber theme, WebGL hero
that tracks the pointer, scroll-drawn timeline, and a case-study modal for each
project.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
three.js / React Three Fiber · GSAP ScrollTrigger · Lenis · Motion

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

### Environment

Everything is optional — the site runs fully without any of it. Copy
`.env.example` to `.env.local` and fill in what you need.

| Variable | Effect if unset |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | OG tags, `robots.txt` and `sitemap.xml` fall back to the Vercel URL, then `localhost:3000` |
| `RESEND_API_KEY` | `/api/contact` returns 503 and the form offers a prefilled `mailto:` instead |
| `CONTACT_FROM_EMAIL` | Same as above — both are required to send |
| `CONTACT_TO_EMAIL` | Defaults to the address in `src/data/profile.ts` |

---

## Editing the content

All copy lives in [`src/data/`](src/data) — no component needs touching.

| File | Contains |
| --- | --- |
| `profile.ts` | Name, role, summary, contact details, stats, education |
| `skills.ts` | Skill groups, and the labels orbiting the 3D tech sphere |
| `experience.ts` | Jobs, bullet points, the NT certificate |
| `projects.ts` | All thirteen projects: category, gallery, links, highlights |
| `certificates.ts` | Certificates and the tutoring activity |

Screenshots live in `public/images/` with semantic filenames
(`ecommerce-stripe-checkout.png`, `devops-aws-ec2.png`, …). A project with no
screenshot sets `cover: null` and its card renders a generated panel.

---

## How the 3D hero works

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

## Verification scripts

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

Add `NEXT_PUBLIC_SITE_URL` (and the Resend variables, if you want the form to
deliver) under Project → Settings → Environment Variables.

### Docker

```bash
docker compose up --build     # http://localhost:3000
```

The image is a three-stage build on `node:24-alpine` using Next's `standalone`
output, and runs as a non-root user. `NEXT_PUBLIC_SITE_URL` is a **build arg**,
not just a runtime variable — it is baked into the client bundle.

### CI

`.github/workflows/ci.yml` runs lint, typecheck and build on every push and PR,
then verifies the Docker image builds. Publishing is deliberately left out
until a registry is chosen.
