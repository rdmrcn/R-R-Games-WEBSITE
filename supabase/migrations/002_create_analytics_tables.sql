-- ============================================================================
-- R&R Games — Privacy-Safe First-Party Analytics Schema (Supabase / Postgres)
-- Migration: 002_create_analytics_tables.sql
--
-- Security & Privacy Design:
--   * Stores NO raw IP addresses or personal identities.
--   * Uses salted non-reversible visitor hashes for unique visitor aggregation.
--   * Row Level Security (RLS) is ENABLED with ZERO public policies; all reads
--     and writes run exclusively on the server via SUPABASE_SERVICE_ROLE_KEY.
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.analytics_sessions (
  session_id text primary key,
  visitor_hash text not null,
  is_returning boolean not null default false,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  duration_seconds integer not null default 0,
  page_count integer not null default 1,
  landing_path text not null default '/',
  source text not null default 'Direct',
  medium text null,
  campaign text null,
  referrer_domain text null,
  referrer_url text null,
  country text not null default 'Unknown',
  region text null,
  device_type text not null default 'desktop'
    check (device_type in ('desktop', 'mobile', 'tablet')),
  browser text not null default 'Other',
  os text not null default 'Other'
);

create index if not exists analytics_sessions_first_seen_idx
  on public.analytics_sessions (first_seen_at desc);

create index if not exists analytics_sessions_last_seen_idx
  on public.analytics_sessions (last_seen_at desc);

create index if not exists analytics_sessions_source_idx
  on public.analytics_sessions (source, first_seen_at desc);

create table if not exists public.analytics_pageviews (
  id uuid primary key default gen_random_uuid(),
  session_id text not null references public.analytics_sessions(session_id) on delete cascade,
  visitor_hash text not null,
  path text not null,
  page_name text not null,
  created_at timestamptz not null default now(),
  engagement_seconds integer not null default 0,
  source text not null default 'Direct',
  referrer_domain text null,
  utm_source text null,
  utm_medium text null,
  utm_campaign text null
);

create index if not exists analytics_pageviews_created_idx
  on public.analytics_pageviews (created_at desc);

create index if not exists analytics_pageviews_path_idx
  on public.analytics_pageviews (path, created_at desc);

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  visitor_hash text not null,
  event_name text not null,
  path text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists analytics_events_created_idx
  on public.analytics_events (created_at desc);

create index if not exists analytics_events_name_idx
  on public.analytics_events (event_name, created_at desc);

-- Lock down all analytics tables strictly from public/anon/authenticated access
alter table public.analytics_sessions enable row level security;
alter table public.analytics_pageviews enable row level security;
alter table public.analytics_events enable row level security;

revoke all on table public.analytics_sessions from anon, authenticated;
revoke all on table public.analytics_pageviews from anon, authenticated;
revoke all on table public.analytics_events from anon, authenticated;
