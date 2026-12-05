"use client";

import React, { useState } from "react";
import { GALLERY_ASSETS, type GameAsset } from "@/data/assets";
import { BackroomsSubNav } from "./BackroomsSubNav";
import { BackroomsHero } from "./BackroomsHero";
import { BackroomsAboutSection } from "./BackroomsAboutSection";
import { BackroomsFeaturesSection } from "./BackroomsFeaturesSection";
import { BackroomsLevelsSection } from "./BackroomsLevelsSection";
import { BackroomsEntitiesSection } from "./BackroomsEntitiesSection";
import { BackroomsGallerySection } from "./BackroomsGallerySection";
import { BackroomsArchiveSection } from "./BackroomsArchiveSection";
import { EarlyReleaseSection } from "./EarlyReleaseSection";
import { ImageLightbox } from "./ImageLightbox";

interface BackroomsPageClientProps {
  isDatabaseConfigured: boolean;
  steamStoreUrl: string | null;
}

export function BackroomsPageClient({
  isDatabaseConfigured,
  steamStoreUrl,
}: BackroomsPageClientProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleSelectAsset = (asset: GameAsset) => {
    const idx = GALLERY_ASSETS.findIndex((item) => item.id === asset.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <div className="bg-archive-dark">
      <BackroomsSubNav />
      <BackroomsHero onSelectAsset={handleSelectAsset} />
      <BackroomsAboutSection onSelectAsset={handleSelectAsset} />
      <BackroomsFeaturesSection onSelectAsset={handleSelectAsset} />
      <BackroomsLevelsSection onSelectAsset={handleSelectAsset} />
      <BackroomsEntitiesSection onSelectAsset={handleSelectAsset} />
      <BackroomsGallerySection onSelectAsset={handleSelectAsset} />
      <BackroomsArchiveSection onSelectAsset={handleSelectAsset} />
      <EarlyReleaseSection
        isDatabaseConfigured={isDatabaseConfigured}
        steamStoreUrl={steamStoreUrl}
      />

      <ImageLightbox
        assets={GALLERY_ASSETS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
