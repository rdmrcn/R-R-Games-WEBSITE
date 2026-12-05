import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getDeveloperSession } from "@/lib/auth/developer";
import { queryDeveloperAnalytics } from "@/lib/analytics/queries";
import { DeveloperAnalyticsDashboard } from "@/components/developer/DeveloperAnalyticsDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Developer Analytics Dashboard",
  robots: { index: false, follow: false },
};

export default async function DeveloperAnalyticsPage() {
  const session = await getDeveloperSession();
  if (!session.authenticated) {
    redirect("/developer/login");
  }

  const initialData = await queryDeveloperAnalytics({ preset: "30d" });

  return (
    <DeveloperAnalyticsDashboard
      adminLabel={session.adminLabel || "R&R Admin"}
      initialData={initialData}
    />
  );
}
