import React from "react";
import { SITE_CONFIG } from "@/config/site";
import { StudioHero } from "@/components/studio/StudioHero";
import { StudioVisionSection } from "@/components/studio/StudioVisionSection";
import { PlatformsFocusSection } from "@/components/studio/PlatformsFocusSection";
import { StudioCraftSection } from "@/components/studio/StudioCraftSection";
import { FeaturedGameSection } from "@/components/studio/FeaturedGameSection";
import { UpdatesSection } from "@/components/studio/UpdatesSection";
import { ContactSection } from "@/components/studio/ContactSection";
import { HomepageTeaserSection } from "@/components/studio/HomepageTeaserSection";

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.studioName,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/branding/rr-games-logo-transparent.png`,
    description:
      "Independent game development and software studio mainly focused on Steam PC multiplayer and high-quality horror games, alongside mobile games, apps, and automation projects.",
    sameAs: SITE_CONFIG.socials
      .filter((channel) => channel.active && channel.url)
      .map((channel) => channel.url as string),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      {/* 1. Studio Introduction */}
      <StudioHero />
      {/* 2. Studio Vision, Manifesto & 3D Black R&R Cube */}
      <StudioVisionSection />
      {/* 3. Steam PC Primary Focus, Mobile (Google Play & iOS) & 4 Studio Pillars */}
      <PlatformsFocusSection />
      {/* 4. Studio Production & Worldbuilding Craft Visual */}
      <StudioCraftSection />
      {/* 5. Now in Active Development — Backrooms: Lost In Time */}
      <FeaturedGameSection />
      {/* 6. Latest News Preview linking to dedicated /news Hub */}
      <UpdatesSection />
      {/* 7. Contact & Collaborations */}
      <ContactSection />
      {/* 8. Cinematic teaser — bottom of homepage, paused until click */}
      <HomepageTeaserSection />
    </>
  );
}
