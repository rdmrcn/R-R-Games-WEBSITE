import React from "react";
import type { Metadata } from "next";
import { NewsHubClient } from "@/components/studio/NewsHubClient";

export const metadata: Metadata = {
  title: "News & Development Updates",
  description:
    "Official Steam-style news and development updates from R&R Games, including Early Access release updates for Backrooms: Lost In Time.",
  alternates: {
    canonical: "/news",
  },
};

export default function NewsPage() {
  return <NewsHubClient />;
}
