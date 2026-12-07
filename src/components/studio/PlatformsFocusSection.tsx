import React from "react";
import { Cpu, Eye, Smartphone, Users } from "lucide-react";
import {
  AppleLogo,
  GooglePlayLogo,
  SteamLogo,
} from "@/components/icons/BrandIcons";

const CORE_PILLARS = [
  {
    code: "01",
    title: "Multiplayer Games",
    description:
      "Cooperative online games designed around communication, tension, and memorable sessions with friends.",
    icon: Users,
  },
  {
    code: "02",
    title: "High-Quality Horror",
    description:
      "Atmospheric survival horror powered by lighting, sound design, environmental puzzles, and grounded dread.",
    icon: Eye,
  },
  {
    code: "03",
    title: "Mobile Games & Apps",
    description:
      "Focused Android and iOS experiences engineered for smooth performance and clean usability.",
    icon: Smartphone,
  },
  {
    code: "04",
    title: "Automation Projects",
    description:
      "Practical software tooling and digital automation systems built for speed and reliability.",
    icon: Cpu,
  },
];

export function PlatformsFocusSection() {
  return (
    <section
      id="platforms"
      className="scroll-mt-20 border-b border-white/[0.07] bg-[#0a0c11] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Clean Editorial Header Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-corp-silver">
              02 // Platforms &amp; Capabilities
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Built Primarily for Steam.{" "}
              <span className="text-corp-silver/80">
                Expanding to Mobile &amp; Automation.
              </span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-corp-muted sm:text-[15px] lg:col-span-5 lg:pb-1">
            PC development on Steam leads our creative slate, complemented by
            dedicated mobile games, apps for Google Play and iOS, and bespoke
            automation engineering.
          </p>
        </div>

        {/* High-Craft 2-Column Platform Bento Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Primary Focus: Steam PC */}
          <div className="relative overflow-hidden border border-white/[0.1] bg-gradient-to-br from-[#141c2b] via-[#11151e] to-[#0c0e14] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#34445c]/25 blur-3xl"
            />
            <div className="relative flex items-center justify-between gap-4">
              <div className="flex h-14 w-14 items-center justify-center border border-white/15 bg-white/[0.06] text-white">
                <SteamLogo className="h-8 w-8" />
              </div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f3de8a]">
                Primary Focus &middot; PC
              </span>
            </div>

            <h3 className="relative mt-8 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Mainly Focused on Steam
            </h3>
            <p className="relative mt-3.5 max-w-lg text-sm leading-relaxed text-[#b7becb] sm:text-[15px]">
              Our core studio pipeline is dedicated to building atmospheric
              multiplayer and high-quality horror games for PC on{" "}
              <strong className="font-semibold text-white">Steam</strong>—tuned
              for desktop fidelity, spatial sound, and cooperative play.
            </p>

            <div className="relative mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/[0.09] pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-corp-silver">
              <span>Steam PC Native</span>
              <span>&middot;</span>
              <span>Online Co-op</span>
              <span>&middot;</span>
              <span>Atmospheric Horror</span>
            </div>
          </div>

          {/* Mobile Division: Google Play & Apple iOS */}
          <div className="relative overflow-hidden border border-white/[0.09] bg-gradient-to-br from-[#161922] via-[#11141c] to-[#0c0e14] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#2a3344]/20 blur-3xl"
            />
            <div className="relative flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  title="Google Play (Android)"
                  className="flex h-14 w-14 items-center justify-center border border-white/12 bg-white/[0.05] text-white"
                >
                  <GooglePlayLogo className="h-7 w-7" />
                </div>
                <div
                  title="Apple iOS / App Store"
                  className="flex h-14 w-14 items-center justify-center border border-white/12 bg-white/[0.05] text-white"
                >
                  <AppleLogo className="h-7 w-7" />
                </div>
              </div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-corp-silver">
                Android &amp; iOS
              </span>
            </div>

            <h3 className="relative mt-8 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Mobile Games, Apps &amp; Automation
            </h3>
            <p className="relative mt-3.5 max-w-lg text-sm leading-relaxed text-[#b7becb] sm:text-[15px]">
              Alongside our PC titles, R&amp;R Games builds responsive{" "}
              <strong className="font-semibold text-white">
                mobile games and applications
              </strong>{" "}
              for{" "}
              <strong className="font-semibold text-white">Google Play</strong>{" "}
              and <strong className="font-semibold text-white">Apple iOS</strong>,
              paired with modern software automation projects.
            </p>

            <div className="relative mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/[0.09] pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-corp-silver">
              <span>Google Play</span>
              <span>&middot;</span>
              <span>Apple iOS</span>
              <span>&middot;</span>
              <span>Automation Systems</span>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Studio Capabilities Row */}
        <div
          id="studio"
          className="mt-10 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {CORE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="flex flex-col justify-between p-6 transition-colors hover:bg-white/[0.025] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-corp-silver">
                    <Icon className="h-5 w-5" />
                    <span className="font-mono text-[11px] tracking-[0.18em] text-corp-muted">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-corp-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
