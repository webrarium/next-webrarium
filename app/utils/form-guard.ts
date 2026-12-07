import { createHmac, timingSafeEqual } from "crypto";

// Server-only helpers that protect the contact form from bots.

const MIN_AGE_MS = 3_000; // a person needs a few seconds to fill in the form
const MAX_AGE_MS = 24 * 60 * 60 * 1000; // a token is valid for a day

function secret() {
  // FORM_SECRET can be set on Vercel; otherwise reuse the mail password, which is secret anyway.
  return process.env.FORM_SECRET || process.env.MY_PASSWORD || "webrarium-form";
}

function sign(ts: number) {
  return createHmac("sha256", secret()).update(`contact:${ts}`).digest("hex");
}

/** Token handed to the browser when the form is shown: "<server time>.<signature>". */
export function issueFormToken() {
  const ts = Date.now();
  return `${ts}.${sign(ts)}`;
}

/** The token must be issued by this server, at least 3 s and at most 24 h ago. */
export function checkFormToken(token: unknown): boolean {
  if (typeof token !== "string") return false;
  const [tsRaw, sig] = token.split(".");
  const ts = Number(tsRaw);
  if (!Number.isFinite(ts) || !sig) return false;
  const expected = Buffer.from(sign(ts));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return false;
  const age = Date.now() - ts;
  return age >= MIN_AGE_MS && age <= MAX_AGE_MS;
}

const ALLOWED_HOSTS = /(^|\.)webrarium\.com$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/;

/** Browsers always send Origin on a POST from the site; a foreign Origin means a cross-site bot. */
export function checkOrigin(origin: string | null): boolean {
  if (!origin) return true; // some privacy tools strip it; the token check still applies
  try {
    return ALLOWED_HOSTS.test(new URL(origin).hostname);
  } catch {
    return false;
  }
}

/** One "word" of random Latin letters with constant case switching, e.g. "cvaTrrAHYqUDjnkODQUgw". */
function looksRandom(value: string): boolean {
  const s = value.trim();
  if (s.length < 10 || /\s/.test(s) || !/^[A-Za-z]+$/.test(s)) return false;
  let switches = 0;
  for (let i = 1; i < s.length; i++) {
    const a = s[i - 1], b = s[i];
    if ((a === a.toUpperCase()) !== (b === b.toUpperCase())) switches++;
  }
  return switches >= 4;
}

/** Gmail addresses broken up with many dots, e.g. a.meb.o.v.am.ato.742@gmail.com. */
function dottedGmail(email: string): boolean {
  const [local, domain] = email.toLowerCase().split("@");
  return /^(gmail|googlemail)\.com$/.test(domain || "") && (local.match(/\./g) || []).length >= 4;
}

/** Typical bot submission: gibberish name or message, or a dotted-up Gmail address. */
export function looksLikeSpam(name: string, email: string, message: string): boolean {
  return looksRandom(name) || looksRandom(message) || dottedGmail(email);
}
