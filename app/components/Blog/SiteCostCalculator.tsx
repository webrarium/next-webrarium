"use client";
import { useState } from "react";
import styles from "./Calculator.module.css";
import { PLATFORMS, PLATFORMS_CHECKED } from "@/app/lib/site-platforms";

type L = "uk" | "en";
const T = {
  uk: {
    h1: "1. Скільки коштує володіння сайтом за рік",
    platform: "Платформа",
    billing: "Оплата тарифу",
    billingOpts: ["щороку (дешевше)", "щомісяця"],
    hosting: "Хостинг на місяць, $",
    apps: "Платні додатки, плагіни, сервіси на місяць, $",
    domain: "Домен на рік, $",
    support: "Години підтримки на місяць",
    rate: "Вартість години підтримки, грн",
    sales: "Продажі через сайт на місяць, грн",
    salesHint: "для комісії Shopify за оплати карткою",
    year: "Разом за рік",
    perMonth: "у середньому на місяць",
    sub: "Тариф платформи",
    fees: "Комісії за оплати",
    other: "Хостинг, домен, додатки",
    sup: "Підтримка",
    h2: "2. Чи окупиться сайт",
    visitors: "Відвідувачів на місяць",
    conv: "Конверсія у заявку, %",
    close: "Із заявок стають клієнтами, %",
    check: "Середній чек, грн",
    margin: "Маржа, %",
    dev: "Вартість розробки з комерційної пропозиції, грн",
    devHint: "Впишіть суму з пропозиції, яку ви отримали (від нас чи від інших).",
    leads: "Заявок на місяць",
    cpl: "Вартість однієї заявки",
    profit: "Прибуток з сайту на місяць",
    payback: "Окупність розробки",
    months: "міс.",
    never: "не окупиться за цих цифр",
    usdRate: "Курс долара, грн",
    note: `Тарифи Webflow, Framer і Shopify — офіційні ціни станом на ${PLATFORMS_CHECKED.split("-").reverse().join(".")}, без ПДВ. Комісія Shopify рахується за стандартною онлайн-ставкою тарифу без фіксованої частини за транзакцію.`,
  },
  en: {
    h1: "1. What owning the website costs per year",
    platform: "Platform",
    billing: "Plan billing",
    billingOpts: ["yearly (cheaper)", "monthly"],
    hosting: "Hosting per month, $",
    apps: "Paid apps, plugins, services per month, $",
    domain: "Domain per year, $",
    support: "Support hours per month",
    rate: "Support cost per hour, $",
    sales: "Sales through the site per month, $",
    salesHint: "for Shopify's card processing fee",
    year: "Total per year",
    perMonth: "on average per month",
    sub: "Platform plan",
    fees: "Payment fees",
    other: "Hosting, domain, apps",
    sup: "Support",
    h2: "2. Will the website pay off",
    visitors: "Visitors per month",
    conv: "Visit-to-lead conversion, %",
    close: "Leads that become customers, %",
    check: "Average order, $",
    margin: "Margin, %",
    dev: "Development cost from the quote, $",
    devHint: "Enter the amount from the quote you received (ours or anyone else's).",
    leads: "Leads per month",
    cpl: "Cost per lead",
    profit: "Profit from the site per month",
    payback: "Development payback",
    months: "mo.",
    never: "won't pay off with these numbers",
    usdRate: "USD exchange rate, UAH",
    note: `Webflow, Framer and Shopify plans are official list prices as of ${PLATFORMS_CHECKED}, excluding VAT. The Shopify fee uses the plan's standard online card rate without the fixed per-transaction part.`,
  },
};

function Num({ label, value, set, step = 1, hint }: { label: string; value: number; set: (v: number) => void; step?: number; hint?: string }) {
  return (
    <label className={styles.field}>
      <span>
        {label} {hint ? <small>({hint})</small> : null}
      </span>
      <input type="number" inputMode="decimal" value={value} min={0} step={step} onChange={(e) => set(Math.max(0, Number(e.target.value) || 0))} />
    </label>
  );
}

export default function SiteCostCalculator({ locale, usdRate }: { locale: L; usdRate: number | null }) {
  const t = T[locale];
  const [pid, setPid] = useState("webflow-premium");
  const [billing, setBilling] = useState(0);
  const [hosting, setHosting] = useState(0);
  const [apps, setApps] = useState(0);
  const [domain, setDomain] = useState(15);
  const [supportH, setSupportH] = useState(2);
  const en = locale === "en";
  const [supportRate, setSupportRate] = useState(en ? 25 : 800);
  const [sales, setSales] = useState(0);
  const [rate, setRate] = useState(usdRate ? Math.round(usdRate * 100) / 100 : 42);
  const [visitors, setVisitors] = useState(3000);
  const [conv, setConv] = useState(2);
  const [close, setClose] = useState(20);
  const [check, setCheck] = useState(en ? 120 : 5000);
  const [margin, setMargin] = useState(30);
  const [dev, setDev] = useState(0);

  const p = PLATFORMS.find((x) => x.id === pid)!;
  const subMonthUsd = p.yearly === null ? 0 : billing === 0 ? p.yearly : p.monthly!;
  // English version works in dollars end to end
  const fx = en ? 1 : rate;
  const subYear = subMonthUsd * 12 * fx;
  const feesYear = p.feePct ? sales * 12 * (p.feePct / 100) : 0;
  const otherYear = (hosting * 12 + apps * 12 + domain) * fx;
  const supYear = supportH * supportRate * 12;
  const total = subYear + feesYear + otherYear + supYear;

  const leads = visitors * (conv / 100);
  const customers = leads * (close / 100);
  const gross = customers * check * (margin / 100);
  const profit = gross - total / 12;
  const cpl = leads > 0 ? total / 12 / leads : 0;
  const payback = dev > 0 ? (profit > 0 ? dev / profit : Infinity) : null;
  const uah = (v: number) => (en ? `${v < 0 ? "−" : ""}$${Math.round(Math.abs(v)).toLocaleString("en-US")}` : `${Math.round(v).toLocaleString("uk-UA")} грн`);

  return (
    <div className={styles.calc}>
      <section className={styles.block}>
        <h3>{t.h1}</h3>
        <label className={styles.field}>
          <span>{t.platform}</span>
          <select value={pid} onChange={(e) => setPid(e.target.value)}>
            {PLATFORMS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
                {x.yearly !== null ? ` — $${x.yearly}/$${x.monthly}` : ""} · {locale === "en" ? x.note.en : x.note.uk}
              </option>
            ))}
          </select>
        </label>
        <div className={styles.grid}>
          {p.yearly !== null ? (
            <div className={styles.field}>
              <span>{t.billing}</span>
              <div className={styles.seg}>
                {t.billingOpts.map((o, i) => (
                  <button key={o} type="button" className={billing === i ? styles.seg_on : ""} onClick={() => setBilling(i)}>
                    {o}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <Num label={t.hosting} value={hosting} set={setHosting} />
          )}
          <Num label={t.apps} value={apps} set={setApps} />
          <Num label={t.domain} value={domain} set={setDomain} />
          {p.feePct ? <Num label={t.sales} value={sales} set={setSales} step={en ? 500 : 10000} hint={t.salesHint} /> : null}
          <Num label={t.support} value={supportH} set={setSupportH} step={0.5} />
          <Num label={t.rate} value={supportRate} set={setSupportRate} step={en ? 5 : 50} />
          {!en && <Num label={t.usdRate} value={rate} set={setRate} step={0.1} />}
        </div>
        <div className={styles.results}>
          <div>
            <span>{t.sub}</span>
            <b>{uah(subYear)}</b>
          </div>
          {p.feePct ? (
            <div>
              <span>{t.fees}</span>
              <b>{uah(feesYear)}</b>
            </div>
          ) : null}
          <div>
            <span>{t.other}</span>
            <b>{uah(otherYear)}</b>
          </div>
          <div>
            <span>{t.sup}</span>
            <b>{uah(supYear)}</b>
          </div>
          <div className={styles.result_main}>
            <span>{t.year}</span>
            <b>{uah(total)}</b>
            <span>
              ≈ {uah(total / 12)} {t.perMonth}
            </span>
          </div>
        </div>
      </section>

      <section className={styles.block}>
        <h3>{t.h2}</h3>
        <div className={styles.grid}>
          <Num label={t.visitors} value={visitors} set={setVisitors} step={100} />
          <Num label={t.conv} value={conv} set={setConv} step={0.5} />
          <Num label={t.close} value={close} set={setClose} step={5} />
          <Num label={t.check} value={check} set={setCheck} step={en ? 10 : 100} />
          <Num label={t.margin} value={margin} set={setMargin} step={5} />
          <Num label={t.dev} value={dev} set={setDev} step={en ? 500 : 1000} />
        </div>
        <p className={styles.hint}>{t.devHint}</p>
        <div className={styles.results}>
          <div>
            <span>{t.leads}</span>
            <b>{Math.round(leads).toLocaleString("uk-UA")}</b>
          </div>
          <div>
            <span>{t.cpl}</span>
            <b>{uah(cpl)}</b>
          </div>
          <div>
            <span>{t.profit}</span>
            <b>{uah(profit)}</b>
          </div>
          {payback !== null && (
            <div className={styles.result_main}>
              <span>{t.payback}</span>
              <b>{payback === Infinity ? t.never : `${payback < 1 ? "<1" : Math.ceil(payback)} ${t.months}`}</b>
            </div>
          )}
        </div>
      </section>
      <p className={styles.note}>{t.note}</p>
    </div>
  );
}
