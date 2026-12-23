import Link from "next/link";
import styles from "./Calculator.module.css";
import { MODELS } from "@/app/lib/ai-prices";
import { articlePath } from "@/app/lib/blog";

/** Big promo banner leading to the chatbot cost calculator. */
const COPY = {
  chatbot: {
    slug: "kalkuliator-vartosti-chat-bota",
    title: { uk: "Калькулятор вартості чат-бота", en: "Chatbot cost calculator" },
    text: {
      uk: "Введіть кількість діалогів і побачите щомісячну оплату AI для кожної моделі, звільнені години менеджерів і термін окупності.",
      en: "Enter your number of conversations and see the monthly AI bill for every model, the manager hours saved and the payback period.",
    },
    facts: (en: boolean) => [en ? `${MODELS.length} Claude, GPT and Gemini models` : "Claude, GPT і Gemini", en ? "official list prices" : "офіційні прайси", en ? "results in USD" : "курс НБУ"],
  },
  site: {
    slug: "kalkuliator-vartosti-saitu",
    title: { uk: "Калькулятор вартості сайту", en: "Website cost calculator" },
    text: {
      uk: "Порахуйте, скільки коштує володіння сайтом за рік на Webflow, Framer, Shopify чи власному хостингу, і за скільки місяців окупиться розробка.",
      en: "Work out what owning a website costs per year on Webflow, Framer, Shopify or your own hosting, and how many months development takes to pay off.",
    },
    facts: (en: boolean) => [en ? "Webflow, Framer, Shopify plans" : "тарифи Webflow, Framer, Shopify", en ? "cost per lead" : "вартість заявки", en ? "payback" : "окупність"],
  },
};

export default function CalcBanner({ locale, kind = "chatbot" }: { locale: "uk" | "en"; kind?: "chatbot" | "site" }) {
  const en = locale === "en";
  const c = COPY[kind];
  const href = articlePath(c.slug, locale) || `${en ? "/en" : ""}/blog/${c.slug}`;
  return (
    <Link href={href} className={styles.banner}>
      <span className={styles.banner_icon} aria-hidden>
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2.5" width="16" height="19" rx="3" />
          <rect x="7" y="5.5" width="10" height="4" rx="1" />
          <path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01" strokeWidth="2.6" />
        </svg>
      </span>
      <span className={styles.banner_body}>
        <span className={styles.banner_kicker}>{en ? "Exact calculation" : "Точний прорахунок"}</span>
        <span className={styles.banner_title}>{en ? c.title.en : c.title.uk}</span>
        <span className={styles.banner_text}>{en ? c.text.en : c.text.uk}</span>
        <span className={styles.banner_facts}>
          {c.facts(en).map((f) => (
            <span key={f}>{f}</span>
          ))}
        </span>
      </span>
      <span className={styles.banner_btn}>{en ? "Calculate the cost →" : "Порахувати вартість →"}</span>
    </Link>
  );
}
