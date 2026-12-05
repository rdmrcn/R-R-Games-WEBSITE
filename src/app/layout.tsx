import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "R&R Games — Independent Game Development Studio",
    template: "%s | R&R Games",
  },
  description:
    "Official website of R&R Games, an independent game development and publishing studio creating atmospheric worlds and memorable gameplay. Creators of Backrooms: Lost In Time.",
  keywords: [
    "R&R Games",
    "independent game studio",
    "Backrooms: Lost In Time",
    "Backrooms horror game",
    "cooperative horror game",
    "M.E.G. research team",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "R&R Games",
    title: "R&R Games — Independent Game Development Studio",
    description:
      "Independent game development and publishing studio crafting immersive, atmospheric games. Discover our debut project: Backrooms: Lost In Time.",
    images: [
      {
        url: "/images/blit/level-sewers.png",
        width: 1389,
        height: 765,
        alt: "Backrooms: Lost In Time — R&R Games",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "R&R Games — Independent Game Development Studio",
    description:
      "Independent game development studio behind Backrooms: Lost In Time.",
    images: ["/images/blit/level-sewers.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-studio-bg text-studio-ink antialiased selection:bg-archive-ochre selection:text-archive-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
