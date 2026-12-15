-- ============================================================================
-- R&R Games — Early Release & Waitlist Subscribers Schema (Supabase / Postgres)
-- Migration: 001_create_waitlist_subscribers.sql
--
-- Security Design:
--   * Row Level Security (RLS) is ENABLED with ZERO public SELECT/INSERT/UPDATE/DELETE
--     policies so the subscriber list can NEVER be read or enumerated via anon keys.
--   * All reads/writes happen exclusively on the server through Next.js Route Handlers
--     using SUPABASE_SERVICE_ROLE_KEY (which bypasses RLS safely on the backend).
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.waitlist_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  email_normalized text generated always as (lower(trim(email))) stored,
  game_slug text not null default 'backrooms-lost-in-time',
  registered_at timestamptz not null default now(),
  consent_given boolean not null default false,
  consent_at timestamptz not null default now(),
  consent_version text not null default 'v1',
  confirmation_status text not null default 'pending'
    check (confirmation_status in ('pending', 'confirmed', 'unsubscribed')),
  source_form text not null default 'early_access_notify',
  unsubscribe_token uuid not null default gen_random_uuid(),
  unsubscribed_at timestamptz null,
  source_ip_hash text null,
  constraint waitlist_subscribers_email_format_check
    check (email_normalized ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  constraint waitlist_subscribers_consent_required
    check (consent_given = true)
);

-- Prevent duplicate registrations per game (case-insensitive)
create unique index if not exists waitlist_subscribers_unique_game_email_idx
  on public.waitlist_subscribers (game_slug, email_normalized);

-- Fast token lookup for secure one-click unsubscribe links
create unique index if not exists waitlist_subscribers_unsubscribe_token_idx
  on public.waitlist_subscribers (unsubscribe_token);

-- Helpful index for future release-notification batch exports
create index if not exists waitlist_subscribers_game_status_idx
  on public.waitlist_subscribers (game_slug, confirmation_status, registered_at desc);

-- Lock down table completely from public / anon / authenticated client access
alter table public.waitlist_subscribers enable row level security;

revoke all on table public.waitlist_subscribers from anon, authenticated;

comment on table public.waitlist_subscribers is
  'Early-release notification subscribers for R&R Games titles. Strictly server-accessed only.';
