import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  getDeveloperSession,
  isDeveloperAuthConfigured,
} from "@/lib/auth/developer";
import { DeveloperLoginClient } from "@/components/developer/DeveloperLoginClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Developer Login",
  robots: { index: false, follow: false },
};

export default async function DeveloperLoginPage() {
  const session = await getDeveloperSession();
  if (session.authenticated) {
    redirect("/developer/analytics");
  }

  return (
    <DeveloperLoginClient
      isAuthConfigured={isDeveloperAuthConfigured()}
      requiresEmail={Boolean(process.env.DEVELOPER_ADMIN_EMAIL?.trim())}
    />
  );
}
