import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-corp-silver">
        404 // PAGE NOT FOUND
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
        The requested page could not be found.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-corp-muted">
        Return to the R&amp;R Games studio homepage or open the official
        Backrooms: Lost In Time page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-corp-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-corp-bg hover:bg-corp-silver"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>R&amp;R Games Home</span>
        </Link>
        <Link
          href="/games/backrooms-lost-in-time"
          className="inline-flex items-center gap-2 border border-corp-border bg-corp-surface px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-corp-ink hover:border-corp-silver"
        >
          <span>Backrooms: Lost In Time</span>
        </Link>
      </div>
    </div>
  );
}
