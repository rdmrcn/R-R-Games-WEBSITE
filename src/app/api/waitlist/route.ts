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

const GAME_SLUG = "backrooms-lost-in-time";
const MIN_HUMAN_SUBMIT_MS = 800;

interface WaitlistRequestBody {
  email?: unknown;
  consent?: unknown;
  company?: unknown; // Honeypot field (should always remain empty)
  startedAt?: unknown;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = extractClientIp(request.headers);
    const ipHash = hashClientIp(clientIp);

    const rateCheck = checkRateLimit(`waitlist:${ipHash}`);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many registration attempts from this connection. Please wait a few minutes before trying again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfterSeconds),
          },
        }
      );
    }

    let body: WaitlistRequestBody;
    try {
      body = (await request.json()) as WaitlistRequestBody;
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Honeypot anti-bot check
    if (typeof body.company === "string" && body.company.trim().length > 0) {
      return NextResponse.json(
        { error: "Automated submission rejected." },
        { status: 400 }
      );
    }

    // Basic submission timing check against instant bot posts
    if (
      typeof body.startedAt === "number" &&
      Date.now() - body.startedAt < MIN_HUMAN_SUBMIT_MS
    ) {
      return NextResponse.json(
        { error: "Please take a moment before submitting the form." },
        { status: 400 }
      );
    }

    const rawEmail = typeof body.email === "string" ? body.email : "";
    if (!isValidEmail(rawEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (body.consent !== true) {
      return NextResponse.json(
        {
          error:
            "Please confirm your consent to receive Backrooms: Lost In Time updates.",
        },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          code: "SUPABASE_NOT_CONFIGURED",
          error:
            "Early-release registration is not active yet because the mailing list database is still being configured. Please check back shortly.",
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

    const normalizedEmail = normalizeEmail(rawEmail);

    // Check existing record so re-subscribing or duplicate emails are handled cleanly
    const { data: existing, error: lookupError } = await supabase
      .from("waitlist_subscribers")
      .select("id, confirmation_status")
      .eq("game_slug", GAME_SLUG)
      .eq("email_normalized", normalizedEmail)
      .maybeSingle();

    if (lookupError) {
      console.error("[waitlist] lookup failed:", lookupError.code);
      return NextResponse.json(
        {
          error:
            "Unable to process registration right now. Please try again shortly.",
        },
        { status: 500 }
      );
    }

    if (existing) {
      if (existing.confirmation_status === "unsubscribed") {
        const { error: reactivateError } = await supabase
          .from("waitlist_subscribers")
          .update({
            confirmation_status: "pending",
            consent_given: true,
            consent_at: new Date().toISOString(),
            unsubscribed_at: null,
          })
          .eq("id", existing.id);

        if (reactivateError) {
          console.error("[waitlist] reactivation failed:", reactivateError.code);
          return NextResponse.json(
            {
              error:
                "Could not reactivate your email registration. Please try again.",
            },
            { status: 500 }
          );
        }

        return NextResponse.json(
          {
            status: "reactivated",
            message:
              "Welcome back. Your email has been re-added to the Backrooms: Lost In Time Early Access Notify list.",
          },
          { status: 200 }
        );
      }

      return NextResponse.json(
        {
          code: "DUPLICATE_EMAIL",
          error:
            "This email address is already registered on the Backrooms: Lost In Time Early Access Notify list.",
        },
        { status: 409 }
      );
    }

    const { error: insertError } = await supabase
      .from("waitlist_subscribers")
      .insert({
        email: normalizedEmail,
        game_slug: GAME_SLUG,
        consent_given: true,
        consent_at: new Date().toISOString(),
        consent_version: "v1",
        confirmation_status: "pending",
        source_ip_hash: ipHash,
      });

    if (insertError) {
      if (insertError.code === "23505") {
        return NextResponse.json(
          {
            code: "DUPLICATE_EMAIL",
            error:
              "This email address is already registered on the Backrooms: Lost In Time Early Access Notify list.",
          },
          { status: 409 }
        );
      }

      console.error("[waitlist] insert failed:", insertError.code);
      return NextResponse.json(
        {
          error:
            "We could not save your registration right now. Please try again later.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        status: "registered",
        message:
          "You're registered for Early Access Notify. You'll receive early-release notifications, major announcements, and a chance for early access.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[waitlist] unexpected error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
