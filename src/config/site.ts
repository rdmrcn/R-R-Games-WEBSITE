export type SocialChannelId =
  | "youtube"
  | "instagram"
  | "tiktok"
  | "twitter"
  | "discord";

export interface SocialChannel {
  id: SocialChannelId;
  label: string;
  description: string;
  handle: string | null;
  url: string | null;
  active: boolean;
}

export type GameSocialChannel = SocialChannel;
export type StudioSocialChannel = SocialChannel;

export const BLIT_TIKTOK_URL =
  "https://www.tiktok.com/@projectmegr?_r=1&_t=ZS-9Byy3ll81lV";
export const BLIT_INSTAGRAM_URL =
  "https://www.instagram.com/blit_steam?knvt=bjd1OWowNWN0aHBv&utm_source=qr";
export const BLIT_YOUTUBE_URL = "https://www.youtube.com/@backroomslostintime";

/**
 * Canonical social row used in header, footer, studio, contact, and the
 * Backrooms page. Order is fixed:
 * YouTube (live) → Instagram (live) → TikTok (live) → Twitter/X (empty) → Discord (empty).
 * Do not invent Twitter or Discord destinations.
 */
export const SOCIALS = [
  {
    id: "youtube",
    label: "YouTube",
    description: "Official trailers, developer logs, and studio showcases.",
    handle: "@backroomslostintime",
    url: BLIT_YOUTUBE_URL,
    active: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    description: "Official stills, reels, and development snapshots from @blit_steam.",
    handle: "@blit_steam",
    url: BLIT_INSTAGRAM_URL,
    active: true,
  },
  {
    id: "tiktok",
    label: "TikTok",
    description: "Short behind-the-scenes clips, level previews, and highlights.",
    handle: "@projectmegr",
    url: BLIT_TIKTOK_URL,
    active: true,
  },
  {
    id: "twitter",
    label: "Twitter / X",
    description: "Studio announcements, milestone news, and quick updates.",
    handle: null,
    url: null,
    active: false,
  },
  {
    id: "discord",
    label: "Discord",
    description: "Direct community hub, playtest feedback, and co-op squads.",
    handle: null,
    url: null,
    active: false,
  },
] as const satisfies readonly SocialChannel[];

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
  socials: SOCIALS,
  /** Alias for contact-page studio cards — same canonical row. */
  studioSocials: SOCIALS,
  backrooms: {
    // Official Steam store URL — remains null until Steam page is published
    steamStoreUrl: process.env.NEXT_PUBLIC_BLIT_STEAM_URL?.trim() || null,
    socials: SOCIALS,
  },
} as const;
