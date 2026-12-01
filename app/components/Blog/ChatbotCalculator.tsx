"use client";
import { useMemo, useState } from "react";
import styles from "./Calculator.module.css";
import { MODELS, PRICES_CHECKED, dialogTokens, monthlyCost } from "@/app/lib/ai-prices";

type L = "uk" | "en";
const T = {
  uk: {
    h1: "1. Скільки коштуватиме AI щомісяця",
    dialogs: "Діалогів на місяць",
    msgs: "Повідомлень клієнта в одному діалозі",
    kb: "Обсяг інструкцій і бази знань у кожному запиті",
    kbOpts: ["Невеликий (≈2 000 токенів): FAQ на сторінку", "Середній (≈6 000): каталог послуг, умови, ціни", "Великий (≈15 000): докладна база знань"],
    reply: "Довжина відповіді бота",
    replyOpts: ["Коротка (≈150 токенів)", "Звичайна (≈300)", "Розгорнута (≈600)"],
    lang: "Мова діалогів",
    langOpts: ["Українська", "Англійська"],
    cache: "Кешування інструкцій і бази знань",
    cacheHint: "Провайдери беруть за повторно надіслану частину запиту в рази менше. Ми вмикаємо це за замовчуванням.",
    model: "Модель",
    tier: { light: "легка", mid: "середня", flagship: "флагман" },
    perMonth: "на місяць",
    perDialog: "за діалог",
    tokens: "Токенів на діалог",
    inTok: "вхідних",
    outTok: "вихідних",
    h2: "2. Скільки це заощадить",
    minutes: "Хвилин менеджера на одне звернення",
    share: "Частка звернень, які бот закриє сам, %",
    hour: "Вартість години менеджера, грн",
    rate: "Курс долара, грн",
    rateNote: "офіційний курс НБУ",
    chosen: "Модель для розрахунку окупності",
    hours: "Годин менеджера звільняється",
    saved: "Економія на зарплаті",
    ai: "Оплата AI",
    net: "Чиста вигода на місяць",
    h3: "3. Коли окупиться розробка",
    dev: "Вартість розробки з комерційної пропозиції, грн",
    devHint: "Впишіть суму з пропозиції, яку ви отримали (від нас чи від інших). Калькулятор покаже термін окупності.",
    payback: "Окупність",
    months: "міс.",
    never: "не окупиться: економія менша за оплату AI",
    showLegacy: "Показати попередні покоління моделей",
    hideLegacy: "Сховати попередні покоління",
    legacy: "попереднє покоління",
    note: `Ціни моделей — офіційні прайси Anthropic, OpenAI і Google станом на ${PRICES_CHECKED.split("-").reverse().join(".")}, стандартний тариф, без пакетної обробки. Хостинг бота (зазвичай від 0 до 20 $ на місяць) і ПДВ сюди не входять.`,
  },
  en: {
    h1: "1. What AI will cost per month",
    dialogs: "Conversations per month",
    msgs: "Customer messages per conversation",
    kb: "Instructions and knowledge base sent with each request",
    kbOpts: ["Small (≈2,000 tokens): a one-page FAQ", "Medium (≈6,000): services, terms, prices", "Large (≈15,000): a detailed knowledge base"],
    reply: "Bot reply length",
    replyOpts: ["Short (≈150 tokens)", "Normal (≈300)", "Detailed (≈600)"],
    lang: "Conversation language",
    langOpts: ["Ukrainian", "English"],
    cache: "Cache instructions and knowledge base",
    cacheHint: "Providers charge several times less for the repeated part of a request. We turn this on by default.",
    model: "Model",
    tier: { light: "light", mid: "mid", flagship: "flagship" },
    perMonth: "per month",
    perDialog: "per conversation",
    tokens: "Tokens per conversation",
    inTok: "input",
    outTok: "output",
    h2: "2. What it will save",
    minutes: "Manager minutes per request",
    share: "Share of requests the bot closes on its own, %",
    hour: "Manager cost per hour, $",
    rate: "USD exchange rate, UAH",
    rateNote: "official NBU rate",
    chosen: "Model for the payback calculation",
    hours: "Manager hours freed up",
    saved: "Salary savings",
    ai: "AI usage",
    net: "Net benefit per month",
    h3: "3. When development pays off",
    dev: "Development cost from the quote, $",
    devHint: "Enter the amount from the quote you received (ours or anyone else's). The calculator shows the payback period.",
    payback: "Payback",
    months: "mo.",
    never: "won't pay off: savings are lower than the AI bill",
    showLegacy: "Show previous model generations",
    hideLegacy: "Hide previous generations",
    legacy: "previous generation",
    note: `Model prices are the official Anthropic, OpenAI and Google list prices as of ${PRICES_CHECKED}, standard tier, no batch processing. Bot hosting (usually $0–20 a month) and VAT are not included.`,
  },
};

const KB = [2000, 6000, 15000];
const REPLY = [150, 300, 600];
// a typical short customer message; Ukrainian text takes noticeably more tokens than English
const USER_MSG = { uk: 70, en: 40 };
const LANG_K = { uk: 1.4, en: 1 };

const usd = (v: number) =>
  v < 0.01 ? `$${v.toFixed(4)}` : v < 1 ? `$${v.toFixed(3)}` : `$${v.toLocaleString("en-US", { maximumFractionDigits: v < 100 ? 1 : 0 })}`;

function Num({ label, value, set, min = 0, max, step = 1 }: { label: string; value: number; set: (v: number) => void; min?: number; max?: number; step?: number }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input type="number" inputMode="decimal" value={value} min={min} max={max} step={step} onChange={(e) => set(Math.max(min, Number(e.target.value) || 0))} />
    </label>
  );
}

function Seg({ label, opts, value, set }: { label: string; opts: string[]; value: number; set: (v: number) => void }) {
  return (
    <div className={styles.field}>
      <span>{label}</span>
      <div className={styles.seg} role="radiogroup" aria-label={label}>
        {opts.map((o, i) => (
          <button key={o} type="button" role="radio" aria-checked={value === i} className={value === i ? styles.seg_on : ""} onClick={() => set(i)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ChatbotCalculator({ locale, usdRate }: { locale: L; usdRate: number | null }) {
  const t = T[locale];
  const [dialogs, setDialogs] = useState(1000);
  const [msgs, setMsgs] = useState(4);
  const [kb, setKb] = useState(1);
  const [reply, setReply] = useState(1);
  const [lang, setLang] = useState(locale === "en" ? 1 : 0);
  const [caching, setCaching] = useState(true);
  const [minutes, setMinutes] = useState(3);
  const [share, setShare] = useState(60);
  const [hour, setHour] = useState(locale === "en" ? 10 : 200);
  const [rate, setRate] = useState(usdRate ? Math.round(usdRate * 100) / 100 : 42);
  const [modelId, setModelId] = useState("haiku-5.5");
  const [dev, setDev] = useState(0);
  const [legacy, setLegacy] = useState(false);

  const k = lang === 0 ? LANG_K.uk : LANG_K.en;
  const tok = useMemo(
    () => dialogTokens(Math.max(1, Math.round(msgs)), KB[kb], Math.round((lang === 0 ? USER_MSG.uk : USER_MSG.en)), Math.round(REPLY[reply] * k)),
    [msgs, kb, reply, lang, k]
  );
  const rows = useMemo(
    () => MODELS.map((m) => ({ m, cost: monthlyCost(m, dialogs, tok, caching) })),
    [dialogs, tok, caching]
  );
  const chosen = rows.find((r) => r.m.id === modelId) || rows[0];
  const shown = rows.filter((r) => legacy || !r.m.legacy);
  const maxCost = Math.max(...shown.map((r) => r.cost), 0.0001);

  const hoursSaved = (dialogs * (share / 100) * minutes) / 60;
  const savedUah = hoursSaved * hour;
  const en = locale === "en";
  // English version works in dollars end to end; Ukrainian converts the USD API price at the NBU rate
  const fx = en ? 1 : rate;
  const aiUah = chosen.cost * fx;
  const netUah = savedUah - aiUah;
  const payback = dev > 0 ? (netUah > 0 ? dev / netUah : Infinity) : null;
  const uah = (v: number) => (en ? `${v < 0 ? "−" : ""}$${Math.round(Math.abs(v)).toLocaleString("en-US")}` : `${Math.round(v).toLocaleString("uk-UA")} грн`);
  const inTotal = tok.fixedIn + tok.historyIn;

  return (
    <div className={styles.calc}>
      <section className={styles.block}>
        <h3>{t.h1}</h3>
        <div className={styles.grid}>
          <Num label={t.dialogs} value={dialogs} set={setDialogs} step={100} />
          <Num label={t.msgs} value={msgs} set={setMsgs} min={1} max={40} />
        </div>
        <Seg label={t.kb} opts={t.kbOpts} value={kb} set={setKb} />
        <Seg label={t.reply} opts={t.replyOpts} value={reply} set={setReply} />
        <div className={styles.grid}>
          <Seg label={t.lang} opts={t.langOpts} value={lang} set={setLang} />
          <label className={styles.check}>
            <input type="checkbox" checked={caching} onChange={(e) => setCaching(e.target.checked)} />
            <span>
              {t.cache}
              <small>{t.cacheHint}</small>
            </span>
          </label>
        </div>
        <p className={styles.tokens}>
          {t.tokens}: <b>{Math.round(inTotal).toLocaleString("uk-UA")}</b> {t.inTok} · <b>{Math.round(tok.out).toLocaleString("uk-UA")}</b> {t.outTok}
        </p>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t.model}</th>
              <th>{t.perMonth}</th>
              <th className={styles.hide_sm}>{t.perDialog}</th>
            </tr>
          </thead>
          <tbody>
            {shown.map(({ m, cost }) => (
              <tr key={m.id} className={`${m.id === modelId ? styles.row_on : ""} ${m.legacy ? styles.row_legacy : ""}`} onClick={() => setModelId(m.id)}>
                <td>
                  <span className={styles.model}>{m.name}</span>
                  <span className={`${styles.tier} ${styles["tier_" + m.tier]}`}>{t.tier[m.tier]}</span>
                  {m.legacy && <span className={styles.legacy_tag}>{t.legacy}</span>}
                </td>
                <td>
                  <div className={styles.bar_wrp}>
                    <span className={styles.bar} style={{ width: `${Math.max(2, (cost / maxCost) * 100)}%` }} />
                    <b>{usd(cost)}</b>
                    {!en && <small>≈ {uah(cost * rate)}</small>}
                  </div>
                </td>
                <td className={styles.hide_sm}>{usd(cost / Math.max(1, dialogs))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button type="button" className={styles.legacy_btn} onClick={() => setLegacy((v) => !v)} aria-expanded={legacy}>
          {legacy ? t.hideLegacy : t.showLegacy}
        </button>
      </section>

      <section className={styles.block}>
        <h3>{t.h2}</h3>
        <div className={styles.grid}>
          <Num label={t.minutes} value={minutes} set={setMinutes} step={0.5} />
          <Num label={t.share} value={share} set={(v) => setShare(Math.min(100, v))} max={100} step={5} />
          <Num label={t.hour} value={hour} set={setHour} step={10} />
          {!en && (
            <label className={styles.field}>
              <span>
                {t.rate} {usdRate ? <small>({t.rateNote})</small> : null}
              </span>
              <input type="number" inputMode="decimal" value={rate} step={0.1} onChange={(e) => setRate(Number(e.target.value) || 0)} />
            </label>
          )}
        </div>
        <label className={styles.field}>
          <span>{t.chosen}</span>
          <select value={modelId} onChange={(e) => setModelId(e.target.value)}>
            {MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
                {m.legacy ? ` (${t.legacy})` : ""}
              </option>
            ))}
          </select>
        </label>
        <div className={styles.results}>
          <div>
            <span>{t.hours}</span>
            <b>{Math.round(hoursSaved).toLocaleString("uk-UA")}</b>
          </div>
          <div>
            <span>{t.saved}</span>
            <b>{uah(savedUah)}</b>
          </div>
          <div>
            <span>{t.ai}</span>
            <b>−{uah(aiUah)}</b>
          </div>
          <div className={styles.result_main}>
            <span>{t.net}</span>
            <b>{uah(netUah)}</b>
          </div>
        </div>
      </section>

      <section className={styles.block}>
        <h3>{t.h3}</h3>
        <Num label={t.dev} value={dev} set={setDev} step={en ? 500 : 1000} />
        <p className={styles.hint}>{t.devHint}</p>
        {payback !== null && (
          <div className={styles.results}>
            <div className={styles.result_main}>
              <span>{t.payback}</span>
              <b>{payback === Infinity ? t.never : `${payback < 1 ? "<1" : Math.ceil(payback)} ${t.months}`}</b>
            </div>
          </div>
        )}
      </section>
      <p className={styles.note}>{t.note}</p>
    </div>
  );
}
