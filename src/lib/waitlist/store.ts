import {
  getSupabaseAdminClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import {
  type WaitlistStoreFailure,
  unavailableWaitlistFailure,
  waitlistStoreFailure,
} from "@/lib/waitlist/supabase-error";

export const WAITLIST_GAME_SLUG = "backrooms-lost-in-time";
export const WAITLIST_SOURCE_FORM = "early_access_notify";

export type WaitlistStatus = "pending" | "confirmed" | "unsubscribed";

export interface WaitlistRecord {
  id: string;
  confirmation_status: WaitlistStatus;
}

export interface WaitlistExportRow {
  id: string;
  email: string;
  game_slug: string;
  source_form: string;
  registered_at: string;
  consent_given: boolean;
  confirmation_status: string;
}

const SUCCESS_MESSAGE =
  "You're registered for Early Access Notify. You'll receive early-release notifications, major announcements, and a chance for early access.";

export function waitlistSuccessMessage(): string {
  return SUCCESS_MESSAGE;
}

function isMissingColumnError(code: string | undefined): boolean {
  return code === "PGRST204" || code === "42703";
}

export async function findWaitlistRecord(
  emailNormalized: string
): Promise<
  { record: WaitlistRecord | null } & Partial<WaitlistStoreFailure>
> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { record: null, ...unavailableWaitlistFailure() };
  }

  const { data, error } = await supabase
    .from("waitlist_subscribers")
    .select("id, confirmation_status")
    .eq("game_slug", WAITLIST_GAME_SLUG)
    .eq("email_normalized", emailNormalized)
    .maybeSingle();

  if (error) {
    return { record: null, ...waitlistStoreFailure(error) };
  }

  return { record: (data as WaitlistRecord | null) ?? null };
}

export async function reactivateWaitlistRecord(
  id: string
): Promise<{ ok: boolean } & Partial<WaitlistStoreFailure>> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { ok: false, ...unavailableWaitlistFailure() };
  }

  const { error } = await supabase
    .from("waitlist_subscribers")
    .update({
      confirmation_status: "pending",
      consent_given: true,
      consent_at: new Date().toISOString(),
      unsubscribed_at: null,
      source_form: WAITLIST_SOURCE_FORM,
    })
    .eq("id", id);

  if (error && isMissingColumnError(error.code)) {
    const retry = await supabase
      .from("waitlist_subscribers")
      .update({
        confirmation_status: "pending",
        consent_given: true,
        consent_at: new Date().toISOString(),
        unsubscribed_at: null,
      })
      .eq("id", id);
    return retry.error
      ? { ok: false, ...waitlistStoreFailure(retry.error) }
      : { ok: true };
  }

  return error ? { ok: false, ...waitlistStoreFailure(error) } : { ok: true };
}

export async function insertWaitlistRecord(input: {
  emailNormalized: string;
  ipHash: string;
}): Promise<
  { ok: boolean; duplicate?: boolean } & Partial<WaitlistStoreFailure>
> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { ok: false, ...unavailableWaitlistFailure() };
  }

  const registeredAt = new Date().toISOString();
  const payload = {
    email: input.emailNormalized,
    game_slug: WAITLIST_GAME_SLUG,
    source_form: WAITLIST_SOURCE_FORM,
    registered_at: registeredAt,
    consent_given: true,
    consent_at: registeredAt,
    consent_version: "v1",
    confirmation_status: "pending" as const,
    source_ip_hash: input.ipHash,
  };

  const { error } = await supabase.from("waitlist_subscribers").insert(payload);

  if (!error) {
    return { ok: true };
  }

  if (error.code === "23505") {
    return { ok: true, duplicate: true };
  }

  if (isMissingColumnError(error.code)) {
    const { source_form: _ignored, ...withoutSource } = payload;
    const retry = await supabase
      .from("waitlist_subscribers")
      .insert(withoutSource);
    if (!retry.error) {
      return { ok: true };
    }
    if (retry.error.code === "23505") {
      return { ok: true, duplicate: true };
    }
    return { ok: false, ...waitlistStoreFailure(retry.error) };
  }

  return { ok: false, ...waitlistStoreFailure(error) };
}

export async function listWaitlistSubscribers(): Promise<{
  rows: WaitlistExportRow[];
  errorCode?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { rows: [], errorCode: "UNAVAILABLE" };
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { rows: [], errorCode: "UNAVAILABLE" };
  }

  const pageSize = 1000;
  const rows: WaitlistExportRow[] = [];
  let from = 0;

  while (true) {
    const { data, error } = await supabase
      .from("waitlist_subscribers")
      .select(
        "id, email, game_slug, source_form, registered_at, consent_given, confirmation_status"
      )
      .order("registered_at", { ascending: false })
      .range(from, from + pageSize - 1);

    if (error && isMissingColumnError(error.code)) {
      const fallback = await supabase
        .from("waitlist_subscribers")
        .select(
          "id, email, game_slug, registered_at, consent_given, confirmation_status"
        )
        .order("registered_at", { ascending: false })
        .range(from, from + pageSize - 1);

      if (fallback.error) {
        return { rows: [], errorCode: fallback.error.code };
      }

      const page = (fallback.data || []).map((row) => ({
        ...(row as Omit<WaitlistExportRow, "source_form">),
        source_form: WAITLIST_SOURCE_FORM,
      }));
      rows.push(...page);
      if (page.length < pageSize) break;
      from += pageSize;
      continue;
    }

    if (error) {
      return { rows: [], errorCode: error.code };
    }

    const page = (data || []) as WaitlistExportRow[];
    rows.push(...page);
    if (page.length < pageSize) break;
    from += pageSize;
  }

  return { rows };
}

export function waitlistRowsToCsv(rows: WaitlistExportRow[]): string {
  const header = [
    "email",
    "game_slug",
    "source_form",
    "registered_at",
    "confirmation_status",
    "consent_given",
  ];
  const escapeCell = (value: string) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;
  const lines = [
    header.join(","),
    ...rows.map((row) =>
      [
        row.email,
        row.game_slug,
        row.source_form || WAITLIST_SOURCE_FORM,
        row.registered_at,
        row.confirmation_status,
        String(row.consent_given),
      ]
        .map(escapeCell)
        .join(",")
    ),
  ];
  return `${lines.join("\n")}\n`;
}
