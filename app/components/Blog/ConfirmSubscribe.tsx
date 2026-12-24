"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/app/lib/blog";
import s from "./Subscribe.module.css";

const T = {
  uk: {
    ask: ["Ще один крок", "Натисніть кнопку, і раз на тиждень ми надсилатимемо вам головні новини AI."],
    done: ["Ви підписані", "Наступний лист прийде з найближчою розсилкою. Відписатися можна з будь-якого листа."],
    bad: ["Посилання не спрацювало", "Можливо, воно застаріло. Підпишіться ще раз на сторінці новин."],
    fail: "Не вдалося підписати. Спробуйте ще раз за хвилину.",
    button: "Підтвердити підписку",
    news: "До новин AI",
  },
  en: {
    ask: ["One more step", "Press the button and we will send you the main AI news once a week."],
    done: ["You are subscribed", "The next email will come with the nearest issue. You can unsubscribe from any email."],
    bad: ["The link didn't work", "It may have expired. Subscribe again on the news page."],
    fail: "Could not subscribe you. Try again in a minute.",
    button: "Confirm subscription",
    news: "To the AI news",
  },
};

// A button rather than an automatic confirmation: mail scanners open links, but they don't press buttons.
export default function ConfirmSubscribe({ locale, token }: { locale: Locale; token: string }) {
  const t = T[locale];
  const [state, setState] = useState<"ask" | "done" | "bad">(token ? "ask" : "bad");
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState(false);
  async function confirm() {
    setBusy(true);
    setFail(false);
    const status = await fetch("/api/subscribe/confirm", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
    }).then((r) => r.status, () => 0);
    if (status === 200) setState("done");
    else if (status === 400) setState("bad");
    else setFail(true);
    setBusy(false);
  }
  return (
    <div className={s.page} aria-live="polite">
      <h1>{t[state][0]}</h1>
      <p>{t[state][1]}</p>
      {state === "ask" ? (
        <p><button type="button" onClick={confirm} disabled={busy}>{t.button}</button></p>
      ) : (
        <p><Link href={`${locale === "en" ? "/en" : ""}/blog/news`}>{t.news} →</Link></p>
      )}
      {fail && <p>{t.fail}</p>}
    </div>
  );
}
