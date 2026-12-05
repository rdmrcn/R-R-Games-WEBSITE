import { BLIT_ASSETS } from "./assets";

export interface StudioGame {
  slug: string;
  catalogId: string;
  title: string;
  subtitle: string;
  status: "UPCOMING RELEASE" | "IN DEVELOPMENT" | "RELEASED";
  genre: string;
  players: string;
  platform: string;
  summary: string;
  href: string;
  featuredImage: string;
  featuredImageAlt: string;
  portfolioImage: string;
  portfolioImageAlt: string;
  featured: boolean;
  tags: string[];
}

export const STUDIO_GAMES: StudioGame[] = [
  {
    slug: "backrooms-lost-in-time",
    catalogId: "PROJECT 01",
    title: "Backrooms: Lost In Time",
    subtitle: "M.E.G. Expedition & Survival Horror",
    status: "UPCOMING RELEASE",
    genre: "Cooperative Survival Horror",
    players: "Single-Player & Co-op",
    platform: "PC (Steam — Coming Soon)",
    summary:
      "Step into the role of a scientist with the M.E.G. research team trapped inside the Backrooms. Explore distinct levels, investigate anomalies, manage scarce resources, and cooperate to survive unknown threats and find a way out.",
    href: "/games/backrooms-lost-in-time",
    featuredImage: BLIT_ASSETS.levelSewers.src,
    featuredImageAlt: BLIT_ASSETS.levelSewers.alt,
    portfolioImage: BLIT_ASSETS.level1.src,
    portfolioImageAlt: BLIT_ASSETS.level1.alt,
    featured: true,
    tags: ["Survival Horror", "Exploration", "Co-op", "Environmental Puzzles"],
  },
];
