import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { blockedCountry, sendLead } from "@/app/utils/desk";
import { checkFormToken, checkOrigin, looksLikeSpam } from "@/app/utils/form-guard";

export const dynamic = "force-dynamic";
const no = (error: string, status: number) => NextResponse.json({ error }, { status });

/** "Ask Anything" widget: the request goes to the helpdesk. If it is unreachable, it goes by email so nothing is lost. */
export async function POST(request: NextRequest) {
  if (blockedCountry(request)) return no("Unavailable", 451);
  if (!checkOrigin(request.headers.get("origin"))) return no("Rejected", 403);
  const b = await request.json().catch(() => null);
  const message = typeof b?.message === "string" ? b.message.trim() : "";
  const contact = typeof b?.contact === "string" ? b.contact.replace(/[\r\n]+/g, " ").trim() : "";
  const page = typeof b?.page === "string" && b.page.startsWith("/") ? b.page.slice(0, 200) : "/";
  if (b?.website) return no("Rejected", 400);
  if (message.length < 2 || message.length > 5000 || contact.length < 3 || contact.length > 200) return no("Invalid form data", 400);
  if (!checkFormToken(b.token)) return no("Expired form", 400);
  if ((message.match(/https?:\/\//g) || []).length > 5) return no("Too many links", 400);
  if (looksLikeSpam("", contact, message)) {
    console.warn("ask: spam dropped");
    return NextResponse.json({ ok: true });
  }
  const r = await sendLead(request, { message, contact, page: `https://webrarium.com${page}`, kind: "widget" });
  if (r === "ok") return NextResponse.json({ ok: true });
  if (r === "limit") return no("Too many requests", 429);
  try {
    await nodemailer
      .createTransport({ service: "gmail", auth: { user: process.env.MY_EMAIL, pass: process.env.MY_PASSWORD } })
      .sendMail({ from: process.env.MY_EMAIL, to: process.env.MY_EMAIL, subject: `Ask Anything: ${contact.slice(0, 100)}`, text: `${message}\n\n${contact}\nhttps://webrarium.com${page}` });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("ask: email fallback failed", e instanceof Error ? e.message : e);
    return no("Could not send", 502);
  }
}
