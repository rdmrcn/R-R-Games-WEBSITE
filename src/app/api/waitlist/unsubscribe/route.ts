import { NextRequest, NextResponse } from "next/server";
import {
  getSupabaseAdminClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import {
  checkRateLimit,
  extractClientIp,
  hashClientIp,
  isValidEmail,
  normalizeEmail,
} from "@/lib/waitlist/validation";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface UnsubscribeBody {
  token?: unknown;
  email?: unknown;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = extractClientIp(request.headers);
    const ipHash = hashClientIp(clientIp);
    const rateCheck = checkRateLimit(`unsubscribe:${ipHash}`);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
        }
      );
    }

    let body: UnsubscribeBody;
    try {
      body = (await request.json()) as UnsubscribeBody;
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const token = typeof body.token === "string" ? body.token.trim() : "";
    const rawEmail = typeof body.email === "string" ? body.email.trim() : "";

    if (!token && !rawEmail) {
      return NextResponse.json(
        { error: "Please provide your email address or unsubscribe token." },
        { status: 400 }
      );
    }

    if (token && !UUID_REGEX.test(token)) {
      return NextResponse.json(
        { error: "Invalid unsubscribe token format." },
        { status: 400 }
      );
    }

    if (!token && !isValidEmail(rawEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          code: "SUPABASE_NOT_CONFIGURED",
          error:
            "The mailing list database is currently being configured. Please try again once live registration is active.",
        },
        { status: 503 }
      );
    }

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Database service unavailable." },
        { status: 503 }
      );
    }

    const updatePayload = {
      confirmation_status: "unsubscribed" as const,
      unsubscribed_at: new Date().toISOString(),
    };

    const query = supabase.from("waitlist_subscribers").update(updatePayload);

    const { error } = token
      ? await query.eq("unsubscribe_token", token)
      : await query.eq("email_normalized", normalizeEmail(rawEmail));

    if (error) {
      console.error("[unsubscribe] update failed:", error.code);
      return NextResponse.json(
        { error: "Unable to process unsubscribe request right now." },
        { status: 500 }
      );
    }

    // Deliberately return a generic confirmation so email existence cannot be enumerated
    return NextResponse.json(
      {
        status: "unsubscribed",
        message:
          "If that record was present on our Early Access Notify list, it has been unsubscribed from future early-release notifications.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[unsubscribe] unexpected error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
