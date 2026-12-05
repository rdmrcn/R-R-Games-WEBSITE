"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, Lock } from "lucide-react";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";

interface DeveloperLoginClientProps {
  isAuthConfigured: boolean;
  requiresEmail: boolean;
}

export function DeveloperLoginClient({
  isAuthConfigured,
  requiresEmail,
}: DeveloperLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/developer/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || "Sign-in failed.");
        setLoading(false);
        return;
      }

      router.push("/developer/analytics");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-corp-bg text-corp-ink flex flex-col justify-between px-4 py-10 sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-corp-muted hover:text-corp-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to R&amp;R Games</span>
        </Link>

        <div className="mt-10 border border-corp-border bg-corp-surface">
          <div className="flex items-center justify-between border-b border-corp-border bg-corp-navy/60 px-6 py-4">
            <RRGamesLogo variant="compact" />
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-silver">
              <Lock className="h-3 w-3" />
              <span>Admin Only</span>
            </span>
          </div>

          <div className="p-6 sm:p-8">
            <h1 className="font-display text-2xl font-bold tracking-[-0.02em] text-corp-ink">
              Developer Analytics Login
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-corp-muted">
              Restricted internal administration portal for R&amp;R Games
              website traffic, interaction tracking, and early-release metrics.
            </p>

            {!isAuthConfigured && (
              <div
                role="status"
                className="mt-6 flex items-start gap-2.5 border border-corp-navy-accent bg-corp-navy/40 p-3.5 text-xs leading-relaxed text-corp-silver"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-corp-ink">
                    Admin Credentials Not Configured
                  </p>
                  <p className="mt-1 text-corp-muted">
                    Administrator sign-in is disabled in this environment until
                    server authentication credentials are configured by the
                    studio administrator.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="dev-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-corp-muted"
                >
                  Administrator Email {requiresEmail ? "(Required)" : "(Optional)"}
                </label>
                <input
                  id="dev-email"
                  type="email"
                  required={requiresEmail}
                  autoComplete="username"
                  placeholder="admin@studio"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading || !isAuthConfigured}
                  className="mt-2 w-full border border-corp-border bg-corp-bg px-3.5 py-3 text-sm text-corp-ink placeholder:text-corp-muted/50 focus:border-corp-silver focus:outline-none disabled:opacity-50"
                />
              </div>

              <div>
                <label
                  htmlFor="dev-password"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-corp-muted"
                >
                  Administrator Password
                </label>
                <input
                  id="dev-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading || !isAuthConfigured}
                  className="mt-2 w-full border border-corp-border bg-corp-bg px-3.5 py-3 text-sm text-corp-ink placeholder:text-corp-muted/50 focus:border-corp-silver focus:outline-none disabled:opacity-50"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 border border-red-400/35 bg-red-950/35 p-3 text-xs text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !isAuthConfigured}
                className="inline-flex w-full items-center justify-center gap-2 bg-corp-ink px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-corp-bg transition-colors hover:bg-corp-silver disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <span>Sign In to Dashboard</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <p className="mt-10 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted/70">
        R&amp;R Games Internal Administration &middot; Protected Route
      </p>
    </div>
  );
}
