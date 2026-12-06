export interface GameSocialChannel {
  id: "tiktok" | "youtube" | "x";
  label: string;
  handle: string | null;
  url: string | null;
  active: boolean;
}

export interface StudioSocialChannel {
  id: "youtube" | "twitter" | "discord" | "tiktok" | "steam-community";
  label: string;
  description: string;
  handle: string | null;
  url: string | null;
  active: boolean;
}

export const SITE_CONFIG = {
  studioName: "R&R Games",
  studioTagline: "Independent Game Development & Publishing Studio",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://r-r-games-website.vercel.app",
  contactEmail: process.env.NEXT_PUBLIC_STUDIO_CONTACT_EMAIL?.trim() || null,
  featuredGamePath: "/games/backrooms-lost-in-time",
  navLinks: [
    { label: "Home", href: "/#home" },
    { label: "Studio", href: "/studio" },
    { label: "Games", href: "/games" },
    { label: "Upcoming Release", href: "/#featured-game" },
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
  studioSocials: [
    {
      id: "youtube",
      label: "YouTube",
      description: "Official trailers, developer logs, and studio showcases.",
      handle: null,
      url: process.env.NEXT_PUBLIC_STUDIO_YOUTUBE_URL?.trim() || null,
      active: Boolean(process.env.NEXT_PUBLIC_STUDIO_YOUTUBE_URL?.trim()),
    },
    {
      id: "twitter",
      label: "Twitter / X",
      description: "Studio announcements, milestone news, and quick updates.",
      handle: null,
      url: process.env.NEXT_PUBLIC_STUDIO_X_URL?.trim() || null,
      active: Boolean(process.env.NEXT_PUBLIC_STUDIO_X_URL?.trim()),
    },
    {
      id: "discord",
      label: "Discord",
      description: "Direct community hub, playtest feedback, and co-op squads.",
      handle: null,
      url: process.env.NEXT_PUBLIC_STUDIO_DISCORD_URL?.trim() || null,
      active: Boolean(process.env.NEXT_PUBLIC_STUDIO_DISCORD_URL?.trim()),
    },
    {
      id: "tiktok",
      label: "TikTok",
      description: "Short behind-the-scenes clips, level previews, and highlights.",
      handle: null,
      url: process.env.NEXT_PUBLIC_STUDIO_TIKTOK_URL?.trim() || null,
      active: Boolean(process.env.NEXT_PUBLIC_STUDIO_TIKTOK_URL?.trim()),
    },
    {
      id: "steam-community",
      label: "Steam Community",
      description: "Official Steam developer group, patch notes, and discussions.",
      handle: null,
      url: process.env.NEXT_PUBLIC_STUDIO_STEAM_COMMUNITY_URL?.trim() || null,
      active: Boolean(
        process.env.NEXT_PUBLIC_STUDIO_STEAM_COMMUNITY_URL?.trim()
      ),
    },
  ] satisfies StudioSocialChannel[],
  backrooms: {
    // Official Steam store URL — remains null until Steam page is published
    steamStoreUrl: process.env.NEXT_PUBLIC_BLIT_STEAM_URL?.trim() || null,
    socials: [
      {
        id: "tiktok",
        label: "TikTok",
        handle: "@projectmegr",
        url: "https://www.tiktok.com/@projectmegr?_r=1&_t=ZS-9Byy3ll81lV",
        active: true,
      },
      {
        id: "youtube",
        label: "YouTube",
        handle: null,
        url: process.env.NEXT_PUBLIC_BLIT_YOUTUBE_URL?.trim() || null,
        active: Boolean(process.env.NEXT_PUBLIC_BLIT_YOUTUBE_URL?.trim()),
      },
      {
        id: "x",
        label: "X / Twitter",
        handle: null,
        url: process.env.NEXT_PUBLIC_BLIT_X_URL?.trim() || null,
        active: Boolean(process.env.NEXT_PUBLIC_BLIT_X_URL?.trim()),
      },
    ] satisfies GameSocialChannel[],
  },
} as const;
