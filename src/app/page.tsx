import React from "react";
import { StudioHero } from "@/components/studio/StudioHero";
import { GamesPortfolioSection } from "@/components/studio/GamesPortfolioSection";
import { AboutStudioSection } from "@/components/studio/AboutStudioSection";
import { UpdatesSection } from "@/components/studio/UpdatesSection";
import { ContactSection } from "@/components/studio/ContactSection";

export default function HomePage() {
  return (
    <>
      <StudioHero />
      <GamesPortfolioSection />
      <AboutStudioSection />
      <UpdatesSection />
      <ContactSection />
    </>
  );
}
