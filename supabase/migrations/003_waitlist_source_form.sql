-- ============================================================================
-- R&R Games — record which public form a waitlist signup came from.
-- Migration: 003_waitlist_source_form.sql
-- Safe to re-run. Existing rows keep the Early Access Notify default.
-- ============================================================================

alter table public.waitlist_subscribers
  add column if not exists source_form text not null default 'early_access_notify';

comment on column public.waitlist_subscribers.source_form is
  'Public form identifier that collected the signup, e.g. early_access_notify.';
