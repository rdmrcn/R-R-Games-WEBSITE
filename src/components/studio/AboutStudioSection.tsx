import React from "react";
import { Cpu, Eye, Smartphone, Users } from "lucide-react";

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
      "Grounded psychological and survival horror driven by realistic lighting, spatial audio design, environmental puzzles, and unforgettable tension.",
    icon: Eye,
  },
  {
    code: "03",
    title: "Mobile Games",
    subtitle: "Focused Cross-Device Titles",
    description:
      "Clean, responsive mobile games built for smooth frame rates, intuitive controls, and accessible gameplay sessions anywhere.",
    icon: Smartphone,
  },
  {
    code: "04",
    title: "Automation Projects",
    subtitle: "Software Tools & Systems",
    description:
      "Custom software workflows, interactive production tooling, and practical automation projects engineered for speed and reliability.",
    icon: Cpu,
  },
];

export function AboutStudioSection() {
  return (
    <section
      id="studio"
      className="scroll-mt-20 border-b border-corp-border bg-corp-bg py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        {/* Clean Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-corp-silver">
            About R&amp;R Games
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
            What Our Studio Builds
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
            R&amp;R Games is an independent game development and software studio
            focused on delivering polished, atmospheric games and practical
            digital engineering across four core areas.
          </p>
        </div>

        {/* Symmetric 4-Column Equal-Height Studio Focus Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                  <p className="mt-3 text-sm leading-relaxed text-corp-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-corp-border pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                  R&amp;R Games Core Focus
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
