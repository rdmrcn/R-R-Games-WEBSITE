import React from "react";
import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { SITE_CONFIG } from "@/config/site";
import { BackroomsPageClient } from "@/components/backrooms/BackroomsPageClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Backrooms: Lost In Time — Official Game Page",
  description:
    "Play as a scientist with the M.E.G. research team trapped inside the Backrooms. Explore Level 1, Level Sewers, Misery Hotel, Level Heaven, and Level The End, survive unknown entities, and sign up for early-release notifications.",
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
        url: "/images/blit/level-sewers.png",
        width: 1389,
        height: 765,
        alt: "Backrooms: Lost In Time — Official Gameplay Screenshot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Backrooms: Lost In Time | R&R Games",
    description:
      "Cooperative Backrooms survival horror by R&R Games. Join the M.E.G. Research List for early-release notifications.",
    images: ["/images/blit/level-sewers.png"],
  },
};

export default function BackroomsLostInTimePage() {
  const isDatabaseConfigured = isSupabaseConfigured();
  const steamStoreUrl = SITE_CONFIG.backrooms.steamStoreUrl;

  return (
    <BackroomsPageClient
      isDatabaseConfigured={isDatabaseConfigured}
      steamStoreUrl={steamStoreUrl}
    />
  );
}
