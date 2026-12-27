# Admoltech Services — website

Next.js 16 (App Router, Cache Components) + Tailwind CSS v4, with a Sanity-powered blog.
The previous static site lives in `legacy/` for reference until launch.

## Develop

```bash
pnpm install
cp .env.example .env.local   # fill in values — see below
pnpm dev                      # http://localhost:3000
```

Verify visuals with a production build (`pnpm build && pnpm start`); it's closest to what Vercel serves.

## Where things live

| Path | What |
| --- | --- |
| `src/content/` | Site copy as data: services, projects, field gallery, media/videos, home-page items |
| `src/app/(site)/` | Public pages (home, about, services, projects, blog, contact) |
| `src/app/studio/` | Embedded Sanity Studio at `/studio` (blog editing) |
| `src/sanity/` | Sanity client, schema and blog queries |
| `src/app/api/revalidate` | Sanity webhook → refreshes blog pages on publish |
| `public/images`, `public/videos` | Photos and videos (originals remain in `legacy/`) |

Placeholders to replace before launch are in `src/content/home.ts` (testimonials — they render with a “Sample” badge).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` | Blog CMS. Create with `npx sanity@latest init --env` |
| `SANITY_REVALIDATE_SECRET` | Shared secret for the Sanity webhook |
| `RESEND_API_KEY` | Contact-form email delivery (verify `admolservices.com` in Resend) |
| `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` | Enquiry recipient and sender |

## Deploy (Vercel)

1. Import the repo in Vercel and add the environment variables above.
2. In Sanity → API: add `https://www.admolservices.com` (and the Vercel preview domain) as CORS origins with credentials, so `/studio` works.
3. In Sanity → API → Webhooks: POST `https://www.admolservices.com/api/revalidate`, filter `_type == "post"`, projection `{ _type, slug }`, secret = `SANITY_REVALIDATE_SECRET`.
4. Point the domain at Vercel. Legacy `*.html` URLs 301-redirect to the new routes (`next.config.ts`).
