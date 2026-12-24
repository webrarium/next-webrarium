"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Locale } from "@/app/lib/blog";
import s from "./Subscribe.module.css";

const T = {
  uk: {
    title: "Головне за тиждень на пошту",
    lead: "Один лист на тиждень: що змінилося в AI і що з цим робити бізнесу.",
    label: "Ваша пошта",
    send: "Підписатися",
    sending: "Надсилаємо…",
    note: "Відписатися можна в один клік.",
    policy: "Політика приватності",
    sent: "Перевірте пошту: ми надіслали лист із кнопкою підтвердження. Якщо його немає у вхідних, подивіться в «Промоакціях» і спамі.",
    fail: "Не вдалося надіслати лист. Перевірте адресу й спробуйте ще раз.",
  },
  en: {
    title: "The week's main news by email",
    lead: "One email a week: what changed in AI and what a business can do about it.",
    label: "Your email",
    send: "Subscribe",
    sending: "Sending…",
    note: "Unsubscribe in one click.",
    policy: "Privacy policy",
    sent: "Check your inbox: we sent an email with a confirmation button. If it isn't there, look in Promotions and spam.",
    fail: "Could not send the email. Check the address and try again.",
  },
};

export default function Subscribe({ locale }: { locale: Locale }) {
  const t = T[locale];
  const [state, setState] = useState<"" | "sending" | "sent" | "fail">("");
  const token = useRef<Promise<string | undefined>>();
  // The server's signed token is asked for when the visitor turns to the form, not on every page view.
  const getToken = () =>
    (token.current ||= fetch("/api/mail", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => d.token)
      .catch(() => undefined));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      const signed = await getToken();
      // The server turns down tokens younger than 3 s; autofill can be faster than that.
      const age = Date.now() - Number(signed?.split(".")[0]);
      if (age < 3500) await new Promise((r) => setTimeout(r, Math.min(3500, 3500 - age)));
      const r = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: f.get("email"), honeypot: f.get("website"), token: signed, locale }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setState("sent");
    } catch {
      token.current = undefined;
      setState("fail");
    }
  }

  return (
    <section className={s.box} id="subscribe" aria-labelledby="subscribe-title">
      <div>
        <h2 id="subscribe-title">{t.title}</h2>
        <p>{t.lead}</p>
      </div>
      <div>
        {state !== "sent" && (
          <form onSubmit={submit} onFocus={getToken}>
            <label htmlFor="subscribe-email">{t.label}</label>
            <div className={s.row}>
              <input id="subscribe-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="name@example.com" />
              <button type="submit" disabled={state === "sending"}>{state === "sending" ? t.sending : t.send}</button>
            </div>
            <input className={s.trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <p className={s.note}>
              {t.note} <Link href={locale === "en" ? "/en/privacy-policy" : "/privacy-policy"}>{t.policy}</Link>
            </p>
          </form>
        )}
        <p role="status" className={s.status}>{state === "sent" ? t.sent : state === "fail" ? t.fail : ""}</p>
      </div>
    </section>
  );
}
