export interface GameSocialChannel {
  id: "tiktok" | "youtube" | "x";
  label: string;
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
    { label: "Upcoming Releases", href: "/#upcoming-releases" },
    { label: "News", href: "/#news" },
    { label: "Contact", href: "/#contact" },
  ],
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
