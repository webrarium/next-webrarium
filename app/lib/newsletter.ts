import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";
import type { Locale } from "@/app/lib/blog";

/**
 * Weekly AI news by email. Resend keeps the list (one segment per language) and handles unsubscribing.
 * Nobody gets on the list until they press the button from the confirmation email.
 * Needs RESEND_API_KEY (full access: it adds contacts). Without it the form is not shown.
 */
const SEGMENT: Record<Locale, string> = {
  uk: "4d1ae029-b004-45e1-b3cb-bebbe19d35f4",
  en: "15935a09-2396-46a4-bb1b-74de81ccaa98",
};
const FROM = "Webrarium <hello@webrarium.com>";
const REPLY_TO = "wewebrarium@gmail.com";
const DAYS = 7;

export const newsletterOn = () => !!process.env.RESEND_API_KEY;
/** Previews show the form without a key, so its look can be checked before a merge. */
export const showNewsletter = () => newsletterOn() || process.env.VERCEL_ENV === "preview";

const key = () => createHash("sha256").update(`newsletter:${process.env.RESEND_API_KEY}`).digest();

/** The address travels in the link encrypted, so it doesn't end up readable in logs and analytics. */
export function makeToken(email: string, locale: Locale) {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key(), iv);
  const data = Buffer.concat([c.update(JSON.stringify([email, locale, Date.now() + DAYS * 864e5]), "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), data]).toString("base64url");
}

export function readToken(token: unknown): { email: string; locale: Locale } | null {
  if (typeof token !== "string" || token.length > 1000 || !newsletterOn()) return null;
  try {
    const b = Buffer.from(token, "base64url");
    const d = createDecipheriv("aes-256-gcm", key(), b.subarray(0, 12), { authTagLength: 16 });
    d.setAuthTag(b.subarray(12, 28));
    const [email, locale, until] = JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8"));
    return Date.now() < until ? { email, locale } : null;
  } catch {
    return null;
  }
}

function resend(method: string, path: string, body?: object, headers: Record<string, string> = {}) {
  return fetch(`https://api.resend.com${path}`, {
    method,
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json", ...headers },
    body: body && JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
}

const MAIL = {
  uk: {
    subject: "Підтвердьте підписку на новини AI",
    text: "Ви залишили цю адресу на webrarium.com, щоб раз на тиждень отримувати головні новини AI. Натисніть кнопку, і ми додамо вас до розсилки.",
    button: "Підтвердити підписку",
    ignore: "Якщо це були не ви, нічого не робіть: без підтвердження листів не буде. Посилання діє 7 днів.",
  },
  en: {
    subject: "Confirm your AI news subscription",
    text: "You left this address on webrarium.com to get the main AI news once a week. Press the button and we will add you to the list.",
    button: "Confirm subscription",
    ignore: "If it wasn't you, do nothing: without confirmation there will be no emails. The link works for 7 days.",
  },
};

export async function sendConfirmation(email: string, locale: Locale, origin: string) {
  const m = MAIL[locale];
  const url = `${origin}${locale === "en" ? "/en" : ""}/blog/news/subscribe?t=${makeToken(email, locale)}`;
  // At most one letter an hour to one address, however many times the form is sent.
  const once = createHash("sha256").update(`${email}:${locale}:${Math.floor(Date.now() / 36e5)}`).digest("hex");
  const r = await resend(
    "POST",
    "/emails",
    {
      from: FROM,
      to: [email],
      reply_to: REPLY_TO,
      subject: m.subject,
      text: `${m.text}\n\n${url}\n\n${m.ignore}\n\nWebrarium\nhttps://webrarium.com`,
      html: `<!doctype html><html lang="${locale}"><body style="margin:0;padding:32px 16px;background:#f4f5f2;font-family:Arial,Helvetica,sans-serif;color:#1c1f1a"><div style="max-width:520px;margin:0 auto;padding:32px;background:#ffffff;border-radius:12px"><p style="margin:0 0 20px;font-size:18px;font-weight:bold">Webrarium</p><p style="margin:0 0 24px;font-size:16px;line-height:1.6">${m.text}</p><p style="margin:0 0 24px"><a href="${url}" style="display:inline-block;padding:14px 24px;background:#507a49;color:#ffffff;border-radius:8px;font-size:16px;text-decoration:none">${m.button}</a></p><p style="margin:0;font-size:14px;line-height:1.6;color:#5d6459">${m.ignore}</p></div></body></html>`,
    },
    { "idempotency-key": `news-confirm-${once}` }
  );
  // 409: this address was already sent a letter within the hour
  if (r.ok || r.status === 409) return true;
  console.error("newsletter: confirmation not sent", r.status, (await r.text()).slice(0, 300));
  return false;
}

export async function addSubscriber(email: string, locale: Locale) {
  const id = encodeURIComponent(email);
  const created = await resend("POST", "/contacts", { email, unsubscribed: false, segments: [{ id: SEGMENT[locale] }] });
  // Also covers people who are already on the list or come back after unsubscribing.
  const patched = await resend("PATCH", `/contacts/${id}`, { unsubscribed: false });
  const seg = await resend("POST", `/contacts/${id}/segments/${SEGMENT[locale]}`);
  if ((created.ok || patched.ok) && (created.ok || seg.ok || seg.status === 409)) return true;
  console.error("newsletter: contact not added", created.status, patched.status, seg.status);
  return false;
}
