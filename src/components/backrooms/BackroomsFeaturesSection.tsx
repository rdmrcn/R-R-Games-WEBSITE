import React from "react";
import { GAMEPLAY_FEATURES } from "@/data/backrooms";

export function BackroomsFeaturesSection() {
  return (
    <section id="features" className="scroll-mt-56 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
        <span>DOCUMENT 05 // SPECS.HTM &mdash; GAMEPLAY FEATURES</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8e8772] pb-3">
          <div>
            <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
              [SECTION 5.0] // CORE SYSTEMS
            </p>
            <h2 className="mt-1 font-mono text-2xl font-bold text-[#14130f] sm:text-[1.8rem]">
              Explore, Investigate &amp; Survive Together
            </h2>
          </div>
          <span className="font-mono text-xs font-semibold uppercase text-[#544f42]">
            6 LOGGED SYSTEMS
          </span>
        </div>

        <div className="mt-4">
          {/* Classic Striped HTML Specification Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-[#6e6857] text-left">
              <thead>
                <tr className="bg-[#cfc7ae] font-mono text-xs uppercase tracking-[0.1em] text-[#1e1c16]">
                  <th className="w-[84px] border border-[#6e6857] px-3 py-2.5">
                    CODE
                  </th>
                  <th className="w-[205px] border border-[#6e6857] px-3 py-2.5">
                    SYSTEM
                  </th>
                  <th className="border border-[#6e6857] px-3 py-2.5">
                    FIELD DESCRIPTION
                  </th>
                </tr>
              </thead>
              <tbody className="text-[15px] leading-relaxed sm:text-base">
                {GAMEPLAY_FEATURES.map((feature, index) => (
                  <tr
                    key={feature.code}
                    className={index % 2 === 0 ? "bg-[#f6f2e4]" : "bg-[#eae3cd]"}
                  >
                    <td className="border border-[#6e6857] px-3 py-3 align-top font-mono text-[13px] font-bold text-[#8a5b14]">
                      {feature.code}
                    </td>
                    <td className="border border-[#6e6857] px-3 py-3 align-top font-mono text-sm font-bold text-[#14130f]">
                      {feature.title}
                    </td>
                    <td className="border border-[#6e6857] px-3 py-3 align-top text-[#2b2922]">
                      {feature.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
