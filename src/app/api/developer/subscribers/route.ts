import { NextRequest, NextResponse } from "next/server";
import { getDeveloperSession } from "@/lib/auth/developer";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import {
  listWaitlistSubscribers,
  waitlistRowsToCsv,
} from "@/lib/waitlist/store";

/**
 * Separate admin-only endpoint for protected subscriber management.
 * Subscriber emails are NEVER returned in general analytics responses.
 *
 * GET /api/developer/subscribers            -> JSON list
 * GET /api/developer/subscribers?format=csv -> CSV download for announcements
 */
export async function GET(request: NextRequest) {
  const session = await getDeveloperSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { error: "Unauthorized — administrator authentication required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const format = request.nextUrl.searchParams.get("format");
  const includeUnsubscribed =
    request.nextUrl.searchParams.get("include") === "all";

  if (!isSupabaseConfigured()) {
    if (format === "csv") {
      return new NextResponse(
        "email,game_slug,source_form,registered_at,confirmation_status,consent_given\n",
        {
          status: 200,
          headers: {
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition":
              'attachment; filename="rr-games-subscribers.csv"',
            "Cache-Control": "no-store",
          },
        }
      );
    }

    return NextResponse.json(
      { configured: false, subscribers: [] },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  const listed = await listWaitlistSubscribers();
  if (listed.errorCode) {
    return NextResponse.json(
      { error: "Unable to load subscriber records." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  const subscribers = includeUnsubscribed
    ? listed.rows
    : listed.rows.filter((row) => row.confirmation_status !== "unsubscribed");

  if (format === "csv") {
    return new NextResponse(waitlistRowsToCsv(subscribers), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="rr-games-subscribers.csv"',
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.json(
    { configured: true, subscribers },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
