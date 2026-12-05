"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";

interface UnsubscribeClientProps {
  initialToken?: string;
  isDatabaseConfigured: boolean;
}

export function UnsubscribeClient({
  initialToken,
  isDatabaseConfigured,
}: UnsubscribeClientProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function submitUnsubscribe(payload: { token?: string; email?: string }) {
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setMessage(
          data.error || "Unable to complete your unsubscribe request."
        );
        return;
      }

      setStatus("success");
      setMessage(
        data.message || "Your unsubscribe request has been processed."
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 sm:py-24">
      <Link
        href="/games/backrooms-lost-in-time"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-corp-muted hover:text-corp-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Backrooms: Lost In Time</span>
      </Link>

      <div className="mt-10 border border-corp-border bg-corp-surface p-6 sm:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
          Email Preferences
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-corp-ink sm:text-3xl">
          Unsubscribe from Notifications
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-corp-muted">
          Remove your email address from the{" "}
          <strong className="font-medium text-corp-ink">
            Backrooms: Lost In Time
          </strong>{" "}
          early-release notification list.
        </p>

        {!isDatabaseConfigured && (
          <div className="mt-6 flex items-start gap-2.5 border border-corp-navy-accent bg-corp-navy/40 p-3.5 text-xs leading-relaxed text-corp-silver">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              The mailing list database is currently being configured, so live
              unsubscribe requests are temporarily inactive.
            </span>
          </div>
        )}

        {initialToken ? (
          <div className="mt-7 space-y-4">
            <p className="font-mono text-xs text-corp-muted">
              Unsubscribe token detected from your link.
            </p>
            <button
              type="button"
              disabled={status === "loading"}
              onClick={() => submitUnsubscribe({ token: initialToken })}
              className="inline-flex w-full items-center justify-center gap-2 bg-corp-ink px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-corp-bg transition-colors hover:bg-corp-silver disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Confirm Unsubscribe</span>
              )}
            </button>
          </div>
        ) : (
          <form
            className="mt-7 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              submitUnsubscribe({ email });
            }}
          >
            <div>
              <label
                htmlFor="unsubscribe-email"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-corp-muted"
              >
                Registered Email Address
              </label>
              <input
                id="unsubscribe-email"
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "loading"}
                className="mt-2 w-full border border-corp-border bg-corp-bg px-4 py-3 text-sm text-corp-ink placeholder:text-corp-muted/60 focus:border-corp-silver focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex w-full items-center justify-center gap-2 bg-corp-ink px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-corp-bg transition-colors hover:bg-corp-silver disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Unsubscribe Email</span>
              )}
            </button>
          </form>
        )}

        {status === "success" && message && (
          <div
            role="status"
            className="mt-5 flex items-start gap-2.5 border border-emerald-500/40 bg-emerald-950/30 p-3.5 text-xs leading-relaxed text-emerald-200"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>{message}</span>
          </div>
        )}

        {status === "error" && message && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 border border-red-400/35 bg-red-950/30 p-3.5 text-xs leading-relaxed text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{message}</span>
          </div>
        )}
      </div>
    </div>
  );
}
