import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import {
  findWaitlistRecord,
  insertWaitlistRecord,
  reactivateWaitlistRecord,
  waitlistSuccessMessage,
} from "@/lib/waitlist/store";
import { stringifyWaitlistFailure } from "@/lib/waitlist/supabase-error";
import {
  checkRateLimit,
  extractClientIp,
  hashClientIp,
  isValidEmail,
  normalizeEmail,
} from "@/lib/waitlist/validation";

const MIN_HUMAN_SUBMIT_MS = 800;

interface WaitlistRequestBody {
  email?: unknown;
  consent?: unknown;
  company?: unknown; // Honeypot field (should always remain empty)
  startedAt?: unknown;
}

function genericSuccess() {
  return NextResponse.json(
    {
      status: "registered",
      message: waitlistSuccessMessage(),
    },
    { status: 200 }
  );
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
            "Early Access registration cannot save emails until the mailing-list database is connected. Please try again later.",
        },
        { status: 503 }
      );
    }

    const normalizedEmail = normalizeEmail(rawEmail);

    const lookup = await findWaitlistRecord(normalizedEmail);
    if (lookup.errorCode || lookup.diagnostic) {
      console.error(
        "[waitlist] lookup failed:",
        stringifyWaitlistFailure(lookup)
      );
      return NextResponse.json(
        {
          error:
            "Unable to process registration right now. Please try again shortly.",
          diagnostic: lookup.diagnostic,
        },
        { status: 500 }
      );
    }

    if (lookup.record) {
      if (lookup.record.confirmation_status === "unsubscribed") {
        const reactivated = await reactivateWaitlistRecord(lookup.record.id);
        if (!reactivated.ok) {
          console.error(
            "[waitlist] reactivation failed:",
            stringifyWaitlistFailure(reactivated)
          );
          return NextResponse.json(
            {
              error:
                "Could not complete your email registration. Please try again.",
              diagnostic: reactivated.diagnostic,
            },
            { status: 500 }
          );
        }
      }

      // Same success copy as a first-time signup so the form cannot be used
      // to discover whether an address is already on the list.
      return genericSuccess();
    }

    const inserted = await insertWaitlistRecord({
      emailNormalized: normalizedEmail,
      ipHash,
    });

    if (!inserted.ok) {
      console.error(
        "[waitlist] insert failed:",
        stringifyWaitlistFailure(inserted)
      );
      return NextResponse.json(
        {
          error:
            "We could not save your registration right now. Please try again later.",
          diagnostic: inserted.diagnostic,
        },
        { status: 500 }
      );
    }

    return genericSuccess();
  } catch (error) {
    console.error("[waitlist] unexpected error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
