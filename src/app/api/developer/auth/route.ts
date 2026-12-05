import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  DEV_SESSION_COOKIE,
  getDeveloperSession,
  getSessionCookieOptions,
  isDeveloperAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/auth/developer";
import {
  checkRateLimit,
  extractClientIp,
  hashClientIp,
} from "@/lib/waitlist/validation";

export async function GET() {
  const session = await getDeveloperSession();
  return NextResponse.json(
    {
      authenticated: session.authenticated,
      configured: isDeveloperAuthConfigured(),
      adminLabel: session.authenticated ? session.adminLabel : null,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: NextRequest) {
  const ipHash = hashClientIp(extractClientIp(request.headers));
  const rateCheck = checkRateLimit(`dev-auth:${ipHash}`);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Please wait a few minutes." },
      { status: 429, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!isDeveloperAuthConfigured()) {
    return NextResponse.json(
      {
        code: "AUTH_NOT_CONFIGURED",
        error:
          "Developer dashboard authentication is not configured in this environment.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const email = typeof body.email === "string" ? body.email : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!verifyAdminCredentials(email, password)) {
    return NextResponse.json(
      { error: "Invalid administrator credentials." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const adminLabel =
    email.trim() || process.env.DEVELOPER_ADMIN_EMAIL?.trim() || "R&R Admin";
  const token = createSessionToken(adminLabel);
  const response = NextResponse.json(
    { authenticated: true, adminLabel },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
  response.cookies.set(DEV_SESSION_COOKIE, token, getSessionCookieOptions());
  return response;
}

export async function DELETE() {
  const response = NextResponse.json(
    { authenticated: false },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
  response.cookies.set(DEV_SESSION_COOKIE, "", {
    ...getSessionCookieOptions(),
    maxAge: 0,
  });
  return response;
}
