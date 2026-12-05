# R&R Games — Official Website & Backrooms: Lost In Time

Official production website for **R&R Games**, an independent game development and publishing studio, featuring the dedicated showcase page for our debut cooperative survival horror project: **Backrooms: Lost In Time**.

## Architecture & Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 with dual design tokens (dark architectural studio identity for R&R Games; M.E.G. Terminal 07 cream, cobalt blue, and navy archive aesthetic for Backrooms: Lost In Time)
- **Database & Security:** Supabase PostgreSQL with Row Level Security (RLS) locked down and server-only Next.js Route Handlers (`/api/waitlist`, `/api/waitlist/unsubscribe`)
- **Media:** Real in-game screenshots stored under `public/images/blit/` and referenced centrally via `src/data/assets.ts`

## Key Routes

| Route | Purpose |
| --- | --- |
| `/` | R&R Games Studio Homepage (Hero, Our Games Portfolio, About, News/Updates, Contact) |
| `/games/backrooms-lost-in-time` | Dedicated **Backrooms: Lost In Time** game page (Hero, Story, Features, Co-op Zoom Highlight, Level Archive, Entities Database, Lightbox Gallery, M.E.G. Terminal 07 Archive, Early Release Signup) |
| `/privacy` | Privacy Policy covering early-release email registration |
| `/unsubscribe` | Email & token-based unsubscribe flow |
| `/api/waitlist` | Server-side waitlist registration endpoint (validation, honeypot, rate limiting, duplicate prevention) |
| `/api/waitlist/unsubscribe` | Server-side unsubscribe endpoint |

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

## Supabase Setup (Early Release Registration)

To activate live email collection for **Backrooms: Lost In Time**:

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Run the SQL migration located at:
   `supabase/migrations/001_create_waitlist_subscribers.sql`
   in the Supabase SQL Editor.
   - This creates `public.waitlist_subscribers` with case-insensitive duplicate email protection, consent checks, confirmation/unsubscribe status, and strict Row Level Security (`ENABLE ROW LEVEL SECURITY` with all `anon`/`authenticated` privileges revoked).
3. Copy `.env.example` to `.env.local` and supply:
   - `NEXT_PUBLIC_SITE_URL` — Your deployed production URL (e.g. `https://rrgames.studio`)
   - `NEXT_PUBLIC_STUDIO_CONTACT_EMAIL` — Official studio contact email (optional; shows a clear placeholder until set)
   - `NEXT_PUBLIC_BLIT_STEAM_URL` — Official *Backrooms: Lost In Time* Steam store page URL (optional; turns the Steam badge in the Early Access section into a live **Wishlist on Steam** button once configured)
   - `NEXT_PUBLIC_SUPABASE_URL` — Found in Supabase Project Settings -> API
   - `SUPABASE_SERVICE_ROLE_KEY` — **Server-only secret** found in Supabase Project Settings -> API (never prefix with `NEXT_PUBLIC_`)
   - `WAITLIST_SECURITY_SALT` — Random secret string used to hash client IPs for rate limiting
4. Restart the server and test signing up and unsubscribing.

## Brand Identity Assets (`public/branding/`)

All official **R&R Games** studio logos share a unified brushed-platinum and champagne-gold chamfered octagonal **R·R** monolith identity:

| File | Variant |
| --- | --- |
| `public/branding/rr-games-logo-primary.svg` | Primary scalable studio lockup (2.5D emblem + `R&R GAMES` wordmark) |
| `public/branding/rr-games-logo-flat.svg` | Flat editorial studio logo (horizontal) |
| `public/branding/rr-games-monogram-flat.svg` | Flat geometric monogram (used in header/footer/editorial badges) |
| `public/branding/rr-games-monogram.svg` | 2.5D metallic standalone icon / monogram (transparent background) |
| `public/branding/rr-games-logo-transparent.svg` | Full studio lockup on transparent background |
| `public/branding/rr-games-logo-header.svg` | Horizontal 2.5D header lockup |
| `public/branding/rr-games-logo-3d.webp` & `.png` | High-resolution 2.5D/3D metallic dimensional presentation emblem |
| `public/branding/rr-games-favicon.svg` & `src/app/icon.svg` | High-contrast favicon optimized for small sizes |

## Adding Future Games

Add a new entry to `src/data/games.ts` (`STUDIO_GAMES`) and create a matching route under `src/app/games/<slug>/page.tsx`—the homepage portfolio automatically displays additional titles without redesigning the site.
