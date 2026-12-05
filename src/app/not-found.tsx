import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-studio-brass">
        404 // SECTOR NOT FOUND
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-studio-ink sm:text-4xl">
        This corridor leads nowhere.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-studio-muted">
        The page you requested could not be located. Return to the R&amp;R Games
        homepage or open the official Backrooms: Lost In Time page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-studio-ink px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0b0b0a] hover:bg-archive-ochre"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>R&amp;R Games Home</span>
        </Link>
        <Link
          href="/games/backrooms-lost-in-time"
          className="inline-flex items-center gap-2 border border-studio-rule px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-studio-ink hover:border-studio-brass hover:text-studio-brass"
        >
          <span>Backrooms: Lost In Time</span>
        </Link>
      </div>
    </div>
  );
}
