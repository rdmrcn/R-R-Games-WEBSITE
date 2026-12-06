import type { Metadata, Viewport } from "next";
import { Cinzel, IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AnalyticsTracker } from "@/components/analytics/AnalyticsTracker";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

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

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-cinzel",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#111318",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "R&R Games — Independent Game Development & Publishing Studio",
    template: "%s | R&R Games",
  },
  description:
    "Official corporate website of R&R Games, an independent game development and publishing studio creating immersive worlds and distinctive gaming experiences.",
  keywords: [
    "R&R Games",
    "independent game studio",
    "game publisher",
    "indie games",
    "Backrooms: Lost In Time",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "R&R Games",
    title: "R&R Games — Independent Game Development & Publishing Studio",
    description:
      "Independent worlds. Distinctive experiences. Official website of R&R Games.",
    images: [
      {
        url: "/branding/rr-games-logo-3d.png",
        width: 1376,
        height: 768,
        alt: "R&R Games — Independent Game Development Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "R&R Games — Independent Game Development Studio",
    description:
      "Independent worlds. Distinctive experiences. Official website of R&R Games.",
    images: ["/branding/rr-games-logo-3d.png"],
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
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${ibmPlexMono.variable} ${cinzel.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-corp-bg text-corp-ink antialiased selection:bg-corp-navy-accent selection:text-white">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
