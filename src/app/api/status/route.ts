import { NextResponse } from "next/server";
import { isDemoMode, MODEL } from "@/lib/anthropic";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ demo: isDemoMode(), model: MODEL });
}
