import React from "react";
import { SITE_CONFIG } from "@/config/site";
import { StudioHero } from "@/components/studio/StudioHero";
import { StudioVisionSection } from "@/components/studio/StudioVisionSection";
import { PlatformsFocusSection } from "@/components/studio/PlatformsFocusSection";
import { FeaturedGameSection } from "@/components/studio/FeaturedGameSection";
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
      "Independent game development and software studio mainly focused on Steam PC multiplayer and high-quality horror games, alongside mobile games, apps, and automation projects.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      {/* Layer 1/6: Studio Introduction */}
      <StudioHero />
      {/* Layer 2/6: Studio Vision, Manifesto & 3D Black R&R Cube */}
      <StudioVisionSection />
      {/* Layer 3/6: Steam PC Primary Focus, Mobile (Google Play & iOS) & 4 Studio Pillars */}
      <PlatformsFocusSection />
      {/* Layer 4/6: Now in Active Development — Backrooms: Lost In Time */}
      <FeaturedGameSection />
      {/* Layer 5/6: Studio Announcements */}
      <UpdatesSection />
      {/* Layer 6/6: Contact & Collaborations */}
      <ContactSection />
    </>
  );
}
