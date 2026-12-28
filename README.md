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

The repo (`Codecraftie-Solutions/admol-services`) is connected to the Vercel project
`admol-services` (team Codecraftie):

- **Push to `main`** → production deploy to https://www.admolservices.com
- **Push any other branch / open a PR** → preview deployment (behind Vercel login)

Environment variables live in Vercel (Production unless noted): `RESEND_API_KEY`,
`SANITY_REVALIDATE_SECRET`, `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`
(Production + Preview).

Domains: `www.admolservices.com` points at Vercel via a CNAME in the cPanel Zone Editor at
QServers. The bare `admolservices.com` (and email) stays on the cPanel host, whose
`public_html/.htaccess` 301-redirects to `www`. Do not move the bare domain's A/MX records
without migrating email first.
