import { type NextRequest, NextResponse } from "next/server";
import { checkOrigin } from "@/app/utils/form-guard";
import { addSubscriber, readToken } from "@/app/lib/newsletter";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!checkOrigin(request.headers.get("origin"))) return NextResponse.json({ error: "Rejected" }, { status: 403 });
  const token = (await request.json().catch(() => null))?.token;
  if (!readToken(token)) return NextResponse.json({ error: "Expired link" }, { status: 400 });
  const ok = await addSubscriber(token).catch((e) => (console.error("newsletter", e), false));
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Could not subscribe" }, { status: 502 });
}
