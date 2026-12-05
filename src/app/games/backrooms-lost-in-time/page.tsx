import React from "react";
import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { SITE_CONFIG } from "@/config/site";
import { BackroomsPageClient } from "@/components/backrooms/BackroomsPageClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Backrooms: Lost In Time — Official Game Website",
  description:
    "Play as a scientist with the M.E.G. research team trapped inside the Backrooms. Explore Level 1, Level Sewers, Misery Hotel, Level Heaven, and Level The End, survive unknown entities, and join the M.E.G. Research List.",
  alternates: {
    canonical: "/games/backrooms-lost-in-time",
  },
  openGraph: {
    type: "website",
    title: "Backrooms: Lost In Time | R&R Games",
    description:
      "Stay quiet. Stay together. Stay lost in time. Explore distinct Backrooms levels with your M.E.G. research team and join the early-release research list.",
    url: "/games/backrooms-lost-in-time",
    images: [
      {
        url: "/branding/blit/blit-logo-dimensional.png",
        width: 1376,
        height: 768,
        alt: "Backrooms: Lost In Time — Official Game Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Backrooms: Lost In Time | R&R Games",
    description:
      "Cooperative Backrooms survival horror by R&R Games. Upcoming Steam release — join the M.E.G. Research List.",
    images: ["/branding/blit/blit-logo-dimensional.png"],
  },
};

export default function BackroomsLostInTimePage() {
  const isDatabaseConfigured = isSupabaseConfigured();

  const videoGameJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Backrooms: Lost In Time",
    description:
      "Play as a scientist with the M.E.G. research team trapped inside the Backrooms. Explore distinct levels, investigate anomalies, solve environmental puzzles, and cooperate to survive unknown entities.",
    genre: ["Survival Horror", "Cooperative Horror", "Exploration"],
    gamePlatform: "PC",
    playMode: ["SinglePlayer", "CoOp"],
    url: `${SITE_CONFIG.siteUrl}/games/backrooms-lost-in-time`,
    image: `${SITE_CONFIG.siteUrl}/branding/blit/blit-logo-dimensional.png`,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.studioName,
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.studioName,
      url: SITE_CONFIG.siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoGameJsonLd),
        }}
      />
      <BackroomsPageClient
        isDatabaseConfigured={isDatabaseConfigured}
        steamStoreUrl={SITE_CONFIG.backrooms.steamStoreUrl}
        socials={SITE_CONFIG.backrooms.socials}
      />
    </>
  );
}
