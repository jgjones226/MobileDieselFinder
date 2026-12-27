# MobileDieselFinder

24/7 mobile diesel and roadside semi repair directory for stranded truck drivers, owner-operators, and fleet dispatchers.

## What is in v1

- Home search by city/state, interstate corridor, or service
- Corridor pages for I-70, I-80, I-40, I-35, I-95, I-10, I-5, I-90, I-75, and I-65
- City pages for 50+ US freight hubs
- Six roadside diesel guides
- Shop listing form with persisted submissions
- Protected `/admin/submissions` review
- Sitemap, robots.txt, canonical URLs, OpenGraph, and JSON-LD

City pages do not invent shop phone numbers, street addresses, or reviews. Example listing cards are labeled **Example Listing**.

## Local development

```bash
npm install
npm run dev
```

Shop submissions use Postgres when `DATABASE_URL` is set. Locally the app uses PGlite.

`/admin/submissions` requires `ADMIN_SUBMISSIONS_TOKEN`. On a published app that value is generated as an app secret. Locally, if the variable is unset, the review view uses a development fallback so the form can be tested. Production and Cloudflare Workers fail closed when the token is missing.

Canonical URLs use `NEXT_PUBLIC_SITE_URL` when it is set, otherwise `https://mobiledieselfinder.com`.

## Scripts

- `npm run dev` — local Next.js server
- `npm test` — data integrity tests
- `npm run lint` — ESLint
- `npm run build` — Next.js production build and Postgres migrations

## Cloudflare Workers (Free)

This app can also run on Cloudflare Workers with vinext. Existing Next.js scripts stay in place.

```bash
npm run build:vinext
npm run db:migrate:d1:local
npm run start:vinext
```

Deploy and remote D1 migrations:

```bash
npx cf auth login
npm run db:migrate:d1
npm run deploy:cloudflare
```

Set the admin secret before production traffic:

```bash
npx cf workers secrets update ADMIN_SUBMISSIONS_TOKEN
```

The Worker is named `mobiledieselfinder` and binds D1 database `mobiledieselfinder` as `DB`. Directory pages are prerendered and served as static assets. Custom domains `mobiledieselfinder.com` and `www.mobiledieselfinder.com` attach on deploy once the zone is active; `www` redirects to `https://mobiledieselfinder.com`.
