import React from "react";
import { SITE_CONFIG } from "@/config/site";
import { StudioHero } from "@/components/studio/StudioHero";
import { FeaturedGameSection } from "@/components/studio/FeaturedGameSection";
import { GamesPortfolioSection } from "@/components/studio/GamesPortfolioSection";
import { AboutStudioSection } from "@/components/studio/AboutStudioSection";
import { UpdatesSection } from "@/components/studio/UpdatesSection";
import { ContactSection } from "@/components/studio/ContactSection";

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.studioName,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/branding/rr-games-logo-transparent.png`,
    description:
      "Independent game development and publishing studio creating immersive worlds and original gaming experiences.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <StudioHero />
      <FeaturedGameSection />
      <GamesPortfolioSection />
      <AboutStudioSection />
      <UpdatesSection />
      <ContactSection />
    </>
  );
}
