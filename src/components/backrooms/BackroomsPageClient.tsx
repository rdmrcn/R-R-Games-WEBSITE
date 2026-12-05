"use client";

import React, { useEffect, useState } from "react";
import { GALLERY_ASSETS, type GameAsset } from "@/data/assets";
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
import { BackroomsTeaserSection } from "./BackroomsTeaserSection";
import { BackroomsSteamSection } from "./BackroomsSteamSection";
import { EarlyReleaseSection } from "./EarlyReleaseSection";
import { BackroomsSocialsSection } from "./BackroomsSocialsSection";
import { ImageLightbox } from "./ImageLightbox";

interface BackroomsPageClientProps {
  isDatabaseConfigured: boolean;
  steamStoreUrl: string | null;
  socials: readonly GameSocialChannel[];
}

export function BackroomsPageClient({
  isDatabaseConfigured,
  steamStoreUrl,
  socials,
}: BackroomsPageClientProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    trackEvent("backrooms_page_open", { game: "backrooms-lost-in-time" });
  }, []);

  const handleSelectAsset = (asset: GameAsset) => {
    const idx = GALLERY_ASSETS.findIndex((item) => item.id === asset.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <div className="bg-blit-black">
      <BackroomsSubNav />
      <BackroomsHero onSelectAsset={handleSelectAsset} />
      <BackroomsAboutSection onSelectAsset={handleSelectAsset} />
      <BackroomsFeaturesSection onSelectAsset={handleSelectAsset} />
      <BackroomsLevelsSection onSelectAsset={handleSelectAsset} />
      <BackroomsEntitiesSection onSelectAsset={handleSelectAsset} />
      <BackroomsGallerySection onSelectAsset={handleSelectAsset} />
      <BackroomsDevelopmentSection />
      <BackroomsArchiveSection onSelectAsset={handleSelectAsset} />
      <BackroomsTeaserSection />
      <BackroomsSteamSection steamStoreUrl={steamStoreUrl} />
      <EarlyReleaseSection
        isDatabaseConfigured={isDatabaseConfigured}
        steamStoreUrl={steamStoreUrl}
      />
      <BackroomsSocialsSection socials={socials} />

      <ImageLightbox
        assets={GALLERY_ASSETS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
