import { type NextRequest, NextResponse } from "next/server";
import { readToken } from "@/app/lib/newsletter";

export const dynamic = "force-dynamic";

/** Called by the Neon function that saves subscribers: whose confirmation link is this? */
export async function POST(request: NextRequest) {
  const who = readToken((await request.json().catch(() => null))?.token);
  return NextResponse.json(who || { error: "Expired link" }, { status: who ? 200 : 400, headers: { "cache-control": "no-store" } });
}
