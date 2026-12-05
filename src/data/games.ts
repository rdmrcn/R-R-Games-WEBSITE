import { BLIT_ASSETS } from "./assets";

export interface StudioGame {
  slug: string;
  catalogId: string;
  title: string;
  subtitle: string;
  status: "In Development" | "Released" | "Concept";
  genre: string;
  players: string;
  summary: string;
  href: string;
  heroImage: string;
  heroImageAlt: string;
  featured: boolean;
  tags: string[];
}

export const STUDIO_GAMES: StudioGame[] = [
  {
    slug: "backrooms-lost-in-time",
    catalogId: "PROJECT 01",
    title: "Backrooms: Lost In Time",
    subtitle: "M.E.G. Expedition & Survival Horror",
    status: "In Development",
    genre: "Cooperative Survival Horror",
    players: "Single-Player & Co-op",
    summary:
      "Step into the role of a scientist with the M.E.G. research team trapped inside the Backrooms. Explore shifting levels, investigate anomalies, manage scarce supplies, and work together to survive unknown threats and find a way out.",
    href: "/games/backrooms-lost-in-time",
    heroImage: BLIT_ASSETS.levelSewers.src,
    heroImageAlt: BLIT_ASSETS.levelSewers.alt,
    featured: true,
    tags: ["Survival Horror", "Exploration", "Co-op", "Environmental Puzzles"],
  },
];
