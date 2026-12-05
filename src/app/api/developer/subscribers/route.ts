import { NextResponse } from "next/server";
import { getDeveloperSession } from "@/lib/auth/developer";
import {
  getSupabaseAdminClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

/**
 * Separate admin-only endpoint for protected subscriber management.
 * Subscriber emails are NEVER returned in general analytics responses.
 */
export async function GET() {
  const session = await getDeveloperSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { error: "Unauthorized — administrator authentication required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { configured: false, subscribers: [] },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { configured: false, subscribers: [] },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { data, error } = await supabase
    .from("waitlist_subscribers")
    .select(
      "id, email, game_slug, registered_at, consent_given, confirmation_status"
    )
    .order("registered_at", { ascending: false })
    .limit(500);

  if (error) {
    return NextResponse.json(
      { error: "Unable to load subscriber records." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    { configured: true, subscribers: data || [] },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
