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
    <section id="development" className="scroll-mt-48 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
        <span>LOG // DEVLOG.TXT &mdash; PROJECT STATUS &amp; FOCUS</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#18355c]">
          [SECTION 6.0] // DEVELOPMENT INFORMATION
        </p>
        <h2 className="mt-0.5 font-mono text-xl font-bold text-[#14130f] sm:text-2xl">
          Project Status &amp; Focus
        </h2>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse border border-[#6e6857] text-left">
            <thead>
              <tr className="bg-[#cfc7ae] font-mono text-[10px] uppercase tracking-[0.12em] text-[#1e1c16]">
                <th className="w-[150px] border border-[#6e6857] px-2.5 py-2">
                  PARAMETER
                </th>
                <th className="w-[165px] border border-[#6e6857] px-2.5 py-2">
                  CURRENT STATUS
                </th>
                <th className="border border-[#6e6857] px-2.5 py-2">NOTES</th>
              </tr>
            </thead>
            <tbody className="text-sm leading-relaxed sm:text-[15px]">
              {DEV_FACTS.map((item, idx) => (
                <tr
                  key={item.label}
                  className={idx % 2 === 0 ? "bg-[#f6f2e4]" : "bg-[#eae3cd]"}
                >
                  <td className="border border-[#6e6857] px-2.5 py-2.5 align-top font-mono text-[11px] font-semibold uppercase text-[#4d483b]">
                    {item.label}
                  </td>
                  <td className="border border-[#6e6857] px-2.5 py-2.5 align-top font-mono text-xs font-bold text-[#102542]">
                    {item.value}
                  </td>
                  <td className="border border-[#6e6857] px-2.5 py-2.5 align-top text-[#2a2821]">
                    {item.detail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
