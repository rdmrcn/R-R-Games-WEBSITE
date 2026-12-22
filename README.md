# R&R Games — Official Corporate Website, Backrooms: Lost In Time & Private Developer Analytics

Official web platform for **R&R Games**, an independent game development and publishing studio.

## Dual Visual Identity Architecture

1. **R&R Games Corporate Website (`/`)**:
   - Independent studio identity in **anthracite (`#111318`), graphite (`#191D26`), dark navy (`#202B3B`), accent navy (`#34445C`), warm white (`#F0F1F3`), and brushed silver**.
   - Original 3D architectural studio sculpture & geometric vector artwork, multi-title Games dropdown navigation, Featured Game showcase, Upcoming Releases portfolio, About the Studio, News, and Contact.
2. **Backrooms: Lost In Time Dedicated Game Website (`/games/backrooms-lost-in-time`)**:
   - Distinct game identity in **aged yellow, warm cream, black, white, muted blue, industrial grey, and amber**, with M.E.G. research documentation aesthetics.
   - Features the illustrated **Backrooms: Lost In Time** game logo, authentic gameplay screenshots, confirmed Level Exploration archive, Entity Archive, Media Gallery + Lightbox, Development Info, M.E.G. Terminal 07 archive, dedicated Steam/Wishlist section (`WISHLIST FOR THE UPCOMING RELEASE` / `WILL BE RELEASED SOON`), Early-Release Email Registration (`JOIN THE M.E.G. RESEARCH LIST`), and a 5-icon social row (YouTube `@backroomslostintime` active, Instagram `@blit_steam` active, TikTok `@projectmegr` active, Twitter/X empty, Discord empty). The same row is used in the site header, footer, and studio/contact pages.
3. **Private Developer Analytics Dashboard (`/developer/analytics`)**:
   - Admin-authenticated corporate analytics tool (anthracite & dark navy UI) with Overview KPIs & previous-period comparisons, Website Analytics, Page Performance, Traffic Sources & UTM campaigns, Visitor Countries & Devices, Real-Time Activity, Game Page Performance & interaction events, and Email Registrations + separate protected Subscriber Management.

## Database & Environment Setup

Early Access signup on `/games/backrooms-lost-in-time` writes to the existing Supabase table `waitlist_subscribers`. Vercel serverless cannot persist this list in a local file. Until the variables below are set on the Vercel project and a new production deploy finishes, `POST /api/waitlist` returns `503 SUPABASE_NOT_CONFIGURED` and the live form cannot store emails.

1. Create or open the project's Supabase instance.
2. Run these SQL migrations in the Supabase SQL Editor:
   - `supabase/migrations/001_create_waitlist_subscribers.sql`
   - `supabase/migrations/002_create_analytics_tables.sql`
   - `supabase/migrations/003_waitlist_source_form.sql`
3. Copy `.env.example` to `.env.local` (or add the variables in Vercel Project Settings -> Environment Variables). Required for live signup:
   - `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL (`https://<project>.supabase.co`)
   - `SUPABASE_SERVICE_ROLE_KEY` — server-only service role key. Never expose this in client code.
   - `WAITLIST_SECURITY_SALT` — random string used to hash rate-limit identifiers
   - `ANALYTICS_SECURITY_SALT` — random string for analytics visitor hashes
   - **Developer Dashboard Auth (required to export the list):** `DEVELOPER_ADMIN_PASSWORD` (min 8 chars), `DEVELOPER_SESSION_SECRET` (min 16 chars), optional `DEVELOPER_ADMIN_EMAIL`
   - **Configurable Channels (optional until ready):** `NEXT_PUBLIC_STUDIO_CONTACT_EMAIL`, `NEXT_PUBLIC_BLIT_STEAM_URL`. Official YouTube, Instagram, and TikTok URLs live in `src/config/site.ts`; Twitter/X and Discord stay empty until real destinations exist.
4. Redeploy the Vercel project after saving the environment variables.

Do not invent placeholder secret values. The live form stays closed until the real Supabase URL and service role key are present.

## Export Early Access emails for a later announcement

This site stores the list only. It does not send announcement emails.

1. Sign in at `/developer/login` with the developer admin credentials.
2. Open `/developer/analytics`, go to **Email Registrations**, then **Open Protected List** and **Export CSV**.
3. Or, while signed in, download `GET /api/developer/subscribers?format=csv`. Add `include=all` to also include unsubscribed rows.
4. Direct SQL in the Supabase SQL Editor:

```sql
select email, game_slug, source_form, registered_at, confirmation_status
from public.waitlist_subscribers
where confirmation_status <> 'unsubscribed'
order by registered_at desc;
```

## Local Development

```bash
npm install
npm run typecheck
npm run build
npm run dev
```
