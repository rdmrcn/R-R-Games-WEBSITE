export interface GameAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  category: "Levels" | "Co-op" | "M.E.G. Terminal" | "Entities";
  caption: string;
  alt: string;
  objectPosition?: string;
}

export const BLIT_ASSETS = {
  level1: {
    id: "level-1",
    src: "/images/blit/level-1.png",
    width: 1630,
    height: 981,
    title: "Level 1",
    category: "Levels" as const,
    caption:
      "Mono-yellow corridors, fluorescent ceiling grids, and repeating pillars stretching into stillness.",
    alt: "Backrooms: Lost In Time in-game screenshot of Level 1 featuring yellowed wallpapered walls, ceiling fluorescent panels, and damp carpet.",
    objectPosition: "center center",
  },
  levelSewers: {
    id: "level-sewers",
    src: "/images/blit/level-sewers.png",
    width: 1389,
    height: 765,
    title: "Level Sewers",
    category: "Levels" as const,
    caption:
      "First-person traversal through flooded brick drainage tunnels lit only by a handheld flashlight and distant sconces.",
    alt: "Backrooms: Lost In Time first-person gameplay screenshot in Level Sewers showing a researcher's gloved hand holding a yellow flashlight in a dark brick tunnel.",
    objectPosition: "center 42%",
  },
  miseryHotel: {
    id: "misery-hotel",
    src: "/images/blit/misery-hotel.png",
    width: 1568,
    height: 1012,
    title: "Misery Hotel",
    category: "Entities" as const,
    caption:
      "A dimly lit hotel corridor framed through an open doorway as an unidentified hostile entity closes the distance.",
    alt: "Backrooms: Lost In Time screenshot of Misery Hotel showing an ornate dark hotel hallway with a hostile grinning humanoid entity advancing down the corridor.",
    objectPosition: "center 40%",
  },
  levelHeaven: {
    id: "level-heaven",
    src: "/images/blit/level-heaven.png",
    width: 947,
    height: 541,
    title: "Level Heaven",
    category: "Levels" as const,
    caption:
      "Endless stone arches overlooking bright turquoise water channels, recorded through handheld tape optics.",
    alt: "Backrooms: Lost In Time screenshot of Level Heaven showing stone aqueduct arches over a long turquoise tiled pool under a bright blue sky with a VHS REC overlay.",
    objectPosition: "center center",
  },
  levelTheEnd: {
    id: "level-the-end",
    src: "/images/blit/level-the-end.png",
    width: 1231,
    height: 713,
    title: "Level The End",
    category: "Levels" as const,
    caption:
      "Rows of empty wooden bookshelves across deep navy carpeting, leading toward a distant sign reading THE END.",
    alt: "Backrooms: Lost In Time screenshot of Level The End showing an expansive library room with empty bookshelves, blue carpet, and a banner reading THE END.",
    objectPosition: "center center",
  },
  coopFriends: {
    id: "coop-friends",
    src: "/images/blit/coop-have-fun-with-friends.png",
    width: 1389,
    height: 1151,
    title: "Play Co-op — Have Fun With Friends",
    category: "Co-op" as const,
    caption:
      "Surviving alongside fellow researchers brings tense cooperation—and chaotic moments when things go wrong.",
    alt: "Backrooms: Lost In Time co-op screenshot featuring an M.E.G. researcher in a yellow hazmat suit standing with a flashlight in a decorated party room beside a fallen teammate's scattered hazmat gear.",
    objectPosition: "center 35%",
  },
  megTerminal: {
    id: "meg-terminal-07",
    src: "/images/blit/meg-terminal-07.png",
    width: 1002,
    height: 870,
    title: "M.E.G. Archives — Terminal 07",
    category: "M.E.G. Terminal" as const,
    caption:
      "Recovered M.E.G. archival display: 'Stay quiet. Stay together. Stay lost in time.'",
    alt: "In-game M.E.G. Archives Terminal 07 retro CRT monitor displaying blue-screen text reading Somewhere past the last door, there might be a way home. Stay quiet. Stay together. Stay lost in time.",
    objectPosition: "center center",
  },
} satisfies Record<string, GameAsset>;

export const GALLERY_ASSETS: GameAsset[] = [
  BLIT_ASSETS.levelSewers,
  BLIT_ASSETS.level1,
  BLIT_ASSETS.miseryHotel,
  BLIT_ASSETS.levelHeaven,
  BLIT_ASSETS.levelTheEnd,
  BLIT_ASSETS.coopFriends,
  BLIT_ASSETS.megTerminal,
];
