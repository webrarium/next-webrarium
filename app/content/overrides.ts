/**
 * Content kept in code instead of Storyblok.
 * Anything listed here replaces the Storyblok value for that page, component and field,
 * so text can be changed with a normal commit (no CMS needed).
 *
 *   OVERRIDES[storySlug][componentName][field] = { uk, en }
 *   or an array of { uk, en } — applied to the 1st, 2nd, 3rd… block of that component on the page
 */
import { REPLACED_SERVICE_SLUG, aiServiceCard } from "./ai-automation";

/** Services that are no longer offered: hidden from grids, URLs redirect (next.config.mjs). */
export const HIDDEN_SERVICES = ["event-websites"];

type Localized = { uk: any; en: any }; // string or Storyblok rich-text doc
type Overrides = Record<string, Record<string, Record<string, Localized | Localized[]>>>;
// "_root" = fields of the story's root content (title, subtitle, meta…); applied wherever
// that story appears, including project cards on other pages.

const t = (text: string) => ({ type: "text", text });
const doc = (...paras: string[]) => ({ type: "doc", content: paras.map((p) => ({ type: "paragraph", content: [t(p)] })) });

export const OVERRIDES: Overrides = {
  "projects/website-development-for-a-nonprofit-organization": {
    _root: {
      title: {
        uk: "Сайт для правозахисного проєкту «Вишиті болем»",
        en: "Website for the Vyshyti Bolem human rights project",
      },
      subtitle: {
        uk: "Проєкт документує сексуальне насильство, скоєне російськими військовими під час повномасштабного вторгнення, через історії, втілені у вишитих рушниках. Ми спроєктували й розробили сайт, який подає ці свідчення коректно щодо постраждалих, зрозуміло для міжнародної аудиторії й зручно для журналістів і правозахисників.",
        en: "The project documents sexual violence committed by Russian forces during the full-scale invasion through stories embodied in embroidered towels. We designed and built a website that presents these testimonies with respect for survivors, clearly for an international audience and conveniently for journalists and human rights advocates.",
      },
      description: {
        uk: "Сайт для правозахисного проєкту, що документує воєнні злочини сексуального насильства через вишиті рушники: концепція, UX/UI-дизайн, інтерактивна розробка й запуск.",
        en: "Website for a human rights project documenting wartime sexual violence through embroidered towels: concept, UX/UI design, interactive development and launch.",
      },
      meta_title: {
        uk: "Сайт для правозахисної організації — кейс «Вишиті болем» | Webrarium",
        en: "Website for a Human Rights Organization — Vyshyti Bolem Case | Webrarium",
      },
      meta_description: {
        uk: "Кейс Webrarium: сайт для проєкту, що документує сексуальне насильство під час війни. Делікатна подача, інтерактивні історії, швидкодія на всіх пристроях.",
        en: "Webrarium case study: a website for a project documenting wartime sexual violence. Careful presentation, interactive stories and fast performance on every device.",
      },
    },
    project_headline: {
      headline: { uk: "Контекст і завдання", en: "Context and brief" },
      text: {
        uk: doc(
          "Організація збирає та публікує свідчення про сексуальне насильство, скоєне під час російського вторгнення. Кожна історія втілена у вишитому рушнику — традиційному українському символі пам'яті.",
          "Сайт мав стати основним публічним каналом проєкту: донести тему до української та міжнародної аудиторії, зберегти делікатність подачі й дати журналістам і правозахисникам зручний доступ до матеріалів."
        ),
        en: doc(
          "The organization collects and publishes testimonies of sexual violence committed during the Russian invasion. Each story is embodied in an embroidered towel, a traditional Ukrainian symbol of memory.",
          "The website had to become the project's main public channel: bring the topic to Ukrainian and international audiences, keep the presentation sensitive and give journalists and human rights advocates easy access to the materials."
        ),
      },
    },
    project_challenge_and_instruments: {
      challenge_title: { uk: "Виклики", en: "Challenges" },
      challenge_txt: {
        uk: doc(
          "Чутлива тема: подача мала бути коректною щодо постраждалих — без шокового контенту, з акцентом на гідність і факти.",
          "Стислі терміни: сайт потрібно було запустити швидко без компромісів щодо якості.",
          "Інтерактивність і швидкодія: анімовані рушники та інтерактивні історії мали швидко завантажуватися й коректно працювати на всіх пристроях."
        ),
        en: doc(
          "A sensitive topic: the presentation had to respect survivors — no shock content, with a focus on dignity and facts.",
          "Tight deadlines: the site had to launch quickly without compromising quality.",
          "Interactivity and performance: animated towels and interactive stories had to load fast and work correctly on every device."
        ),
      },
    },
    project_results: {
      title: { uk: "Результати", en: "Results" },
    },
    project_results_card: {
      title: [
        { uk: "Міжнародне охоплення", en: "International reach" },
        { uk: "Залученість", en: "Engagement" },
        { uk: "Глибина перегляду", en: "Depth of reading" },
      ],
      text: [
        {
          uk: "органічний трафік із різних країн: матеріали поширювали журналісти, правозахисники та міжнародні організації",
          en: "organic traffic from many countries: the materials were shared by journalists, human rights advocates and international organizations",
        },
        {
          uk: "відвідувачі проводять на сторінках значний час — інтерактивні історії спонукають читати до кінця",
          en: "visitors spend significant time on the pages — the interactive stories encourage reading to the end",
        },
        {
          uk: "низький показник відмов і висока глибина прокрутки: аудиторія вивчає матеріали, а не залишає сайт після першого екрана",
          en: "a low bounce rate and deep scrolling: visitors study the materials rather than leaving after the first screen",
        },
      ],
    },
    project_implementation: {
      title: { uk: "Що ми зробили", en: "What we did" },
    },
    project_implementation_card: {
      title: [
        { uk: "Концепція та UX/UI-дизайн", en: "Concept and UX/UI design" },
        { uk: "Розробка", en: "Development" },
        { uk: "Запуск", en: "Launch" },
      ],
      text: [
        {
          uk: doc("Візуальна мова на основі традиційної вишивки й рушників у поєднанні зі стриманою сучасною типографікою; структура, що веде від контексту до окремих історій."),
          en: doc("A visual language based on traditional embroidery and towels combined with restrained modern typography; a structure that leads from context to individual stories."),
        },
        {
          uk: doc("Інтерактивні рушники, що розкривають історії під час прокрутки, інтеграція відео й аудіо, адаптивна верстка та оптимізація швидкодії."),
          en: doc("Interactive towels that reveal stories on scroll, video and audio integration, responsive layout and performance optimization."),
        },
        {
          uk: doc("Тестування на різних пристроях і браузерах, базове SEO, підготовка матеріалів для поширення в соцмережах і через медіапартнерів."),
          en: doc("Testing across devices and browsers, technical SEO basics, and materials for distribution on social media and through media partners."),
        },
      ],
    },
  },
  home: {
    hero: {
      subtitle: {
        uk: "Автоматизуйте нудне. Розвивайте решту!",
        en: "Automate the boring. Grow the rest!",
      },
    },
    // process: the four steps spell out the slogan
    work_tl_card: {
      title: [
        { uk: "Знаходимо нудне", en: "Spot the boring" },
        { uk: "Проєктуємо процес", en: "Map the flow" },
        { uk: "Автоматизуємо", en: "Automate" },
        { uk: "Розвивайте решту!", en: "Grow the rest!" },
      ],
      description: [
        {
          uk: "Розбираємо, де команда втрачає години: ручні ТТН, копіювання заявок, звіти, однакові відповіді клієнтам",
          en: "We find where your team loses hours: manual shipping labels, copy-pasting requests, reports, the same answers to customers",
        },
        {
          uk: "Проєктуємо, як дані рухаються між сервісами, що робить AI, а що — людина",
          en: "We map how data moves between your tools, and what AI does versus what a person does",
        },
        {
          uk: "Збираємо інтеграції, ботів, AI-асистентів і, якщо потрібно, сайт чи магазин",
          en: "We build the integrations, bots, AI assistants and, if needed, the website or store",
        },
        {
          uk: "Підтримуємо й допрацьовуємо систему, а ви займаєтесь тим, що справді рухає бізнес",
          en: "We keep the system running and improving while you focus on what actually grows the business",
        },
      ],
    },
    stack: {
      title: {
        uk: "Будуємо автоматизації, AI-асистентів і сайти, які знімають рутину з вашої команди",
        en: "We build automations, AI assistants and websites that take routine off your team",
      },
      subtitle: {
        uk: "Технології — не мета. Мета — зекономлені години й зростання.",
        en: "Technology isn't the goal. Hours saved and growth are.",
      },
    },
  },
};

const lang = (locale: string) => (locale === "en" ? "en" : "uk");
const storySlug = (story: any) =>
  (story?.full_slug || story?.slug || "").replace(/^en\//, "").replace(/\/$/, "");

/** Services grids: the AI Automation service goes first and replaces the old chatbot service. */
function patchServicesGrid(node: any, locale: string) {
  if (!Array.isArray(node.services_list) || typeof node.services_list[0] !== "object") return node;
  const rest = node.services_list.filter(
    (s: any) =>
      s?.slug !== REPLACED_SERVICE_SLUG && s?.slug !== "ai-automation" && !HIDDEN_SERVICES.includes(s?.slug)
  );
  return { ...node, services_list: [aiServiceCard(locale), ...rest] };
}

function applyFields(target: any, fields: Record<string, Localized | Localized[]> | undefined, n: number, l: "uk" | "en") {
  if (!fields) return;
  for (const [f, v] of Object.entries(fields)) {
    const val = Array.isArray(v) ? v[n] : v;
    if (val) target[f] = val[l];
  }
}

export function applyOverrides<T extends { slug?: string; full_slug?: string; content?: any }>(
  story: T,
  locale: string
): T {
  if (!story?.content) return story;
  const page = OVERRIDES[storySlug(story)] || {};
  const l = lang(locale);
  const seen: Record<string, number> = {};
  const walk = (node: any, isRoot = false): any => {
    if (Array.isArray(node)) return node.map((x) => walk(x));
    if (!node || typeof node !== "object") return node;
    // a resolved story nested in the content (e.g. a project card): apply its own _root overrides
    if (node.full_slug && node.content && typeof node.content === "object") {
      const nested = OVERRIDES[storySlug(node)];
      if (nested?._root) {
        const content = { ...node.content };
        applyFields(content, nested._root, 0, l);
        return { ...node, content };
      }
      return node;
    }
    let out: any = {};
    for (const k of Object.keys(node)) out[k] = walk(node[k]);
    if (isRoot) applyFields(out, page._root, 0, l);
    if (node.component) {
      const n = (seen[node.component] = (seen[node.component] ?? -1) + 1);
      if (!isRoot) applyFields(out, page[node.component], n, l);
      if (node.component === "services_grid") out = patchServicesGrid(out, locale);
    }
    return out;
  };
  return { ...story, content: walk(story.content, true) };
}
