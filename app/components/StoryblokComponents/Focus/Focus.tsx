import { storyblokEditable } from "@storyblok/react/rsc";
import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "./Focus.module.css";
import { TOOLS } from "@/app/lib/blog-tools";

type P = { uk: string; en: string };
// Kept in code so all six cards have the same shape: short title, one-sentence promise, tools, link.
const CARDS: { slug: string; title: P; text: P; tools: string[] }[] = [
  {
    slug: "ai-automation",
    title: { uk: "Чат-боти та AI-агенти", en: "Chatbots & AI agents" },
    text: {
      uk: "Боти для Telegram, Instagram і сайту відповідають клієнтам 24/7, приймають заявки й працюють з вашою CRM.",
      en: "Bots for Telegram, Instagram and your website answer customers 24/7, take requests and work with your CRM.",
    },
    tools: ["claude", "chatgpt", "telegram"],
  },
  {
    slug: "company-websites",
    title: { uk: "Сайти для бізнесу", en: "Business websites" },
    text: {
      uk: "Корпоративні сайти й лендінги, що приносять заявки: від прототипу до SEO-готового запуску.",
      en: "Corporate sites and landing pages that bring in leads: from prototype to an SEO-ready launch.",
    },
    tools: ["webflow", "nextdotjs", "wordpress"],
  },
  {
    slug: "online-store",
    title: { uk: "Інтернет-магазини під ключ", en: "Turnkey online stores" },
    text: {
      uk: "Магазини на Shopify і WooCommerce з онлайн-оплатою, Новою поштою та зручним каталогом.",
      en: "Stores on Shopify and WooCommerce with online payments, shipping and an easy catalogue.",
    },
    tools: ["shopify", "woocommerce", "novaposhta"],
  },
  {
    slug: "digital-advertising",
    title: { uk: "Реклама й аналітика", en: "Ads & analytics" },
    text: {
      uk: "Google Ads і Meta з налаштованим відстеженням заявок: видно, скільки коштує кожен клієнт.",
      en: "Google Ads and Meta with lead tracking set up, so you see what every customer costs.",
    },
    tools: ["googleads", "meta", "googleanalytics"],
  },
  {
    slug: "business-automation",
    title: { uk: "Автоматизація процесів", en: "Process automation" },
    text: {
      uk: "Зв'язуємо CRM, таблиці, пошту й месенджери через Make, Zapier і n8n, щоб рутина робилась сама.",
      en: "We connect your CRM, sheets, email and messengers with Make, Zapier and n8n so routine runs itself.",
    },
    tools: ["make", "zapier", "n8n"],
  },
  {
    slug: "product-design",
    title: { uk: "UX/UI-дизайн", en: "UX/UI design" },
    text: {
      uk: "Дослідження, прототипи й дизайн-системи у Figma для сайтів і мобільних застосунків.",
      en: "Research, prototypes and design systems in Figma for websites and mobile apps.",
    },
    tools: ["figma"],
  },
];

export default function Focus({ blok }: { blok: any }) {
  const params = useParams();
  const en = params?.locale === "en";
  const L = (p: P) => (en ? p.en : p.uk);
  return (
    <section {...storyblokEditable(blok)} id="services">
      <div className="container">
        <h2>{blok.title}</h2>
        <div className={styles.grid}>
          {CARDS.map((c, i) => (
            <Link key={c.slug} href={`${en ? "/en" : ""}/services/${c.slug}`} className={styles.card}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.title}>{L(c.title)}</h3>
              <p className={styles.text}>{L(c.text)}</p>
              <div className={styles.foot}>
                <span className={styles.tools}>
                  {c.tools
                    .map((k) => TOOLS[k])
                    .filter(Boolean)
                    .map((tool) => (
                      <span key={tool.key} className={styles.tool} title={tool.name} style={{ WebkitMaskImage: `url(${tool.file})`, maskImage: `url(${tool.file})` }} aria-hidden />
                    ))}
                </span>
                <span className={styles.more}>{en ? "Learn more" : "Детальніше"} →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
