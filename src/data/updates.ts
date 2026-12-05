export interface StudioUpdate {
  id: string;
  dateLabel: string;
  category: "Studio" | "Backrooms: Lost In Time" | "Development";
  title: string;
  summary: string;
  href?: string;
  ctaLabel?: string;
}

export const STUDIO_UPDATES: StudioUpdate[] = [
  {
    id: "blit-research-list",
    dateLabel: "ANNOUNCEMENT",
    category: "Backrooms: Lost In Time",
    title: "Early-Release Notification List Open for Backrooms: Lost In Time",
    summary:
      "Players following our upcoming debut release can register on the Backrooms: Lost In Time game page for early-release updates and a chance to receive early access.",
    href: "/games/backrooms-lost-in-time#early-access",
    ctaLabel: "Open Game Registration",
  },
  {
    id: "blit-official-showcase",
    dateLabel: "DEVELOPMENT",
    category: "Backrooms: Lost In Time",
    title: "Dedicated Game Showcase & Confirmed Level Archive Live",
    summary:
      "Explore confirmed in-game captures from Level 1, Level Sewers, Misery Hotel, Level Heaven, and Level The End on the standalone Backrooms: Lost In Time website.",
    href: "/games/backrooms-lost-in-time",
    ctaLabel: "Explore the Game",
  },
  {
    id: "studio-multi-title-foundation",
    dateLabel: "STUDIO",
    category: "Studio",
    title: "R&R Games Corporate Identity & Multi-Title Portfolio Architecture",
    summary:
      "Our studio site is structured to support multiple independent releases under R&R Games, giving every title its own dedicated home and creative identity.",
    href: "/#upcoming-releases",
    ctaLabel: "View Upcoming Releases",
  },
];
