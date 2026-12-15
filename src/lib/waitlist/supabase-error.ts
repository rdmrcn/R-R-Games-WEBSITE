/**
 * Safe PostgREST/Postgres diagnostics from supabase-js errors.
 * Never include emails, JWTs, API keys, or row payloads.
 */

const SENSITIVE_KEY =
  /^(email|email_normalized|authorization|apikey|api[_-]?key|token|jwt|password|secret|service[_-]?role|row|rows|data|payload|record|user|stack)$/i;

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const JWT_RE = /eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g;
const SB_KEY_RE = /\bsb_(?:secret|publishable|service)_+[A-Za-z0-9]+\b/g;

export interface SupabaseErrorDiagnostic {
  code?: string;
  message?: string;
  details?: string;
  hint?: string;
  status?: number;
  name?: string;
  [key: string]: string | number | boolean | undefined;
}

export interface WaitlistStoreFailure {
  errorCode?: string;
  diagnostic: SupabaseErrorDiagnostic;
}

function redactText(value: string): string {
  return value
    .replace(EMAIL_RE, "[redacted-email]")
    .replace(JWT_RE, "[redacted-jwt]")
    .replace(SB_KEY_RE, "[redacted-key]");
}

function asFiniteNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : undefined;
}

function asNonEmptyString(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? redactText(trimmed) : undefined;
}

function pruneUndefined(
  diagnostic: SupabaseErrorDiagnostic
): SupabaseErrorDiagnostic {
  for (const key of Object.keys(diagnostic)) {
    if (diagnostic[key] === undefined) {
      delete diagnostic[key];
    }
  }
  return diagnostic;
}

function fallbackMessage(error: unknown): string {
  if (error instanceof Error) {
    return redactText(error.toString());
  }
  try {
    const serialized = JSON.stringify(error);
    if (serialized && serialized !== "{}") {
      return redactText(serialized);
    }
  } catch {
    // circular or non-serializable
  }
  return "unknown error";
}

/**
 * Pull PostgREST/Postgres fields off a supabase-js error without leaking
 * emails, JWTs, keys, or row data. If `code` is missing, still keep
 * message / status / name so Vercel logs are not empty.
 */
export function describeSupabaseError(error: unknown): SupabaseErrorDiagnostic {
  if (error == null) {
    return { message: "unknown error" };
  }

  if (typeof error !== "object") {
    return { message: redactText(String(error)) };
  }

  const rec = error as Record<string, unknown>;
  const numericCode =
    typeof rec.code === "number" && Number.isFinite(rec.code)
      ? String(rec.code)
      : undefined;
  const diagnostic: SupabaseErrorDiagnostic = {
    code: asNonEmptyString(rec.code) ?? numericCode,
    message:
      asNonEmptyString(rec.message) ??
      (error instanceof Error ? asNonEmptyString(error.message) : undefined),
    details: asNonEmptyString(rec.details),
    hint: asNonEmptyString(rec.hint),
    status: asFiniteNumber(rec.status) ?? asFiniteNumber(rec.statusCode),
    name: asNonEmptyString(rec.name),
  };

  for (const [key, value] of Object.entries(rec)) {
    if (key in diagnostic && diagnostic[key] !== undefined) {
      continue;
    }
    if (SENSITIVE_KEY.test(key)) {
      continue;
    }
    if (typeof value === "string") {
      const redacted = asNonEmptyString(value);
      if (redacted) {
        diagnostic[key] = redacted;
      }
    } else if (typeof value === "number" && Number.isFinite(value)) {
      diagnostic[key] = value;
    } else if (typeof value === "boolean") {
      diagnostic[key] = value;
    }
  }

  pruneUndefined(diagnostic);

  if (Object.keys(diagnostic).length === 0) {
    diagnostic.message = fallbackMessage(error);
  }

  return diagnostic;
}

export function waitlistStoreFailure(error: unknown): WaitlistStoreFailure {
  const diagnostic = describeSupabaseError(error);
  return {
    ...(diagnostic.code ? { errorCode: diagnostic.code } : {}),
    diagnostic,
  };
}

export function unavailableWaitlistFailure(): WaitlistStoreFailure {
  return {
    errorCode: "UNAVAILABLE",
    diagnostic: {
      code: "UNAVAILABLE",
      message: "Supabase admin client is not configured",
    },
  };
}

export function stringifyWaitlistFailure(
  failure:
    | WaitlistStoreFailure
    | { errorCode?: string; diagnostic?: SupabaseErrorDiagnostic }
): string {
  return JSON.stringify(
    failure.diagnostic ?? { code: failure.errorCode ?? "UNKNOWN" }
  );
}
