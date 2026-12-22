"use client";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { sendGAEvent } from "@next/third-parties/google";
import styles from "./Ask.module.css";
import { useDictation } from "./useDictation";

const TEXT = {
  uk: {
    open: "Кажіть", openLabel: "Кажіть: залишити запит голосом або текстом", close: "Закрити",
    title: "Що потрібно зробити?", sub: "Скажіть голосом або напишіть, як у чаті. Прочитає жива людина.",
    ph: "Наприклад: хочу бота, який сам відповідає клієнтам в Instagram", dictate: "Диктувати", again: "Додати голосом",
    cancel: "Скасувати", done: "Готово", wait: "Розпізнаємо голос…",
    contact: "Куди відповісти?", contactPh: "Телефон, пошта або @telegram", send: "Надіслати", sending: "Надсилаємо…",
    noText: "Напишіть або надиктуйте, що потрібно.", noContact: "Залиште телефон, пошту або Telegram, щоб ми могли відповісти.",
    fail: "Не вдалося надіслати. Спробуйте ще раз або напишіть на wewebrarium@gmail.com", limit: "Забагато звернень поспіль. Спробуйте трохи пізніше або напишіть на wewebrarium@gmail.com",
    okTitle: "Дякуємо, отримали!", ok: "Прочитаємо й відповімо туди, куди ви попросили:", more: "Написати ще",
    privacy: "Надсилаючи, ви погоджуєтесь із", policy: "політикою приватності",
    err: { unsupported: "Цей браузер не вміє записувати звук. Напишіть текстом.", denied: "Дозвольте доступ до мікрофона або напишіть текстом.", failed: "Не вдалося розпізнати. Спробуйте ще раз або напишіть текстом.", empty: "Не почули слів. Спробуйте ще раз.", busy: "Диктування зараз перевантажене. Напишіть, будь ласка, текстом." },
  },
  en: {
    open: "Ask Anything", openLabel: "Ask Anything: leave a request by text or voice", close: "Close",
    title: "What do you need done?", sub: "Say it out loud or type it like in a chat. A real person will read it.",
    ph: "For example: I want a bot that answers customers on Instagram", dictate: "Dictate", again: "Add by voice",
    cancel: "Cancel", done: "Done", wait: "Recognising your voice…",
    contact: "Where should we reply?", contactPh: "Phone, email or @telegram", send: "Send", sending: "Sending…",
    noText: "Type or dictate what you need.", noContact: "Leave a phone, email or Telegram so we can reply.",
    fail: "Could not send it. Try again or write to wewebrarium@gmail.com", limit: "Too many messages in a row. Try a bit later or write to wewebrarium@gmail.com",
    okTitle: "Thank you, we got it!", ok: "We will read it and reply to:", more: "Write another",
    privacy: "By sending you agree to the", policy: "privacy policy",
    err: { unsupported: "This browser can't record sound. Please type instead.", denied: "Allow microphone access or type instead.", failed: "Could not recognise it. Try again or type instead.", empty: "We didn't hear any words. Try again.", busy: "Dictation is overloaded right now. Please type instead." },
  },
};
const goodContact = (s: string) => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(s) || /@[A-Za-z0-9_]{4,}/.test(s) || /t\.me\/\w{4,}/i.test(s) || s.replace(/\D/g, "").length >= 9;

/** "Ask Anything": a visitor types or dictates a request, it becomes a lead in the Webrarium helpdesk. */
export default function AskWidget() {
  const en = useParams()?.locale === "en";
  const t = en ? TEXT.en : TEXT.uk;
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);

  // On phones the button starts with its text and shrinks to an icon once the visitor scrolls.
  useEffect(() => {
    const on = () => setSmall(window.scrollY > 240);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <button type="button" className={`${styles.open} ${small ? styles.small : ""}`} aria-label={t.openLabel} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Mic />
        <span>{t.open}</span>
      </button>
      {open && <Panel t={t} en={en} close={() => setOpen(false)} />}
    </>
  );
}

function Panel({ t, en, close }: { t: typeof TEXT.uk; en: boolean; close: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const token = useRef<string>();
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "ok">("idle");
  const [error, setError] = useState("");
  const voice = useDictation(en ? "en" : "uk", (said) => {
    setMessage((m) => (m.trim() ? `${m.trimEnd()} ${said}` : said));
    setError("");
  });

  const loadToken = () => fetch("/api/mail", { cache: "no-store" }).then((r) => r.json()).then((d) => { token.current = d.token; }).catch(() => {});
  useEffect(() => {
    const d = dlg.current;
    if (d && !d.open) d.showModal();
    loadToken();
    try {
      setMessage(sessionStorage.getItem("ask-draft") || "");
      setContact(localStorage.getItem("ask-contact") || "");
    } catch {}
    // iOS keeps the dialog behind the keyboard, so follow the visible part of the screen.
    const vv = window.visualViewport;
    const fit = () => { if (vv && d) { d.style.setProperty("--vh", `${vv.height}px`); d.style.setProperty("--vt", `${vv.offsetTop}px`); } };
    fit();
    vv?.addEventListener("resize", fit);
    vv?.addEventListener("scroll", fit);
    const old = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      vv?.removeEventListener("resize", fit);
      vv?.removeEventListener("scroll", fit);
      document.documentElement.style.overflow = old;
    };
  }, []);
  useEffect(() => { try { sessionStorage.setItem("ask-draft", message); } catch {} }, [message]);
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, window.innerHeight * 0.34)}px`;
  }, [message, status]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "busy" || voice.state !== "idle") return;
    if (message.trim().length < 2) { setError(t.noText); return area.current?.focus(); }
    if (!goodContact(contact)) { setError(t.noContact); return contactRef.current?.focus(); }
    setStatus("busy");
    setError("");
    try {
      if (!token.current) await loadToken();
      const r = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: message.trim(), contact: contact.trim(), website: trap, token: token.current, page: window.location.pathname }),
      });
      if (!r.ok) {
        setStatus("idle");
        loadToken();
        return setError(r.status === 429 ? t.limit : t.fail);
      }
      sendGAEvent("event", "ask_submit", { value: "ask_widget" });
      try { localStorage.setItem("ask-contact", contact.trim()); } catch {}
      setMessage("");
      setStatus("ok");
    } catch {
      setStatus("idle");
      setError(t.fail);
    }
  }

  const has = message.trim().length > 0;
  return (
    <dialog ref={dlg} className={styles.panel} aria-label={t.title} onClose={close} onClick={(e) => { if (e.target === e.currentTarget) dlg.current?.close(); }}>
      <div className={styles.inner}>
        <button type="button" className={styles.close} aria-label={t.close} onClick={() => dlg.current?.close()}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {status === "ok" ? (
          <div className={styles.ok} role="status">
            <Cat />
            <h2>{t.okTitle}</h2>
            <p>{t.ok}<br /><b>{contact}</b></p>
            <button type="button" className={styles.send} onClick={() => { setStatus("idle"); loadToken(); }}>{t.more}</button>
          </div>
        ) : (
          <>
            <div className={styles.head}><h2>{t.title}</h2><p>{t.sub}</p></div>
            <form className={styles.form} onSubmit={submit} noValidate>
              <Cat />
              <div className={styles.box}>
                <textarea ref={area} rows={2} maxLength={5000} value={message} placeholder={t.ph} aria-label={t.title} onChange={(e) => setMessage(e.target.value)} />
                {voice.state === "idle" ? (
                  <button type="button" className={has ? styles.again : styles.dictate} onClick={voice.start}><Mic />{has ? t.again : t.dictate}</button>
                ) : (
                  <div className={styles.rec} role="status">
                    {voice.state === "wait" ? <span>{t.wait}</span> : (
                      <>
                        <i /><b>{Math.floor(voice.sec / 60)}:{String(voice.sec % 60).padStart(2, "0")}</b>
                        <button type="button" onClick={() => voice.stop(false)}>{t.cancel}</button>
                        <button type="button" className={styles.done} onClick={() => voice.stop(true)}>{t.done}</button>
                      </>
                    )}
                  </div>
                )}
                {has && (
                  <div className={styles.reply}>
                    <label htmlFor="ask-contact">{t.contact}</label>
                    <div>
                      <input id="ask-contact" ref={contactRef} type="text" value={contact} maxLength={200} placeholder={t.contactPh} autoComplete="tel" autoCapitalize="none" onChange={(e) => setContact(e.target.value)} />
                      <button type="submit" className={styles.send} disabled={status === "busy" || voice.state !== "idle"}>{status === "busy" ? t.sending : t.send}</button>
                    </div>
                  </div>
                )}
              </div>
              <input className={styles.trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
              {(error || voice.error) && <p className={styles.error} role="alert">{error || t.err[voice.error!]}</p>}
              <p className={styles.privacy}>{t.privacy} <a href={en ? "/en/privacy-policy" : "/privacy-policy"} target="_blank" rel="noreferrer">{t.policy}</a>.</p>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}

const Mic = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-5a3.5 3.5 0 0 0-7 0v5A3.500 3.500 0 0 0 12 15M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3" />
  </svg>
);
/** Pupa peeks over the edge of the box. */
const Cat = () => (
  <svg className={styles.cat} viewBox="110 155 292 216" width="92" height="68" aria-hidden="true">
    <path fill="#fff" d="M118 371V290c0-22 6-41 17-57l3-59c1-12 14-16 22-9l50 44c29-9 62-9 91 0l50-44c8-7 21-3 22 9l3 59c11 16 17 35 17 57v81z" />
    <g className={styles.eyes}><circle cx="206" cy="332" r="37" fill="#3a6b33" /><ellipse cx="206" cy="332" rx="12" ry="29" fill="#1b2e18" /><circle cx="306" cy="332" r="37" fill="#6fa8dc" /><ellipse cx="306" cy="332" rx="12" ry="29" fill="#1b2e18" /></g>
  </svg>
);
