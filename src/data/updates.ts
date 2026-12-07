export type NewsCategory = "Early Access" | "Development" | "Studio";

export interface StudioNewsPost {
  id: string;
  slug: string;
  badge: string;
  category: NewsCategory;
  dateLabel: string;
  approximateRelease?: string;
  title: string;
  lead: string;
  body: string[];
  highlights: string[];
  coverImage: string;
  coverAlt: string;
  gameTag: string;
  href: string;
  ctaLabel: string;
}

/**
 * Newest-first Steam-style News & Updates feed.
 * Always prepend new announcements to the TOP of this array (index 0)
 * so the latest studio news stacks at the top of /news automatically.
 */
export const STUDIO_NEWS_POSTS: StudioNewsPost[] = [
  {
    id: "news-001-blit-early-access",
    slug: "upcoming-multiplayer-horror-experience-backrooms-lost-in-time",
    badge: "EARLY ACCESS ANNOUNCEMENT",
    category: "Early Access",
    dateLabel: "ACTIVE DEVELOPMENT",
    approximateRelease: "Feb – March (Early Access)",
    title: "Upcoming Multiplayer Horror Experience",
    lead: "Our upcoming Backrooms: Lost In Time game is in the works right now.",
    body: [
      "We are actively developing Backrooms: Lost In Time for PC on Steam—a cooperative multiplayer and single-player survival horror experience where you and your friends step into the Backrooms as stranded M.E.G. research scientists.",
      "Our current focus is polishing core level atmosphere, cooperative survival mechanics, environmental puzzles, and entity encounters across multiple distinct Backrooms sectors ahead of our Early Access window.",
      "Players who want to be notified the moment our official Steam page and Early Access launch open can register for Early Access Notify on the dedicated Backrooms: Lost In Time page.",
    ],
    highlights: [
      "Approximate Release: Feb – March for Early Access",
      "Platform: PC (Steam — Official Store Page Opening Soon)",
      "Play Mode: Single-Player & Online Co-op Multiplayer",
      "Genre: High-Quality Atmospheric Survival Horror",
    ],
    coverImage: "/images/blit/level-1.png",
    coverAlt:
      "Backrooms: Lost In Time in-game capture of yellowed corridors and fluorescent ceiling panels",
    gameTag: "Backrooms: Lost In Time",
    href: "/games/backrooms-lost-in-time",
    ctaLabel: "Visit Backrooms: Lost In Time",
  },
];

// Backwards-compatible alias for any legacy imports
export const STUDIO_UPDATES = STUDIO_NEWS_POSTS.map((post) => ({
  id: post.id,
  dateLabel: post.approximateRelease || post.dateLabel,
  category: post.gameTag,
  title: post.title,
  summary: post.lead,
  href: "/news",
  ctaLabel: "Read Full Update",
}));
