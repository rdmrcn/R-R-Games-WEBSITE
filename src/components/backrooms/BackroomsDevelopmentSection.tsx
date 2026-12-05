import React from "react";

const DEV_FACTS = [
  {
    label: "Current Stage",
    value: "Active Development",
    detail:
      "Core levels, cooperative gameplay loops, environmental puzzles, and atmospheric audio/lighting are actively being built and refined.",
  },
  {
    label: "Planned Platform",
    value: "PC (Steam)",
    detail:
      "Backrooms: Lost In Time is being developed for PC release via Steam. The official store page will open ahead of release.",
  },
  {
    label: "Play Style",
    value: "Single-Player & Co-op",
    detail:
      "Designed for solo immersion or cooperative exploration with friends as a stranded M.E.G. research crew.",
  },
  {
    label: "Early-Release Access",
    value: "Research List Signups Open",
    detail:
      "Interested players can join the M.E.G. Research List below for release notifications and a chance at early-access opportunities.",
  },
];

export function BackroomsDevelopmentSection() {
  return (
    <section
      id="development"
      className="border-b border-blit-rule bg-white py-20 text-blit-ink sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-blit-blue">
              Development Information
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-blit-ink sm:text-4xl">
              Project Status &amp; Focus
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-blit-ink-soft">
              Transparent overview of where Backrooms: Lost In Time currently
              stands under development at R&amp;R Games.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-blit-rule border-y border-blit-ink/20">
              {DEV_FACTS.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-blit-grey sm:col-span-3">
                    {item.label}
                  </span>
                  <strong className="font-display text-sm font-bold text-blit-ink sm:col-span-3">
                    {item.value}
                  </strong>
                  <p className="text-sm leading-relaxed text-blit-ink-soft sm:col-span-6">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
