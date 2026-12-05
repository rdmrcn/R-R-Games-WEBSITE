import { NextRequest, NextResponse } from "next/server";
import { getDeveloperSession } from "@/lib/auth/developer";
import {
  queryDeveloperAnalytics,
  type DateRangePreset,
} from "@/lib/analytics/queries";

const VALID_PRESETS = new Set<DateRangePreset>([
  "today",
  "7d",
  "30d",
  "90d",
  "all",
  "custom",
]);

export async function GET(request: NextRequest) {
  const session = await getDeveloperSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { error: "Unauthorized — administrator authentication required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { searchParams } = new URL(request.url);
  const rawPreset = (searchParams.get("range") || "30d") as DateRangePreset;
  const preset: DateRangePreset = VALID_PRESETS.has(rawPreset)
    ? rawPreset
    : "30d";

  const data = await queryDeveloperAnalytics({
    preset,
    customFrom: searchParams.get("from"),
    customTo: searchParams.get("to"),
  });

  return NextResponse.json(data, {
    status: 200,
    headers: { "Cache-Control": "no-store" },
  });
}
