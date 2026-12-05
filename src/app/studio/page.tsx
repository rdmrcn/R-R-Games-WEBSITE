import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { BRAND_ASSETS } from "@/data/branding";
import { AboutStudioSection } from "@/components/studio/AboutStudioSection";
import { ContactSection } from "@/components/studio/ContactSection";

export const metadata: Metadata = {
  title: "Studio & Brand Identity",
  description:
    "About R&R Games — our independent game development philosophy, multi-title publishing vision, and official press & brand assets.",
  alternates: { canonical: "/studio" },
};

const PRESS_ASSETS = [
  {
    title: "R&R Games — Transparent Logo (PNG)",
    format: "PNG · Transparent",
    href: BRAND_ASSETS.transparentPng,
    preview: BRAND_ASSETS.transparentSvg,
    darkBg: true,
  },
  {
    title: "R&R Games — Flat Corporate Logo (SVG)",
    format: "SVG · Vector",
    href: BRAND_ASSETS.flatLogoSvg,
    preview: BRAND_ASSETS.flatLogoSvg,
    darkBg: true,
  },
  {
    title: "R&R Games — 3D Presentation Emblem (PNG)",
    format: "PNG · High-Res",
    href: BRAND_ASSETS.dimensional3dPng,
    preview: BRAND_ASSETS.dimensional3dWebp,
    darkBg: true,
  },
  {
    title: "Backrooms: Lost In Time — Transparent Logo (PNG)",
    format: "PNG · Transparent",
    href: BRAND_ASSETS.blitLogoTransparentPng,
    preview: BRAND_ASSETS.blitLogoPrimarySvg,
    darkBg: true,
  },
];

export default function StudioPage() {
  return (
    <div className="bg-corp-bg text-corp-ink">
      {/* Studio Overview Header */}
      <section className="border-b border-corp-border bg-corp-bg py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
                R&amp;R Games // Company Overview
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-corp-ink sm:text-5xl">
                Independent Development &amp; Publishing Studio
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-corp-muted sm:text-base">
                R&amp;R Games creates original interactive worlds defined by
                distinctive atmosphere, clear design intent, and focused player
                experiences.
              </p>
              <div className="mt-5">
                <Link
                  href="/games"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-corp-silver underline decoration-corp-navy-accent underline-offset-4 hover:text-white"
                >
                  <span>Browse Games Catalog</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutStudioSection />

      {/* Press & Official Brand Kit Section */}
      <section
        id="press-kit"
        className="border-b border-corp-border bg-corp-bg py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 border-b border-corp-border pb-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
                Press &amp; Media Resources
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
                Official Brand Assets
              </h2>
            </div>
            <p className="md:col-span-6 md:max-w-lg md:justify-self-end text-sm leading-relaxed text-corp-muted">
              Approved R&amp;R Games corporate marks and Backrooms: Lost In Time
              title logos prepared for press coverage, festival listings, and
              partner presentations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PRESS_ASSETS.map((asset) => (
              <div
                key={asset.title}
                className="flex flex-col justify-between border border-corp-border bg-corp-surface"
              >
                <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-[#0c0e13] p-8">
                  <div className="relative h-full w-full">
                    <Image
                      src={asset.preview}
                      alt={asset.title}
                      fill
                      unoptimized={asset.preview.endsWith(".svg")}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-corp-border px-5 py-4">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-corp-ink">
                      {asset.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                      {asset.format}
                    </p>
                  </div>

                  <a
                    href={asset.href}
                    download
                    className="inline-flex items-center gap-1.5 border border-corp-navy-accent bg-corp-navy px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-corp-ink transition-colors hover:border-corp-silver hover:bg-corp-navy-accent"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
