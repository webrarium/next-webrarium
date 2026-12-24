import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Marked } from "marked";
import { SERVICES_CATALOG } from "@/app/content/services-catalog";

/**
 * Blog — Ukrainian articles live in /content/blog/*.md, English translations in
 * /content/blog/en/*.md under the same file name. The file name is the article's
 * id (and its Ukrainian URL); an English file can set `slug:` in frontmatter for an
 * English URL. Old /en/blog/<id> URLs redirect to it (see next.config.mjs).
 */

export type Locale = "uk" | "en";
export const BLOG_LOCALES: Locale[] = ["uk", "en"];

export type Category = { slug: string; name: string; description: string; metaDescription: string; service: { name: string; path: string } };

const CATEGORIES_UK: Category[] = [
  {
    slug: "ai",
    name: "AI та чат-боти",
    description: "AI-агенти, чат-боти для Telegram, Instagram і сайту, вибір LLM-моделі та впровадження ШІ в бізнес.",
    metaDescription: "Статті про AI-агентів і чат-ботів для Telegram, Instagram і сайту, вибір між Claude, ChatGPT і Gemini та впровадження ШІ в бізнес, з реальних проєктів.",
    service: { name: "AI-автоматизація для бізнесу", path: "/services/ai-automation" },
  },
  {
    slug: "automation",
    name: "Автоматизація та інтеграції",
    description: "Автоматизація бізнес-процесів, Make, Zapier, n8n, інтеграції Shopify, Нової пошти, Monobank і CRM.",
    metaDescription: "Як автоматизувати бізнес-процеси в Make, Zapier і n8n: інтеграції Shopify, Нової пошти, Monobank і CRM, приклади сценаріїв і підводні камені з практики.",
    service: { name: "Автоматизація бізнес-процесів", path: "/services/business-automation" },
  },
  {
    slug: "ecommerce",
    name: "E-commerce та Shopify",
    description: "Запуск і міграція інтернет-магазинів, Shopify та WooCommerce для українського ринку.",
    metaDescription: "Запуск і міграція інтернет-магазинів: Shopify чи WooCommerce, перенесення без втрати SEO, оплати й Нова пошта, дизайн, що продає. Практика для України.",
    service: { name: "Розробка інтернет-магазинів", path: "/services/online-store" },
  },
  {
    slug: "websites",
    name: "Сайти",
    description: "Корпоративні сайти, лендінги та сайти для подій: вартість, структура, запуск.",
    metaDescription: "Корпоративні сайти й лендінги: скільки коштує сайт, з чого складається ціна, структура, вибір платформи й запуск. Калькулятор вартості та чеклісти.",
    service: { name: "Розробка сайтів", path: "/services/company-websites" },
  },
  {
    slug: "ads",
    name: "Реклама та аналітика",
    description: "Google Ads, Meta Ads, GA4 і відстеження заявок — на реальних кейсах.",
    metaDescription: "Google Ads, Meta Ads і GA4 на реальних кейсах: структура кампаній, відстеження заявок, передача конверсій і ціна ліда. Що працює для послуг і освіти.",
    service: { name: "Цифрова реклама", path: "/services/digital-advertising" },
  },
  {
    slug: "design",
    name: "UX/UI дизайн",
    description: "UX-аудит, дизайн інтерфейсів і чому сайт не продає.",
    metaDescription: "UX-аудит і дизайн інтерфейсів: чому сайт не продає, які проблеми ми знаходимо найчастіше і як перевірити рішення на користувачах до розробки.",
    service: { name: "UX/UI дизайн", path: "/services/product-design" },
  },
];

const CATEGORIES_EN: Category[] = [
  {
    slug: "ai",
    name: "AI & chatbots",
    description: "AI agents, chatbots for Telegram, Instagram and websites, choosing an LLM and rolling out AI in a business.",
    metaDescription: "Articles on AI agents and chatbots for Telegram, Instagram and websites, choosing between Claude, ChatGPT and Gemini, and rolling out AI in a business.",
    service: { name: "AI automation for business", path: "/en/services/ai-automation" },
  },
  {
    slug: "automation",
    name: "Automation & integrations",
    description: "Business process automation with Make, Zapier and n8n; Shopify, Nova Poshta, Monobank and CRM integrations.",
    metaDescription: "How to automate business processes in Make, Zapier and n8n: Shopify, Nova Poshta, Monobank and CRM integrations, real workflows and lessons from practice.",
    service: { name: "Business process automation", path: "/en/services/business-automation" },
  },
  {
    slug: "ecommerce",
    name: "E-commerce & Shopify",
    description: "Launching and migrating online stores, Shopify and WooCommerce for the Ukrainian market.",
    metaDescription: "Launching and migrating online stores: Shopify vs WooCommerce, moving without losing SEO, payments and shipping in Ukraine, and store design that sells.",
    service: { name: "Online store development", path: "/en/services/online-store" },
  },
  {
    slug: "websites",
    name: "Websites",
    description: "Company websites, landing pages and event websites: cost, structure, launch.",
    metaDescription: "Company websites and landing pages: what a website costs and why, structure, choosing a platform and launching. Includes a cost calculator and checklists.",
    service: { name: "Website development", path: "/en/services/company-websites" },
  },
  {
    slug: "ads",
    name: "Ads & analytics",
    description: "Google Ads, Meta Ads, GA4 and lead tracking, based on real projects.",
    metaDescription: "Google Ads, Meta Ads and GA4 from real projects: campaign structure, lead tracking, sending conversions back and cost per lead for services and education.",
    service: { name: "Digital advertising", path: "/en/services/digital-advertising" },
  },
  {
    slug: "design",
    name: "UX/UI design",
    description: "UX audits, interface design and why a website doesn't sell.",
    metaDescription: "UX audits and interface design: why a website doesn't sell, the problems we find most often, and how to test solutions with users before development.",
    service: { name: "UX/UI design", path: "/en/services/product-design" },
  },
];

/** Ukrainian categories (kept for existing imports). */
export const CATEGORIES = CATEGORIES_UK;

export function getCategories(locale: Locale = "uk") {
  return locale === "en" ? CATEGORIES_EN : CATEGORIES_UK;
}

/** Prefix a blog path with the locale (/blog/x or /en/blog/x). */
export function blogPath(locale: Locale, p: string) {
  return locale === "en" ? `/en${p}` : p;
}

export function coverUrl(slug: string, locale: Locale = "uk") {
  return locale === "en" ? `/api/blog-cover/en/${slug}` : `/api/blog-cover/${slug}`;
}

export type Faq = { q: string; a: string };
export type Heading = { id: string; text: string };

export type Article = {
  id: string; // file name, shared by both language versions
  slug: string; // public URL slug in this locale
  locale: Locale;
  title: string; // H1
  metaTitle: string;
  description: string;
  category: string;
  keywords: string[];
  date: string;
  updated: string;
  coverTitle?: string; // shorter text for the cover image
  faq: Faq[];
  related: string[];
  service?: { name: string; path: string }; // narrower service for the CTA (frontmatter `service: /services/x`)
  sources: { name: string; url: string }[]; // optional list shown under the article
  tools: string[]; // optional frontmatter override of ARTICLE_TOOLS
  html: string;
  headings: Heading[];
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "content/blog");

function slugify(text: string) {
  const map: Record<string, string> = {
    а: "a", б: "b", в: "v", г: "h", ґ: "g", д: "d", е: "e", є: "ie", ж: "zh", з: "z", и: "y", і: "i", ї: "i", й: "i",
    к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch",
    ш: "sh", щ: "shch", ь: "", ю: "iu", я: "ia", "'": "", "’": "",
  };
  return text
    .toLowerCase()
    .split("")
    .map((c) => (c in map ? map[c] : c))
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function render(md: string) {
  const headings: Heading[] = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const plain = text
          .replace(/<[^>]+>/g, "")
          .replace(/&#39;/g, "'")
          .replace(/&quot;/g, '"')
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&");
        if (depth === 2) {
          const id = slugify(plain);
          headings.push({ id, text: plain });
          return `<h2 id="${id}">${text}</h2>\n`;
        }
        return `<h${depth}>${text}</h${depth}>\n`;
      },
      table(token) {
        // wrap tables so they scroll on phones
        const labels = token.header.map((c) => this.parser.parseInline(c.tokens).replace(/<[^>]+>/g, "").replace(/"/g, "&quot;"));
        const header = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join("");
        // data-label lets phones show each row as a card ("Label: value")
        const rows = token.rows
          .map(
            (r) =>
              `<tr>${r
                .map((c, i) => `<td data-label="${labels[i] || ""}">${this.parser.parseInline(c.tokens)}</td>`)
                .join("")}</tr>`
          )
          .join("");
        return `<div class="table_wrp"><table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
    },
  });
  const html = marked.parse(md, { async: false }) as string;
  return { html, headings };
}

/** Frontmatter dates arrive as Date objects; sorting, meta tags and JSON-LD need YYYY-MM-DD. */
const isoDate = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));

/** Name and localized path of a catalogue service, e.g. "/services/seo-promotion". */
function narrowService(href: string | undefined, locale: Locale) {
  if (!href) return undefined;
  const item = SERVICES_CATALOG.flatMap((g) => g.items).find((x) => x.href === href);
  return item && { name: item.name[locale], path: blogPath(locale, href) };
}

const cache: Partial<Record<Locale, Article[]>> = {};

export function getArticles(locale: Locale = "uk"): Article[] {
  const hit = cache[locale];
  if (hit) return hit;
  const dir = locale === "en" ? path.join(DIR, "en") : DIR;
  if (!fs.existsSync(dir)) return (cache[locale] = []);
  const list = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      const { html, headings } = render(content);
      const words = content.split(/\s+/).length;
      return {
        id: file.replace(/\.md$/, ""),
        slug: (locale === "en" && data.slug) || file.replace(/\.md$/, ""),
        locale,
        title: data.title,
        metaTitle: data.metaTitle || data.title,
        description: data.description,
        category: data.category,
        keywords: data.keywords || [],
        date: isoDate(data.date),
        updated: isoDate(data.updated || data.date),
        coverTitle: data.coverTitle,
        faq: data.faq || [],
        related: data.related || [],
        service: narrowService(data.service, locale),
        sources: data.sources || [],
        tools: data.tools || [],
        html,
        headings,
        readingMinutes: Math.max(3, Math.round(words / (locale === "en" ? 220 : 180))),
      } as Article;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
  cache[locale] = list;
  return list;
}

/** Find an article by its public URL slug in that locale. */
export function getArticle(slug: string, locale: Locale = "uk") {
  return getArticles(locale).find((a) => a.slug === slug);
}

/** Find an article by its id (file name), e.g. from `related:` lists. */
export function getArticleById(id: string, locale: Locale = "uk") {
  return getArticles(locale).find((a) => a.id === id);
}

/** URL path of an article in a locale, by id (null if there is no such version). */
export function articlePath(id: string, locale: Locale) {
  const a = getArticleById(id, locale);
  return a ? blogPath(locale, `/blog/${a.slug}`) : null;
}

/** Which locales an article exists in, by id. */
export function articleLocales(id: string) {
  return { uk: !!getArticleById(id, "uk"), en: !!getArticleById(id, "en") };
}

export function getCategory(slug: string, locale: Locale = "uk") {
  return getCategories(locale).find((c) => c.slug === slug);
}

export function formatDate(iso: string, locale: Locale = "uk") {
  return new Date(iso).toLocaleDateString(locale === "en" ? "en-GB" : "uk-UA", { day: "numeric", month: "long", year: "numeric" });
}

/** UI strings for blog pages. */
export const BLOG_T = {
  uk: {
    home: "Головна",
    homeLower: "головна",
    blog: "Блог",
    blogLower: "блог",
    blogName: "Блог Webrarium",
    indexTitle: "Блог Webrarium — AI-автоматизація, чат-боти, Shopify, реклама",
    indexDesc:
      "Практичні статті про AI-агентів і чат-боти, автоматизацію бізнес-процесів, Shopify, сайти та рекламу — з нашого досвіду впроваджень.",
    categories: "Категорії",
    minRead: "хв читання",
    published: "Опубліковано",
    sources: "Джерела",
    updated: "Оновлено",
    toc: "Зміст",
    faq: "Часті питання",
    related: "Читайте також",
    ctaTitle: "Маєте схожу задачу?",
    cta: "Розберемо її на безкоштовній 30-хвилинній консультації і чесно скажемо, з чого почати.",
    service: "Послуга:",
    soon: "Статті готуються.",
    sideText: "Безкоштовна 30-хвилинна консультація: розберемо ваш процес і чесно скажемо, що варто автоматизувати першим.",
    sideDiscuss: "Обговорити проєкт",
    sideWhatsapp: "Написати в WhatsApp",
    slogan: "Автоматизуйте нудне. Розвивайте решту!",
    categorySuffix: "блог Webrarium",
    ogLocale: "uk_UA",
    ogImage: "/og/og-webrarium-uk.jpg",
  },
  en: {
    home: "Home",
    homeLower: "home",
    blog: "Blog",
    blogLower: "blog",
    blogName: "Webrarium Blog",
    indexTitle: "Webrarium Blog — AI automation, chatbots, Shopify, ads",
    indexDesc:
      "Practical articles on AI agents and chatbots, business process automation, Shopify, websites and advertising, based on our own projects.",
    categories: "Categories",
    minRead: "min read",
    published: "Published",
    sources: "Sources",
    updated: "Updated",
    toc: "Contents",
    faq: "FAQ",
    related: "Related articles",
    ctaTitle: "Have a similar task?",
    cta: "We'll go through it in a free 30-minute consultation and tell you honestly where to start.",
    service: "Service:",
    soon: "Articles coming soon.",
    sideText: "A free 30-minute consultation: we'll go through your process and tell you honestly what's worth automating first.",
    sideDiscuss: "Discuss your project",
    sideWhatsapp: "Message on WhatsApp",
    slogan: "Automate the boring. Grow the rest!",
    categorySuffix: "Webrarium Blog",
    ogLocale: "en_US",
    ogImage: "/og/og-webrarium-en.jpg",
  },
} as const;

export function asLocale(l: string): Locale | null {
  return l === "uk" || l === "en" ? l : null;
}
