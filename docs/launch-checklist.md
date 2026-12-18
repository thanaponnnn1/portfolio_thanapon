# Launch checklist

Automated checks (`npm run e2e`, `e2e/launch.spec.ts`) cover: status 200, no
sideways scroll on phone viewports, no job-hunting words, no `/cv` link, a LINE
button in view and a phone link on every sales page. Mobile Lighthouse is in
`docs/lighthouse.md`. Everything below needs a real phone or the owner's
accounts, so it is done by hand after deploying to Vercel with the environment
variables set.

## Manual checks (spec §10)

- [ ] Open every page on 3 real phones (iPhone and Android) and check that nothing scrolls sideways.
- [ ] Tap the LINE button and check that the OA chat opens.
- [ ] Submit the form and check that a LINE notification arrives within 5 seconds.
- [ ] Get the clinic demo in with a test account over the Cloudflare Tunnel (spec §8), and check that the data resets (`pnpm db:reset`).
- [ ] Share `/`, `/pricing` and one case link in LINE and on Facebook, and check that the Thai OG card shows.
- [ ] Add the domain to Google Search Console and Bing Webmaster, and submit `/sitemap.xml`.
- [ ] A week after launch, search `site:<domain>` and check that `/cv` is not listed.
- [ ] Give the home page to 2 people who are not programmers. If they cannot say "what does this person do, and how much?" within 30 seconds, rewrite the hero.
- [ ] After deploying, run Lighthouse mobile again against the real URL and update `docs/lighthouse.md` (the Vercel CDN caches optimized images, so LCP should be better than the local numbers).

## Owner to-dos (things only the owner can supply)

- [ ] **LINE Messaging API.** The OA `@961kmaol` is open, but the Messaging API is not enabled. Enable it, then put `LINE_CHANNEL_ACCESS_TOKEN` and `LINE_OWNER_USER_ID` in the Vercel environment (never in the repo or in chat). Until then, form leads are not pushed to LINE. Add the OA as a friend from the owner's own LINE account first, or the push has nowhere to go.
- [ ] **Domain.** `thnpmakeweb.tech` (registered at Hostinger, chosen 2026-12-18). It is attached to the Vercel project with `www` as the primary host, and the Hostinger DNS points at Vercel. Still to do: set `NEXT_PUBLIC_SITE_URL=https://www.thnpmakeweb.tech` for Production and redeploy. Until it is set, OG tags, `robots.txt` and the sitemap use the Vercel URL.
- [ ] **Umami.** Create a website in Umami Cloud and set `NEXT_PUBLIC_UMAMI_WEBSITE_ID`. Analytics is off until then. Only `line-click` and `contact-submit` are tracked.
- [ ] **Email fallback (optional).** `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (a domain verified with Resend). `CONTACT_TO_EMAIL` defaults to `business.email`.
- [ ] **Domain verification.** Google Search Console and Bing Webmaster need the verification tag or DNS record from the owner's accounts.
- [ ] **Thai spelling of the name.** `business.nameTh` is still `Thanapon Jianjoho` until the owner gives the Thai spelling.
- [ ] **Case facts marked `// CONFIRM` in `src/data/cases.ts`.** Check them before launch: the dental clinic's review figures, and the used-car dealer and online-store client permissions (I-9).
- [ ] **Home-inspection case permission.** Ask the inspection company before launch: the screenshots on `/work/home-inspection-report` show rooms of a real customer's house. The company name stays hidden until it agrees to be named (`business.clientName` in `src/data/cases.ts`).
- [ ] **Real photo.** `/images/profile.jpg` is a placeholder until a real photo is supplied.
