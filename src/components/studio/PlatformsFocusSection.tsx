import React from "react";
import { Cpu, Eye, Smartphone, Users } from "lucide-react";
import {
  AppleLogo,
  GooglePlayLogo,
  SteamLogo,
} from "@/components/icons/BrandIcons";

const STUDIO_FOCUSES = [
  {
    code: "01",
    title: "Multiplayer Games",
    subtitle: "Co-op & Networked Play",
    description:
      "Online cooperative and multiplayer experiences engineered around team coordination, shared tension, and replayable sessions with friends.",
    icon: Users,
  },
  {
    code: "02",
    title: "High-Quality Horror Games",
    subtitle: "Atmospheric Survival Horror",
    description:
      "Grounded psychological and survival horror driven by realistic lighting, spatial audio design, environmental puzzles, and sustained tension.",
    icon: Eye,
  },
  {
    code: "03",
    title: "Mobile Games & Apps",
    subtitle: "Google Play & Apple iOS",
    description:
      "Clean, responsive mobile games and practical applications built for smooth frame rates, sharp interfaces, and effortless daily play.",
    icon: Smartphone,
  },
  {
    code: "04",
    title: "Automation Projects",
    subtitle: "Software Tools & Systems",
    description:
      "Custom software workflows, interactive production tooling, and reliable automation systems supporting digital teams and studio pipelines.",
    icon: Cpu,
  },
];

export function PlatformsFocusSection() {
  return (
    <section
      id="platforms"
      className="scroll-mt-20 border-b border-corp-border bg-corp-bg py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        {/* Clean Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-corp-silver">
            Platforms &amp; Core Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
            Built for Steam PC, Mobile &amp; Automation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
            Our studio is mainly focused on building high-quality multiplayer
            and horror games for Steam, while also developing mobile games,
            apps, and automation projects across Android and iOS.
          </p>
        </div>

        {/* Symmetric 2-Column Platform Cards: Steam PC Primary + Mobile Games & Apps (Google Play & iOS) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Steam PC — Studio Primary Focus */}
          <div className="flex flex-col justify-between border border-corp-navy-accent/80 bg-corp-surface p-7 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center border border-corp-navy-accent bg-[#121926] text-white">
                  <SteamLogo className="h-8 w-8" />
                </div>
                <span className="border border-corp-navy-accent bg-corp-navy/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-corp-silver">
                  Primary Focus &middot; PC
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-corp-ink">
                Mainly Focused on Building for Steam
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
                PC gaming on{" "}
                <strong className="font-semibold text-corp-ink">Steam</strong>{" "}
                is the centerpiece of R&amp;R Games. We engineer atmospheric
                cooperative multiplayer and high-quality horror games built for
                desktop performance, crisp visual fidelity, and immersive sound
                design.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2 border-t border-corp-border pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-silver">
              <span className="border border-corp-border bg-corp-bg px-2.5 py-1">
                Steam PC Releases
              </span>
              <span className="border border-corp-border bg-corp-bg px-2.5 py-1">
                Multiplayer Co-op
              </span>
              <span className="border border-corp-border bg-corp-bg px-2.5 py-1">
                High-Quality Horror
              </span>
            </div>
          </div>

          {/* Card 2: Mobile Games & Apps — Google Play & Apple iOS */}
          <div className="flex flex-col justify-between border border-corp-border bg-corp-surface p-7 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    title="Google Play (Android)"
                    className="flex h-14 w-14 items-center justify-center border border-corp-border bg-corp-bg text-corp-ink"
                  >
                    <GooglePlayLogo className="h-7 w-7" />
                  </div>
                  <div
                    title="Apple iOS / App Store"
                    className="flex h-14 w-14 items-center justify-center border border-corp-border bg-corp-bg text-corp-ink"
                  >
                    <AppleLogo className="h-7 w-7" />
                  </div>
                </div>
                <span className="border border-corp-border bg-corp-bg px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                  Android &amp; iOS
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-corp-ink">
                Mobile Games, Apps &amp; Automation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
                Beyond Steam PC titles, R&amp;R Games builds focused{" "}
                <strong className="font-semibold text-corp-ink">
                  mobile games and applications
                </strong>{" "}
                for{" "}
                <strong className="font-semibold text-corp-ink">
                  Google Play
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-corp-ink">iOS</strong>,
                alongside custom automation software engineered for modern
                workflows.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2 border-t border-corp-border pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-silver">
              <span className="border border-corp-border bg-corp-bg px-2.5 py-1">
                Google Play
              </span>
              <span className="border border-corp-border bg-corp-bg px-2.5 py-1">
                Apple iOS
              </span>
              <span className="border border-corp-border bg-corp-bg px-2.5 py-1">
                Mobile Apps &amp; Automation
              </span>
            </div>
          </div>
        </div>

        {/* Symmetric 4-Column Studio Core Pillars Grid */}
        <div
          id="studio"
          className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STUDIO_FOCUSES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="flex flex-col justify-between border border-corp-border bg-corp-surface p-6 transition-colors hover:border-corp-silver/60 hover:bg-corp-navy/35"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center border border-corp-border bg-corp-bg text-corp-silver">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-corp-muted">
                      {item.code}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-corp-silver">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-corp-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-corp-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-corp-border pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                  R&amp;R Games Pillar
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
