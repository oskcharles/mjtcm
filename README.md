# TCM Daily · 中医日日养

Bilingual (English / 简体中文) Traditional Chinese Medicine daily-wellness site.
TanStack Start + shadcn/ui, deployed to Cloudflare Workers.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run preview    # build + run in the Workers runtime locally
```

## Deploy

Every push to `main` deploys to Cloudflare through **Workers Builds** (Git integration).
Build command: `npm run build` · Deploy command: `npx wrangler deploy`.

Set `VITE_SITE_URL` (Workers Builds → Settings → Build variables) to the live address,
currently `https://mjtcm.ocharles.workers.dev`, so canonical, hreflang and sitemap links are correct.

## Content rules

- Every page exists at `/en/...` and `/zh/...` with hreflang pairs.
- Glossary terms are written as `[[key]]` in content (`src/content/*`). They render as
  `Liver (肝) 木` in English and `肝（Liver）木` in Chinese, with a hover popup and a link to
  `/{lang}/glossary/{key}`.
- Organs always carry their five element (金 木 水 火 土). Symptoms show their related organs.
- Guides with `reviewedBy: null` are marked "awaiting practitioner review", get `noindex`
  and stay out of the sitemap.

## Layout

```
src/content/     glossary, herbs (with "how to take it" cards), guides, organ clock, solar terms
src/components/  Term (hover popup), ElementBadge, RichText, PrepCard, header/footer, ui/ (shadcn)
src/routes/      /$lang/{index,learn,teas,quiz,search,glossary,clock,seasons,about}, sitemap.xml, robots.txt
```

## Roadmap

- Phase 1 (now): bilingual content site, glossary popups, Today page, SEO.
- Navigation: Today, Learn (five series), Teas & Food (filters), Body-type quiz, Search. Phones get a bottom tab bar.
- Next in phase 1: editor + Word (.docx) upload for admins, stored in Cloudflare D1.
- Phase 2: member sign-up (email + WhatsApp/SMS code), review queue, translation workflow, social agents.
- Phase 3: personalised Today, daily tip by email/WhatsApp, Traditional Chinese.
