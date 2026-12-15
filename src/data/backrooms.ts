import { BLIT_ASSETS, type GameAsset } from "./assets";

export interface GameplayFeature {
  code: string;
  title: string;
  description: string;
  icon: "compass" | "layers" | "alert" | "puzzle" | "package" | "users";
}

export interface LevelEntry {
  id: string;
  recordCode: string;
  name: string;
  category: string;
  summary: string;
  observation: string;
  asset: GameAsset;
  featured?: boolean;
}

export interface ArchiveTab {
  id: string;
  code: string;
  label: string;
  heading: string;
  entries: {
    tag: string;
    title: string;
    body: string;
  }[];
}

export const BLIT_STORY = {
  tagline: "Stay quiet. Stay together. Stay lost in time.",
  lead: "Assigned role: M.E.G. research scientist. The field investigation did not end at the lab threshold.",
  paragraphs: [
    "Logged sectors in this archive include fluorescent rooms, flooded service tunnels, and wide halls that do not match the last corridor.",
  ],
};

export const GAMEPLAY_FEATURES: GameplayFeature[] = [
  {
    code: "SYS-01",
    title: "Explore the Backrooms",
    description:
      "Move through repeating rooms, dead-end halls, and spaces that stop matching the last turn.",
    icon: "compass",
  },
  {
    code: "SYS-02",
    title: "Discover Different Levels",
    description:
      "Each logged sector has its own layout, light, and hazards, from Level 0 to Level The End.",
    icon: "layers",
  },
  {
    code: "SYS-03",
    title: "Survive Unknown Entities",
    description:
      "Hostile presence is confirmed in at least one preview sector. Detection and retreat matter more than confrontation.",
    icon: "alert",
  },
  {
    code: "SYS-04",
    title: "Solve Environmental Puzzles",
    description:
      "Locked routes open from clues left in rooms, terminals, and abandoned equipment.",
    icon: "puzzle",
  },
  {
    code: "SYS-05",
    title: "Collect Resources",
    description:
      "Useful gear is limited. Search deliberately and keep a reserve before entering unmapped corridors.",
    icon: "package",
  },
  {
    code: "SYS-06",
    title: "Experience Cooperative Horror",
    description:
      "Play solo or in a squad. Squad play adds shared inspection, corner coverage, and regroup points.",
    icon: "users",
  },
];

export const LEVEL_ARCHIVE: LevelEntry[] = [
  {
    id: "level-0",
    recordCode: "REC // LVL-00",
    name: "Level 0",
    category: "Primary Corridor",
    summary:
      "Endless partitions of muted yellow wallpaper, low buzzing fluorescent fixtures, and damp carpeted rooms where orientation quickly unravels.",
    observation: "Low ambient visibility beyond direct ceiling panels; intersecting pillars restrict sightlines.",
    asset: BLIT_ASSETS.level1,
    featured: true,
  },
  {
    id: "level-34",
    recordCode: "REC // LVL-34",
    name: "Level 34",
    category: "Subterranean Sector",
    summary:
      "Arched brick drainage corridors split by dark water channels, exposed overhead piping, and heavy industrial valves.",
    observation: "Direct illumination required; unlit tunnel bends conceal approaching movement.",
    asset: BLIT_ASSETS.levelSewers,
  },
  {
    id: "misery-hotel",
    recordCode: "REC // LVL-MHT",
    name: "Misery Hotel",
    category: "High-Risk Corridor",
    summary:
      "A dimly lit vintage hotel passageway lined with closed doors, patterned carpet, and flickering warm sconces.",
    observation: "Active hostile presence confirmed inside corridor; maintain clear retreat paths.",
    asset: BLIT_ASSETS.miseryHotel,
  },
  {
    id: "level-370",
    recordCode: "REC // LVL-370",
    name: "Level 370",
    category: "Anomalous Exterior",
    summary:
      "Monumental stone archways and railings stretching across clear turquoise water beneath an unnatural open sky.",
    observation: "Deceptively calm lighting contrasts sharply with confined interior levels.",
    asset: BLIT_ASSETS.levelHeaven,
  },
  {
    id: "level-the-end",
    recordCode: "REC // LVL-END",
    name: "Level The End",
    category: "Archive Hall",
    summary:
      "A cavernous library filled with empty timber shelving, deep blue flooring, and a distant overhead banner reading THE END.",
    observation: "Signage cannot be verified as a true exit; proceed with caution and inspect terminals.",
    asset: BLIT_ASSETS.levelTheEnd,
  },
];

export const ENTITY_OBSERVATION = {
  fileId: "MEG-OBS // TERMINAL-24",
  location: "M.E.G. Archives — Terminal 24",
  status: "Classified Records — Redacted",
  headline: "Unknown Entities, Levels & Field Tools",
  summary:
    "Recovered M.E.G. Archives Terminal 24 directory listing classified entries for Levels, Entities, and Gadgets & Tools—exact counts remain redacted while field investigations continue.",
  advisories: [
    "Hostiles have been logged in lit corridors as well as dark ones.",
    "Doorway angles and unlit tunnel bends are the usual approach paths.",
    "If a figure is confirmed, break line of sight and move to the marked fallback door.",
  ],
  disclaimer:
    "Full entity, level, and equipment records remain redacted inside M.E.G. Terminal 24 ahead of release.",
  asset: BLIT_ASSETS.megTerminal24,
};

export const MEG_ARCHIVE_TABS: ArchiveTab[] = [
  {
    id: "research-archive",
    code: "TERM-07 / 01",
    label: "M.E.G. Research Archive",
    heading: "M.E.G. RESEARCH ARCHIVE // TERMINAL 07",
    entries: [
      {
        tag: "TRANSMISSION",
        title: "Recovered Terminal Entry — Page 3 of 3",
        body: "“Somewhere past the last door, there might be a way home. Or there might be only more of the Backrooms. Stay quiet. Stay together. Stay lost in time.” — M.E.G. Archives, Terminal 07",
      },
      {
        tag: "MISSION BRIEF",
        title: "Expedition Status: Stranded",
        body: "Personnel entered on an M.E.G. research assignment. Return channels are currently unresponsive; primary objective updated to exploration, survival, and locating an exit.",
      },
    ],
  },
  {
    id: "field-observations",
    code: "TERM-07 / 02",
    label: "Field Observations",
    heading: "FIELD OBSERVATIONS // ACTIVE DEPLOYMENT",
    entries: [
      {
        tag: "COOPERATION",
        title: "Team Coordination Protocol",
        body: "Researchers operating in groups can inspect rooms faster, watch blind corners, and solve environmental obstacles more safely than solo personnel.",
      },
      {
        tag: "ANOMALIES",
        title: "Environmental Investigation",
        body: "Unusual architecture, abandoned equipment, and locked passages often hold the clues required to progress from one level to the next.",
      },
    ],
  },
  {
    id: "environmental-records",
    code: "TERM-07 / 03",
    label: "Environmental Records",
    heading: "ENVIRONMENTAL RECORDS // CONFIRMED SECTORS",
    entries: [
      {
        tag: "LOGGED LEVELS",
        title: "Documented Environments",
        body: "Visual records confirm multiple distinct levels encountered during exploration: Level 0, Level 34, Misery Hotel, Level 370, and Level The End.",
      },
      {
        tag: "HAZARDS",
        title: "Lighting & Spatial Disorientation",
        body: "Conditions shift abruptly between fluorescent interiors, unlit subterranean passages, and vast deceptive halls. Flashlights and careful navigation are essential.",
      },
    ],
  },
  {
    id: "survival-documentation",
    code: "TERM-07 / 04",
    label: "Survival Documentation",
    heading: "SURVIVAL DOCUMENTATION // BASIC DIRECTIVES",
    entries: [
      {
        tag: "RESOURCES",
        title: "Scarcity Management",
        body: "Useful items are limited across all observed sectors. Gather resources deliberately and avoid wasting supplies before entering unmapped corridors.",
      },
      {
        tag: "THREATS",
        title: "Unidentified Entities",
        body: "Treat every corridor as potentially occupied. If a threat is sighted—as recorded in Misery Hotel—prioritize evasion, teamwork, and immediate regrouping.",
      },
    ],
  },
];
