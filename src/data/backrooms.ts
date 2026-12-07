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
  lead: "You are a scientist assigned to an M.E.G. research team. What began as a controlled field investigation inside the Backrooms has turned into a desperate struggle to survive.",
  paragraphs: [
    "Cut off from safety and stranded with your fellow researchers inside an unfamiliar level, every decision carries weight. The corridors shift from damp fluorescent rooms and flooded subterranean tunnels to unsettling expanses that defy normal architecture.",
    "With limited resources and no clear path home, your team must explore distinct levels, document anomalies, solve environmental puzzles, and stay alert for hostile entities moving nearby. Cooperation, observation, and composure are your only reliable tools as you search for an exit.",
  ],
};

export const GAMEPLAY_FEATURES: GameplayFeature[] = [
  {
    code: "SYS-01",
    title: "Explore the Backrooms",
    description:
      "Navigate eerie, disorienting spaces where familiar architectural cues dissolve into quiet, unpredictable labyrinths.",
    icon: "compass",
  },
  {
    code: "SYS-02",
    title: "Discover Different Levels",
    description:
      "Progress through markedly different environments—from damp yellow halls and dark brick sewers to silent libraries and sunlit stone canals.",
    icon: "layers",
  },
  {
    code: "SYS-03",
    title: "Survive Unknown Entities",
    description:
      "Dangerous entities may be close at hand. Read your surroundings carefully, react decisively, and avoid drawing unwanted attention.",
    icon: "alert",
  },
  {
    code: "SYS-04",
    title: "Solve Environmental Puzzles",
    description:
      "The way forward is rarely obvious. Inspect rooms, trace clues embedded in each level, and unlock routes to deeper sectors.",
    icon: "puzzle",
  },
  {
    code: "SYS-05",
    title: "Collect Resources",
    description:
      "Supplies are scarce inside the Backrooms. Search carefully for useful equipment and manage what your team carries.",
    icon: "package",
  },
  {
    code: "SYS-06",
    title: "Experience Cooperative Horror",
    description:
      "Coordinate with friends as fellow M.E.G. researchers—splitting tasks, watching corridors, and sharing both the tension and the unexpected chaos.",
    icon: "users",
  },
];

export const LEVEL_ARCHIVE: LevelEntry[] = [
  {
    id: "level-1",
    recordCode: "REC // LVL-01",
    name: "Level 1",
    category: "Primary Corridor",
    summary:
      "Endless partitions of muted yellow wallpaper, low buzzing fluorescent fixtures, and damp carpeted rooms where orientation quickly unravels.",
    observation: "Low ambient visibility beyond direct ceiling panels; intersecting pillars restrict sightlines.",
    asset: BLIT_ASSETS.level1,
    featured: true,
  },
  {
    id: "level-sewers",
    recordCode: "REC // LVL-SWR",
    name: "Level Sewers",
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
    id: "level-heaven",
    recordCode: "REC // LVL-HVN",
    name: "Level Heaven",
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
    "Entities may be nearby even when corridors appear silent or well-lit.",
    "Limited equipment leaves minimal room for error—conserve supplies and watch doorway angles.",
    "Stay in communication with fellow M.E.G. researchers; isolation dramatically lowers survival odds.",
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
        body: "Visual records confirm multiple distinct levels encountered during exploration: Level 1, Level Sewers, Misery Hotel, Level Heaven, and Level The End.",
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
