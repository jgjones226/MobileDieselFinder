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

`/admin/submissions` requires `ADMIN_SUBMISSIONS_TOKEN`. On a published app that value is generated as an app secret. Locally, if the variable is unset, the review view uses a development fallback so the form can be tested.

## Scripts

- `npm run dev` — local server
- `npm test` — data integrity tests
- `npm run lint` — ESLint
- `npm run build` — production build and migrations
