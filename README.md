# R&R Games — Official Corporate Website, Backrooms: Lost In Time & Private Developer Analytics

Official web platform for **R&R Games**, an independent game development and publishing studio.

## Dual Visual Identity Architecture

1. **R&R Games Corporate Website (`/`)**:
   - Independent studio identity in **anthracite (`#111318`), graphite (`#191D26`), dark navy (`#202B3B`), accent navy (`#34445C`), warm white (`#F0F1F3`), and brushed silver**.
   - Original 3D architectural studio sculpture & geometric vector artwork, multi-title Games dropdown navigation, Featured Game showcase, Upcoming Releases portfolio, About the Studio, News, and Contact.
2. **Backrooms: Lost In Time Dedicated Game Website (`/games/backrooms-lost-in-time`)**:
   - Distinct game identity in **aged yellow, warm cream, black, white, muted blue, industrial grey, and amber**, with M.E.G. research documentation aesthetics.
   - Features the illustrated **Backrooms: Lost In Time** game logo, authentic gameplay screenshots, confirmed Level Exploration archive, Entity Archive, Media Gallery + Lightbox, Development Info, M.E.G. Terminal 07 archive, dedicated Steam/Wishlist section (`WISHLIST FOR THE UPCOMING RELEASE` / `WILL BE RELEASED SOON`), Early-Release Email Registration (`JOIN THE M.E.G. RESEARCH LIST`), and game-specific 3-icon social section (TikTok active, YouTube & X disabled placeholders until official URLs exist).
3. **Private Developer Analytics Dashboard (`/developer/analytics`)**:
   - Admin-authenticated corporate analytics tool (anthracite & dark navy UI) with Overview KPIs & previous-period comparisons, Website Analytics, Page Performance, Traffic Sources & UTM campaigns, Visitor Countries & Devices, Real-Time Activity, Game Page Performance & interaction events, and Email Registrations + separate protected Subscriber Management.

## Database & Environment Setup

1. Run both Supabase SQL migrations in the Supabase SQL Editor:
   - `supabase/migrations/001_create_waitlist_subscribers.sql`
   - `supabase/migrations/002_create_analytics_tables.sql`
2. Copy `.env.example` to `.env.local` (or add the variables in Vercel Project Settings -> Environment Variables):
   - **Supabase:** `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `WAITLIST_SECURITY_SALT`, `ANALYTICS_SECURITY_SALT`
   - **Developer Dashboard Auth:** `DEVELOPER_ADMIN_PASSWORD` (min 8 chars), `DEVELOPER_SESSION_SECRET` (min 16 chars), optional `DEVELOPER_ADMIN_EMAIL`
   - **Configurable Channels (optional until ready):** `NEXT_PUBLIC_STUDIO_CONTACT_EMAIL`, `NEXT_PUBLIC_BLIT_STEAM_URL`, `NEXT_PUBLIC_BLIT_YOUTUBE_URL`, `NEXT_PUBLIC_BLIT_X_URL`

## Local Development

```bash
npm install
npm run typecheck
npm run build
npm run dev
```
