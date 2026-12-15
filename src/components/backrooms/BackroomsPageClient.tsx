"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { GALLERY_ASSETS, type GameAsset } from "@/data/assets";
import { LEVEL_ARCHIVE } from "@/data/backrooms";
import type { GameSocialChannel } from "@/config/site";
import { trackEvent } from "@/lib/analytics/client";
import { BackroomsSubNav } from "./BackroomsSubNav";
import { BackroomsHero } from "./BackroomsHero";
import { BackroomsAboutSection } from "./BackroomsAboutSection";
import { BackroomsFeaturesSection } from "./BackroomsFeaturesSection";
import { BackroomsLevelsSection } from "./BackroomsLevelsSection";
import { BackroomsEntitiesSection } from "./BackroomsEntitiesSection";
import { BackroomsGallerySection } from "./BackroomsGallerySection";
import { BackroomsDevelopmentSection } from "./BackroomsDevelopmentSection";
import { BackroomsArchiveSection } from "./BackroomsArchiveSection";
import { BackroomsSteamSection } from "./BackroomsSteamSection";
import { EarlyReleaseSection } from "./EarlyReleaseSection";
import { BackroomsSocialsSection } from "./BackroomsSocialsSection";
import { BackroomsExpeditionBriefingSection } from "./BackroomsExpeditionBriefingSection";
import { BackroomsTeaserSection } from "./BackroomsTeaserSection";
import { ImageLightbox } from "./ImageLightbox";

interface BackroomsPageClientProps {
  isDatabaseConfigured: boolean;
  steamStoreUrl: string | null;
  socials: readonly GameSocialChannel[];
}

const SIDEBAR_LINKS = [
  { id: "about-game", file: "OVERVIEW.HTM", label: "Overview" },
  { id: "steam-wishlist", file: "STEAM.HTM", label: "Steam PC Release" },
  { id: "early-access", file: "NOTIFY.CGI", label: "Early Access Notify" },
  { id: "game-socials", file: "LINKS.HTM", label: "Official Channels" },
  { id: "more-fun-intel", file: "FUN_INTEL/", label: "More Fun Intel (9)" },
  { id: "levels", file: "LEAKED.DB", label: "Leaked Levels (Preview)" },
  { id: "entities", file: "THREAT_01.HTM", label: "Entities & Threats" },
  { id: "features", file: "SPECS.HTM", label: "Gameplay Features" },
  { id: "development", file: "DEVLOG.TXT", label: "Project Status" },
  { id: "archive", file: "TERM_07.EXE", label: "M.E.G. Terminal 07" },
  { id: "expedition-briefing", file: "DOC_01.HTM", label: "Expedition Briefing" },
  { id: "teaser", file: "TAPE_07.AVI", label: "Video Slot (Pending)" },
];

const SCROLL_TRACKED_IDS = [
  "about-game",
  "steam-wishlist",
  "early-access",
  "game-socials",
  "more-fun-intel",
  "levels",
  "entities",
  "features",
  "development",
  "archive",
  "expedition-briefing",
  "story",
  "teaser",
];

export function BackroomsPageClient({
  isDatabaseConfigured,
  steamStoreUrl,
  socials,
}: BackroomsPageClientProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>("about-game");

  useEffect(() => {
    trackEvent("backrooms_page_open", { game: "backrooms-lost-in-time" });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const offset = 235;
      let current = SCROLL_TRACKED_IDS[0];
      for (const id of SCROLL_TRACKED_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelectAsset = (asset: GameAsset) => {
    const idx = GALLERY_ASSETS.findIndex((item) => item.id === asset.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <div id="top" className="retro-desktop-bg min-h-screen py-3 sm:py-5 lg:py-6">
      <div className="mx-auto w-[97%] max-w-[1980px] px-1.5 sm:px-3 lg:px-4">
        {/* Outer Classic Late-90s / Early-2000s Boxed Browser Portal Frame */}
        <div className="retro-window">
          {/* Top Retro Browser Chrome + Directory Strip */}
          <BackroomsSubNav activeSection={activeSection} />

          {/* Retro Masthead Banner + Featured Game Identity */}
          <BackroomsHero />

          {/* Classic 2-Column Old-Web Frameset (Left Directory + Right Document Feed) */}
          <div className="grid grid-cols-1 gap-5 p-3.5 sm:p-5 lg:grid-cols-[305px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-6 lg:p-6">
            {/* LEFT SIDEBAR: Classic Retro Site Directory & Telemetry */}
            <aside
              aria-label="M.E.G. Archive Directory"
              className="space-y-4 lg:sticky lg:top-[218px]"
            >
              {/* Window 1: Main Directory Index */}
              <div className="retro-window">
                <div className="retro-titlebar flex items-center justify-between px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
                  <span>DIRECTORY.IDX</span>
                  <span className="flex gap-1" aria-hidden="true">
                    <span className="retro-win-btn">_</span>
                    <span className="retro-win-btn">×</span>
                  </span>
                </div>
                <nav
                  aria-label="Backrooms archive directory"
                  className="bg-[#efe9d6] p-3 font-mono text-sm"
                >
                  <ul className="space-y-1.5">
                    {SIDEBAR_LINKS.map((item) => {
                      const isActive =
                        activeSection === item.id ||
                        (item.id === "expedition-briefing" &&
                          activeSection === "story");
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className={`flex items-center gap-2 px-2.5 py-2 leading-tight transition-colors ${
                              isActive
                                ? "bg-[#18355c] font-bold text-[#f7e9a8]"
                                : "text-[#103673] underline decoration-[#103673]/50 underline-offset-2 hover:bg-[#ded6be] hover:text-[#7c2511]"
                            }`}
                          >
                            <span aria-hidden="true">
                              {isActive ? "»" : "■"}
                            </span>
                            <span className="truncate">{item.label}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              {/* Window 2: CRT Terminal Status Readout */}
              <div className="retro-window">
                <div className="retro-titlebar-dark flex items-center justify-between px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
                  <span>SYSTEM_INFO.TXT</span>
                  <span className="retro-blink text-[#d9c378]">●</span>
                </div>
                <div className="retro-inset-dark retro-crt-scanlines m-2 p-3.5 font-mono text-[13px] leading-relaxed text-[#d9d5bc]">
                  <p className="font-bold text-[#e6c96c]">M.E.G. ARCHIVE NODE #07</p>
                  <p className="mt-1.5 text-[#a9c89f]">STATUS: ONLINE</p>
                  <p>TITLE: BLIT (PC)</p>
                  <p>STUDIO: R&amp;R GAMES</p>
                  <p>MODE: SOLO / CO-OP</p>
                  <p>STORE: STEAM (SOON)</p>
                  <p className="mt-2 border-t border-[#2d342a] pt-2 text-[#b6b097]">
                    DECLASSIFIED: 05 SECTORS (MORE HIDDEN)
                  </p>
                </div>
              </div>

              {/* Window 3: Sector Quick-Jump Files */}
              <div className="retro-window hidden lg:block">
                <div className="retro-titlebar-amber flex items-center justify-between px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
                  <span>LEAKED_SECTORS.DAT</span>
                  <span className="retro-win-btn" aria-hidden="true">
                    ≡
                  </span>
                </div>
                <div className="bg-[#efe9d6] p-3 font-mono text-[13px]">
                  <ul className="divide-y divide-[#c6bea6]">
                    {LEVEL_ARCHIVE.map((lvl) => (
                      <li key={lvl.id} className="py-2">
                        <a
                          href={`#sector-${lvl.id}`}
                          className="flex items-center justify-between gap-2 text-[#103673] underline underline-offset-2 hover:text-[#7c2511]"
                        >
                          <span className="truncate font-medium">{lvl.name}</span>
                          <span className="shrink-0 text-xs text-[#5c5749] no-underline">
                            [{lvl.recordCode.replace("REC // ", "")}]
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Window 4: Quick Action Buttons */}
              <div className="retro-window p-3">
                <div className="flex flex-col gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em]">
                  <a
                    href="#early-access"
                    className="retro-btn-primary block px-3.5 py-2.5 text-center"
                  >
                    &gt; Early Access Notify
                  </a>
                  <a
                    href="#teaser"
                    className="retro-btn-yellow block px-3.5 py-2.5 text-center"
                  >
                    &gt; Video Archive Slot
                  </a>
                  <Link
                    href="/"
                    className="retro-btn block px-3.5 py-2 text-center"
                  >
                    &larr; R&amp;R Games Home
                  </Link>
                </div>
              </div>

              {/* Classic 88x31 Late-90s Web Micro-Badges */}
              <div className="retro-inset hidden p-2.5 text-center font-mono text-xs uppercase tracking-[0.08em] lg:block">
                <div className="grid grid-cols-2 gap-2">
                  <div className="border border-[#1f2937] bg-[#102542] px-1.5 py-1.5 font-bold text-[#f3e3a2]">
                    M.E.G. ARCHIVE
                  </div>
                  <div className="border border-[#5a4515] bg-[#d4b85e] px-1.5 py-1.5 font-bold text-[#151410]">
                    BLIT // PC
                  </div>
                  <div className="border border-[#3f3d33] bg-[#242621] px-1.5 py-1.5 text-[#dcd7c2]">
                    R&amp;R GAMES
                  </div>
                  <div className="border border-[#5c5848] bg-[#e3dcc4] px-1.5 py-1.5 text-[#2b2922]">
                    WIDE ARCHIVE
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN DOCUMENT COLUMN: Classic Archival HTML Documents */}
            <div className="min-w-0 space-y-5">
              <BackroomsAboutSection />
              <BackroomsSteamSection steamStoreUrl={steamStoreUrl} />
              <EarlyReleaseSection
                isDatabaseConfigured={isDatabaseConfigured}
                steamStoreUrl={steamStoreUrl}
              />
              <BackroomsSocialsSection socials={socials} />
              <BackroomsGallerySection
                onSelectAsset={handleSelectAsset}
                selectedAssetId={
                  lightboxIndex !== null
                    ? GALLERY_ASSETS[lightboxIndex]?.id ?? null
                    : null
                }
              />
              <BackroomsLevelsSection onSelectAsset={handleSelectAsset} />
              <BackroomsEntitiesSection onSelectAsset={handleSelectAsset} />
              <BackroomsFeaturesSection />
              <BackroomsDevelopmentSection />
              <BackroomsArchiveSection />
              <BackroomsExpeditionBriefingSection
                onSelectAsset={handleSelectAsset}
              />
              <BackroomsTeaserSection />
            </div>
          </div>

          {/* Classic Bottom Browser Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#f4f0e1] bg-[#cec7b1] px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-[#2c2921]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="retro-inset px-2 py-0.5 text-[#151410]">
                EOF // INDEX.HTM
              </span>
              <span className="retro-inset px-2 py-0.5 text-[#3b372b]">
                BACKROOMS: LOST IN TIME &middot; PUBLISHED BY R&amp;R GAMES
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a href="#top" className="retro-btn px-2 py-0.5 font-bold">
                &#9650; BACK TO TOP
              </a>
              <Link href="/" className="retro-btn px-2 py-0.5 font-bold">
                &larr; R&amp;R GAMES
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox
        assets={GALLERY_ASSETS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
