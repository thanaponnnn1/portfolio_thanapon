# CLAUDE.md

Thai sales site for Thnp.Make.Web (web design for clinics and shops in Korat), built with Next.js. The old English portfolio lives at `/cv`.

## Business facts

`src/data/business.ts` is the single source for name, phone, email and LINE. Read values from there; don't hard-code them elsewhere.

### LINE (personal account, owner's choice 2026-12-18)

- The site uses the personal LINE: ID `thanapon5678`, add-friend URL `https://line.me/ti/p/IlxIO2bupJ`, QR `public/assets/IMG_9363.png`.
- `business.lineIsOfficial` is `false`, so `src/lib/line-links.ts` returns the plain add-friend link. Personal accounts can't pre-fill a message.
- The Official Account `@961kmaol` (`https://lin.ee/onxRZ4t`, QR `public/images/brand/line-oa-qr.png`, opened 2026-10-01) still exists but is not linked from the site.
- Messaging API needs the OA and is **not** enabled yet. `src/lib/notify/line.ts` stays idle until the channel token is put in `.env.local` by the owner. Never ask for the token in chat or commit it.

## Brand assets

`public/images/brand/` holds the logo (`thnp-make-web-logo-*.jpg`), Facebook and LINE OA covers (`thnp-make-web-cover-*.png`) and the LINE OA QR. Colors match the light theme in `src/app/globals.css`: teal `#0f5f73`, amber `#b45309`, font Noto Sans Thai.

## Content rules

- Case-study facts come from the source projects and `src/data/cases.ts`. Never invent numbers or client names.
- Unknown business values (domain, Thai name spelling, tokens): ask the owner, don't guess. Open items are tracked in `docs/superpowers/plans/2026-09-25-inputs.md`.
