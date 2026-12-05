import React from "react";
import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { UnsubscribeClient } from "@/components/studio/UnsubscribeClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Unsubscribe",
  description:
    "Manage your email preferences or unsubscribe from Backrooms: Lost In Time early-release notifications.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;
  const isDatabaseConfigured = isSupabaseConfigured();

  return (
    <UnsubscribeClient
      initialToken={params.token}
      isDatabaseConfigured={isDatabaseConfigured}
    />
  );
}
