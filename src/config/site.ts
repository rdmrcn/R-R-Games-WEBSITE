export const SITE_CONFIG = {
  studioName: "R&R Games",
  studioTagline: "Independent Game Development & Publishing Studio",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://rrgames-website.example",
  contactEmail: process.env.NEXT_PUBLIC_STUDIO_CONTACT_EMAIL?.trim() || null,
  backrooms: {
    // Official Steam store page URL — leave unset until published on Steam
    steamStoreUrl: process.env.NEXT_PUBLIC_BLIT_STEAM_URL?.trim() || null,
  },
  social: {
    tiktok: {
      label: "TikTok (@projectmegr)",
      handle: "@projectmegr",
      url: "https://www.tiktok.com/@projectmegr?_r=1&_t=ZS-9Byy3ll81lV",
      projectNote: "Official Backrooms: Lost In Time TikTok",
    },
  },
  navLinks: [
    { label: "Home", href: "/#home" },
    { label: "Our Games", href: "/#games" },
    { label: "About", href: "/#about" },
    { label: "News", href: "/#updates" },
    { label: "Contact", href: "/#contact" },
  ],
  featuredGamePath: "/games/backrooms-lost-in-time",
} as const;
