export interface StudioUpdate {
  id: string;
  dateLabel: string;
  category: "Studio" | "Backrooms: Lost In Time" | "Community";
  title: string;
  summary: string;
  href?: string;
  external?: boolean;
  ctaLabel?: string;
}

export const STUDIO_UPDATES: StudioUpdate[] = [
  {
    id: "early-release-research-list",
    dateLabel: "ACTIVE",
    category: "Backrooms: Lost In Time",
    title: "Early Release Notification & Research List Now Open",
    summary:
      "Players interested in Backrooms: Lost In Time can now register for early-release notifications, development announcements, and a chance to receive an early-access opportunity.",
    href: "/games/backrooms-lost-in-time#early-access",
    ctaLabel: "Join the Research List",
  },
  {
    id: "project-showcase-environments",
    dateLabel: "DEVELOPMENT",
    category: "Backrooms: Lost In Time",
    title: "First Look Across Five In-Game Environments",
    summary:
      "Explore confirmed in-game captures from Level 1, Level Sewers, Misery Hotel, Level Heaven, and Level The End inside the dedicated M.E.G. research showcase.",
    href: "/games/backrooms-lost-in-time#levels",
    ctaLabel: "Explore Level Archive",
  },
  {
    id: "official-tiktok-channel",
    dateLabel: "COMMUNITY",
    category: "Community",
    title: "Follow Development Progress on Official TikTok",
    summary:
      "Short clips, atmosphere previews, and project updates for Backrooms: Lost In Time are shared directly on our official TikTok channel (@projectmegr).",
    href: "https://www.tiktok.com/@projectmegr?_r=1&_t=ZS-9Byy3ll81lV",
    external: true,
    ctaLabel: "Visit @projectmegr on TikTok",
  },
];
