/**
 * Long-tail pages for cities, industries and audits. They live in the sitemap and are linked
 * from the footer and related pages, but are deliberately left out of the services catalogue.
 * Queries: DataForSEO, UA, Dec 2026 ("розробка сайтів київ" 170, "веб студія київ" 40,
 * "аудит сайту" 140, "сайт для юриста/психолога/школи/кафе/адвоката" ~10 each).
 */
import { c, p, q, s, type Card, type Sub } from "./types";

const PLATFORMS = s("Платформи", "Platforms", "Webflow для маркетингових сайтів, WordPress для контентних, Next.js для швидких і нестандартних, Framer для простих сайтів.",
  "Webflow for marketing sites, WordPress for content-heavy ones, Next.js for fast custom builds, Framer for simple sites.",
  ["webflow", "wordpress", "nextjs", "framer"]);
const DESIGN = s("Дизайн", "Design", "Прототипи й макети у Figma, графіка в Illustrator і Photoshop.",
  "Wireframes and layouts in Figma, graphics in Illustrator and Photoshop.", ["figma", "illustrator", "photoshop"]);
const ANALYTICS = s("Аналітика й SEO", "Analytics and SEO", "GA4 і Google Tag Manager для подій і заявок, Search Console, Hotjar для поведінки.",
  "GA4 and Google Tag Manager for events and leads, Search Console, Hotjar for behaviour.", ["ga4", "gtm", "gsc", "hotjar"]);
const BOOKING = s("Запис і заявки", "Bookings and requests", "Google Calendar, Telegram і CRM: заявки й записи приходять туди, де ви вже працюєте.",
  "Google Calendar, Telegram and CRM: requests and bookings arrive where you already work.", ["calendar", "telegram", "hubspot", "make"]);

const COST = q("Скільки коштує сайт?", "Сайт-візитка чи лендінг від $300, повноцінний сайт із кількома розділами від $1 000. Підсумок залежить від кількості сторінок, дизайну, запису онлайн та інтеграцій. Точну суму даємо після брифу.",
  "How much does the site cost?", "A business card site or landing page from $300, a full site with several sections from $1,000. The total depends on pages, design, online booking and integrations. We give an exact figure after the brief.");
const EDIT = q("Чи зможу я сам редагувати сайт?", "Так. Обираємо платформу з адмінкою, передаємо всі доступи й показуємо, як змінювати тексти, ціни, фото й розклад.",
  "Can I edit the site myself?", "Yes. We pick a platform with an admin, hand over all access and show you how to change copy, prices, photos and schedules.");
const MAPS = q("Чи допоможете з Google Картами?", "Так. Додаємо розмітку LocalBusiness, адресу й графік, підказуємо, як заповнити профіль компанії в Google, щоб вас знаходили поруч.",
  "Will you help with Google Maps?", "Yes. We add LocalBusiness markup, address and hours, and advise on your Google Business Profile so people nearby can find you.");

const RESULTS: Card[] = [
  c("Мобільна версія", "більшість клієнтів заходить з телефону", "Mobile version", "most visitors come from phones"),
  c("Заявки в Telegram", "без пропущених звернень", "Requests in Telegram", "no missed enquiries"),
  c("Локальне SEO", "Google Карти й запити «поруч»", "Local SEO", "Google Maps and \"near me\" queries"),
  c("Швидкість", "оптимізовані Core Web Vitals", "Speed", "optimised Core Web Vitals"),
  c("Сам редагуєте", "тексти, ціни й фото", "You edit it", "copy, prices and photos"),
  c("Ваші доступи", "домен і хостинг на вас", "Your access", "domain and hosting in your name"),
];

type Vertical = {
  slug: string;
  who: { uk: string; en: string };
  h1: [string, string];
  title: [string, string];
  desc: [string, string];
  subtitle: [string, string];
  card: [string, string];
  headline: [string, string];
  intro: [string, string][];
  uses: Card[];
  faq: ReturnType<typeof q>[];
  projects?: string[];
  articles?: string[];
};

const vertical = (v: Vertical): Sub => ({
  slug: v.slug,
  parent: "company-websites",
  h1: p(...v.h1),
  metaTitle: p(...v.title),
  metaDescription: p(...v.desc),
  subtitle: p(...v.subtitle),
  card: p(...v.card),
  intro: { headline: p(...v.headline), text: v.intro.map((t) => p(...t)) },
  usesTitle: p(`Що потрібно сайту ${v.who.uk}`, `What a site for ${v.who.en} needs`),
  uses: v.uses,
  results: RESULTS,
  stack: [PLATFORMS, DESIGN, ANALYTICS, BOOKING],
  faq: [COST, ...v.faq, EDIT, MAPS],
  pins: ["webflow", "wordpress", "figma", "googlecalendar", "googleanalytics"],
  articles: v.articles || ["skilky-koshtuie-sait-dlia-biznesu", "kalkuliator-vartosti-saitu", "chomu-vidmovytysia-vid-tilda"],
  projects: v.projects,
  calc: "site",
});

export const NICHE_SUBS: Sub[] = [
  {
    slug: "website-development-kyiv",
    parent: "company-websites",
    h1: p("Розробка сайтів у Києві", "Website Development in Kyiv"),
    metaTitle: p("Розробка сайтів у Києві під ключ — веб-студія Webrarium", "Website Development in Kyiv — Webrarium Web Studio"),
    metaDescription: p(
      "Розробка сайтів для компаній з Києва: корпоративні сайти, лендінги й інтернет-магазини під ключ, SEO, аналітика й автоматизація заявок. Працюємо онлайн, ціни від $300.",
      "Websites for Kyiv companies: corporate sites, landing pages and online stores end to end, with SEO, analytics and lead automation. We work online, prices from $300."
    ),
    subtitle: p(
      "Webrarium робить сайти для київського бізнесу онлайн: бриф, дизайн і погодження проходять у дзвінках і спільних документах, а ви отримуєте сайт, який приводить заявки й сам передає їх у CRM чи Telegram.",
      "Webrarium builds sites for Kyiv businesses online: brief, design and approvals happen over calls and shared documents, and you get a site that brings in leads and sends them to your CRM or Telegram."
    ),
    card: p("Сайти, лендінги й магазини для компаній з Києва.", "Websites, landing pages and stores for Kyiv companies."),
    intro: {
      headline: p("Веб-студія для київського бізнесу", "A web studio for Kyiv businesses"),
      text: [
        p("Наша студія базується у Львові, а більшість проєктів ведемо онлайн з клієнтами з усієї України, зокрема з Києва й області. Наприклад, для медичного центру Нік Медікал у Вишгороді ми зробили систему онлайн-запису з кабінетом реєстратури.",
          "Our studio is based in Lviv, and most projects run online with clients across Ukraine, including Kyiv and the region. For the Nic Medical clinic in Vyshhorod, for example, we built an online booking system with a reception dashboard."),
        p("Структуру сайту будуємо під запити ваших клієнтів, зокрема локальні («у Києві», назви районів), налаштовуємо аналітику й розмітку для Google Карт, а після запуску можемо взяти на себе рекламу й автоматизацію заявок.",
          "We build the structure around what your customers search for, including local queries (\"in Kyiv\", district names), set up analytics and Google Maps markup, and after launch can handle ads and lead automation."),
      ],
    },
    usesTitle: p("Що розробляємо", "What we build"),
    uses: [
      c("Корпоративний сайт", "Сайт компанії з послугами, кейсами й формами заявок, що йдуть у CRM і Telegram.",
        "Company website", "A company site with services, cases and lead forms that go to your CRM and Telegram."),
      c("Лендінг під рекламу", "Сторінка під одну пропозицію з відстеженням конверсій для Google Ads і Meta.",
        "Landing page for ads", "A single-offer page with conversion tracking for Google Ads and Meta."),
      c("Інтернет-магазин", "Shopify чи WooCommerce з онлайн-оплатою, Новою поштою й автоматичним створенням ТТН.",
        "Online store", "Shopify or WooCommerce with online payments, shipping and automatic shipment creation."),
      c("Сайт для локального бізнесу", "Клініки, салони, ресторани, школи: запис онлайн, карта, відгуки й розмітка для Google Карт.",
        "Local business site", "Clinics, salons, restaurants, schools: online booking, map, reviews and Google Maps markup."),
      c("Редизайн і міграція", "Переносимо сайт з Tilda, конструктора чи старої CMS без втрати позицій у Google.",
        "Redesign and migration", "We move your site from Tilda, a builder or an old CMS without losing Google rankings."),
      c("Автоматизація заявок", "Чат-боти, CRM і сповіщення, щоб жодне звернення не загубилося.",
        "Lead automation", "Chatbots, CRM and alerts so no enquiry gets lost."),
    ],
    results: [
      c("Локальне SEO", "запити «у Києві» й Google Карти", "Local SEO", "\"in Kyiv\" queries and Google Maps"),
      c("Заявки в CRM", "форми, Telegram, календар", "Leads in the CRM", "forms, Telegram, calendar"),
      c("Швидкість", "оптимізовані Core Web Vitals", "Speed", "optimised Core Web Vitals"),
      c("Аналітика", "GA4 і події заявок", "Analytics", "GA4 and lead events"),
      c("Ваші доступи", "домен, хостинг, CMS у вас", "Your access", "domain, hosting, CMS are yours"),
      c("Підтримка", "після запуску не зникаємо", "Support", "we don't vanish after launch"),
    ],
    stack: [PLATFORMS, DESIGN, ANALYTICS, BOOKING],
    faq: [
      COST,
      q("Ви не з Києва. Як ми будемо працювати?", "Онлайн: бриф і презентації дизайну у дзвінках, макети у Figma зі спільним доступом, документи й оплата через ФОП. Так ми ведемо більшість проєктів, і зустрічатися особисто для цього не потрібно.",
        "You're not in Kyiv. How will we work?", "Online: the brief and design reviews over calls, Figma layouts with shared access, contracts and payment via our sole proprietorship. That's how we run most projects, with no need to meet in person."),
      q("Скільки триває розробка?", "Лендінг зазвичай займає від двох тижнів, корпоративний сайт чи магазин довше. Точні терміни фіксуємо в кошторисі після брифу.",
        "How long does it take?", "A landing page usually takes from two weeks; a company site or store longer. We fix the timeline in the estimate after the brief."),
      EDIT,
      MAPS,
    ],
    pins: ["webflow", "wordpress", "nextdotjs", "shopify", "googleanalytics"],
    articles: ["skilky-koshtuie-sait-dlia-biznesu", "kalkuliator-vartosti-saitu", "chomu-vidmovytysia-vid-tilda"],
    projects: ["projects/website-development-for-the-100-life-clinic-network", "projects/development-of-an-online-store-for-a-jewelry-brand"],
    calc: "site",
  },
  {
    slug: "website-audit",
    parent: "company-websites",
    h1: p("Аудит сайту", "Website Audit"),
    metaTitle: p("Аудит сайту: SEO, швидкість, UX і заявки | Webrarium", "Website Audit: SEO, Speed, UX and Leads | Webrarium"),
    metaDescription: p(
      "Комплексний аудит сайту: технічне SEO й індексація, швидкість і Core Web Vitals, UX і шлях до заявки, аналітика. Звіт із пріоритетами й конкретними правками.",
      "A complete website audit: technical SEO and indexing, speed and Core Web Vitals, UX and the path to a request, analytics. A report with priorities and specific fixes."
    ),
    subtitle: p(
      "Знаходимо, чому сайт не приносить заявок: що заважає Google його індексувати, що гальмує завантаження, де відвідувачі губляться й чи правильно рахується аналітика. Ви отримуєте список правок, відсортований за впливом.",
      "We find why your site brings no leads: what stops Google indexing it, what slows it down, where visitors get lost and whether analytics counts correctly. You get a list of fixes sorted by impact."
    ),
    card: p("SEO, швидкість, UX і аналітика: звіт із правками за пріоритетом.", "SEO, speed, UX and analytics: a report with fixes by priority."),
    intro: {
      headline: p("Аудит, після якого зрозуміло, що робити", "An audit that tells you what to do next"),
      text: [
        p("Автоматичні сервіси видають сотні «помилок», більшість із яких ні на що не впливає. Ми перевіряємо сайт вручну й за даними Search Console та аналітики, відкидаємо шум і залишаємо те, що реально заважає трафіку й заявкам.",
          "Automated tools produce hundreds of \"errors\", most of which change nothing. We check the site by hand and against Search Console and analytics data, discard the noise and keep what actually holds back traffic and leads."),
        p("Кожну знахідку описуємо як задачу: що не так, де саме, як виправити й як перевірити результат. Правки можемо зробити самі або передати вашому розробнику.",
          "Each finding becomes a task: what's wrong, where, how to fix it and how to check the result. We can make the fixes ourselves or hand them to your developer."),
      ],
    },
    usesTitle: p("Що перевіряємо", "What we check"),
    uses: [
      c("Індексація", "Що бачить Google: robots, canonical, sitemap, дублікати й сторінки поза індексом.",
        "Indexing", "What Google sees: robots, canonical, sitemap, duplicates and pages left out of the index."),
      c("Швидкість", "Core Web Vitals на мобільних, важкі зображення, скрипти й шрифти.",
        "Speed", "Core Web Vitals on mobile, heavy images, scripts and fonts."),
      c("SEO сторінок", "Title, description, заголовки, внутрішні посилання й відповідність запитам.",
        "On-page SEO", "Titles, descriptions, headings, internal links and match to search queries."),
      c("UX і конверсія", "Шлях від входу до заявки, форми, кнопки, мобільна версія й довіра.",
        "UX and conversion", "The path from landing to request, forms, buttons, mobile version and trust."),
      c("Аналітика", "Чи працюють GA4, події заявок і передача даних у рекламу.",
        "Analytics", "Whether GA4, lead events and ad conversion data work."),
      c("Структуровані дані", "Розмітка schema.org для організації, послуг, FAQ і товарів.",
        "Structured data", "Schema.org markup for the organisation, services, FAQ and products."),
    ],
    results: [
      c("Звіт за пріоритетом", "спершу те, що впливає найбільше", "Prioritised report", "the biggest wins first"),
      c("Конкретні правки", "що, де й як виправити", "Specific fixes", "what, where and how"),
      c("Без шуму", "лише значущі проблеми", "No noise", "only issues that matter"),
      c("Дані, а не здогадки", "Search Console й аналітика", "Data, not guesses", "Search Console and analytics"),
      c("Будь-яка платформа", "WordPress, Webflow, Shopify, Next.js", "Any platform", "WordPress, Webflow, Shopify, Next.js"),
      c("Можемо виправити", "або передати розробнику", "We can fix it", "or hand it to your developer"),
    ],
    stack: [ANALYTICS, PLATFORMS,
      s("Інструменти", "Tools", "Search Console, PageSpeed Insights, Lighthouse, Ahrefs і ручна перевірка ключових сторінок.",
        "Search Console, PageSpeed Insights, Lighthouse, Ahrefs and a manual review of key pages.", ["gsc", "ahrefs", "ga4", "hotjar"])],
    faq: [
      q("Скільки коштує аудит сайту?", "Залежить від розміру сайту й глибини перевірки. Точну суму називаємо після того, як подивимося сайт і доступи до Search Console та аналітики.",
        "How much does a website audit cost?", "It depends on the site's size and the depth of the review. We name an exact figure after looking at the site and access to Search Console and analytics."),
      q("Що потрібно від нас?", "Посилання на сайт, доступ до Search Console й Google Analytics, а для глибшої перевірки ще й до адмінки. Без доступів зробимо зовнішній аудит, але він буде менш точним.",
        "What do you need from us?", "The site link, Search Console and Google Analytics access, and admin access for a deeper review. Without access we can do an external audit, but it will be less precise."),
      q("Чим цей аудит відрізняється від UX-аудиту?", "UX-аудит глибоко розбирає поведінку відвідувачів і шлях до заявки. Комплексний аудит охоплює ще й технічне SEO, швидкість та аналітику, а UX перевіряє на рівні ключових сторінок.",
        "How is this different from a UX audit?", "A UX audit digs deep into visitor behaviour and the path to a request. A full audit also covers technical SEO, speed and analytics, with UX checked on key pages."),
      q("Чи виправите знайдене?", "Так, можемо взяти правки на себе або передати звіт вашому розробнику: кожна задача описана так, щоб її можна було виконати без нас.",
        "Will you fix what you find?", "Yes, we can make the fixes or hand the report to your developer: each task is written so it can be done without us."),
    ],
    pins: ["googlesearchconsole", "googleanalytics", "googletagmanager", "hotjar", "wordpress"],
    articles: ["ux-audyt-saitu", "vidstezhennia-zaiavok-ga4", "mihratsiia-na-shopify-bez-vtraty-seo"],
  },
  vertical({
    slug: "website-for-clinic",
    who: { uk: "клініки", en: "a clinic" },
    h1: ["Сайт для клініки й медичного центру", "Website for a Clinic or Medical Centre"],
    title: ["Сайт для клініки й медичного центру з онлайн-записом | Webrarium", "Clinic and Medical Centre Website with Online Booking | Webrarium"],
    desc: ["Розробка сайту для клініки, медичного центру чи стоматології: лікарі й послуги, ціни, онлайн-запис у розклад, відгуки й Google Карти. Кейси медичних сайтів.",
      "Websites for clinics, medical centres and dental practices: doctors and services, prices, online booking into the schedule, reviews and Google Maps. Medical cases."],
    subtitle: ["Сайт, на якому пацієнт знаходить потрібного лікаря, бачить ціну й записується сам, а запис одразу потрапляє в розклад реєстратури.",
      "A site where patients find the right doctor, see the price and book themselves, with the booking going straight into the reception schedule."],
    card: ["Лікарі, послуги, ціни й онлайн-запис для клініки.", "Doctors, services, prices and online booking for a clinic."],
    headline: ["Сайт, через який записуються", "A site patients book through"],
    intro: [
      ["Пацієнт обирає клініку за лікарем, ціною й зручністю запису. Якщо на сайті немає розкладу, цін і кнопки запису, він дзвонить конкурентам або йде туди, де записатися можна о 23:00 з телефону.",
        "Patients choose a clinic by doctor, price and ease of booking. Without a schedule, prices and a booking button, they call competitors or go where they can book from a phone at 11 pm."],
      ["Ми робили сайти й системи запису для медичних центрів: мережі клінік 100% ЖИТТЯ та медичного центру Нік Медікал, де пацієнти записуються онлайн, а реєстратура бачить усе в одному кабінеті.",
        "We've built sites and booking systems for medical centres: the 100% LIFE clinic network and the Nic Medical centre, where patients book online and reception sees everything in one dashboard."],
    ],
    uses: [
      c("Лікарі", "Картки лікарів з досвідом, спеціалізацією, фото й записом до конкретного фахівця.",
        "Doctors", "Doctor profiles with experience, specialisation, photo and booking with that specialist."),
      c("Послуги й ціни", "Прайс за напрямками, щоб пацієнт знав вартість до дзвінка.",
        "Services and prices", "A price list by speciality so patients know the cost before calling."),
      c("Онлайн-запис", "Вибір лікаря й часу з передачею в розклад, календар чи CRM і нагадуванням.",
        "Online booking", "Choice of doctor and time, sent to the schedule, calendar or CRM, with reminders."),
      c("Філії й карта", "Адреси, графік і розмітка для Google Карт для кожної філії.",
        "Branches and map", "Addresses, hours and Google Maps markup for each branch."),
      c("Довіра", "Ліцензії, обладнання, відгуки пацієнтів і відповіді на часті питання.",
        "Trust", "Licences, equipment, patient reviews and answers to common questions."),
      c("Статті", "Розділ корисних матеріалів від лікарів, що приводить пошуковий трафік.",
        "Articles", "Helpful articles from doctors that bring search traffic."),
    ],
    faq: [
      q("Чи можна інтегрувати запис із нашою медичною системою?", "Залежить від системи: якщо в неї є API чи віджет, підключаємо запис до неї. Якщо ні, робимо власний модуль запису з кабінетом для реєстратури, як для Нік Медікал.",
        "Can booking connect to our medical system?", "It depends on the system: if it has an API or widget, we connect booking to it. If not, we build our own booking module with a reception dashboard, as we did for Nic Medical."),
    ],
    projects: ["projects/website-development-for-the-100-life-clinic-network"],
  }),
  vertical({
    slug: "website-for-lawyer",
    who: { uk: "юриста", en: "a lawyer" },
    h1: ["Сайт для юриста й адвоката", "Website for a Lawyer or Law Firm"],
    title: ["Сайт для юриста, адвоката чи юридичної фірми | Webrarium", "Website for a Lawyer or Law Firm | Webrarium"],
    desc: ["Розробка сайту для юриста, адвоката чи юридичної компанії: практики, команда, кейси, статті й запис на консультацію. Від $300.",
      "Websites for lawyers, attorneys and law firms: practice areas, team, cases, articles and consultation booking. From $300."],
    subtitle: ["Сайт, який пояснює, з якими справами ви працюєте, показує досвід і дає клієнту записатися на консультацію без зайвих дзвінків.",
      "A site that explains which cases you handle, shows your experience and lets clients book a consultation without extra calls."],
    card: ["Практики, команда, статті й запис на консультацію.", "Practice areas, team, articles and consultation booking."],
    headline: ["Довіра до того, як клієнт подзвонить", "Trust before the client calls"],
    intro: [
      ["Юридичну допомогу шукають у стресі й порівнюють кількох фахівців. Виграє той, чий сайт одразу показує потрібну практику, досвід у схожих справах і зрозумілий спосіб звернутися.",
        "People look for legal help under stress and compare several lawyers. The winner is the one whose site immediately shows the right practice area, experience with similar cases and a clear way to get in touch."],
      ["Робимо окремі сторінки під кожну практику й типові запити клієнтів, розділ статей, що відповідають на поширені питання, і форму запису на консультацію з передачею в Telegram чи календар.",
        "We build a page for each practice area and typical client queries, an articles section answering common questions, and a consultation form that goes to Telegram or your calendar."],
    ],
    uses: [
      c("Практики", "Окрема сторінка для кожного напряму: сімейне, господарське, кримінальне право тощо.",
        "Practice areas", "A page for each area: family, commercial, criminal law and so on."),
      c("Команда", "Профілі юристів і адвокатів із досвідом, освітою й свідоцтвами.",
        "Team", "Profiles of lawyers and attorneys with experience, education and licences."),
      c("Кейси", "Знеособлені приклади справ і результатів, без порушення таємниці.",
        "Cases", "Anonymised examples of cases and results, without breaching confidentiality."),
      c("Статті й FAQ", "Відповіді на часті питання, які приводять клієнтів із пошуку.",
        "Articles and FAQ", "Answers to common questions that bring clients from search."),
      c("Запис на консультацію", "Форма чи календар із вибором часу й формату зустрічі.",
        "Consultation booking", "A form or calendar with time and meeting format."),
      c("Конфіденційність", "Захищені форми й політика обробки персональних даних.",
        "Confidentiality", "Secure forms and a personal data policy."),
    ],
    faq: [
      q("Чи можна писати на сайті про виграні справи?", "Так, але знеособлено й без даних, що порушують адвокатську таємницю. Допоможемо сформулювати кейси так, щоб вони працювали на довіру й залишалися коректними.",
        "Can the site mention won cases?", "Yes, anonymised and without details that breach privilege. We help phrase cases so they build trust and stay appropriate."),
    ],
  }),
  vertical({
    slug: "website-for-psychologist",
    who: { uk: "психолога", en: "a psychologist" },
    h1: ["Сайт для психолога й психотерапевта", "Website for a Psychologist or Therapist"],
    title: ["Сайт для психолога з онлайн-записом | Webrarium", "Website for a Psychologist with Online Booking | Webrarium"],
    desc: ["Розробка сайту для психолога, психотерапевта чи центру психологічної допомоги: підходи, освіта, формати й ціни, онлайн-запис на сесію. Від $300.",
      "Websites for psychologists, therapists and counselling centres: approaches, education, formats and prices, online session booking. From $300."],
    subtitle: ["Спокійний, зрозумілий сайт, який розповідає про ваш підхід і освіту, відповідає на перші питання клієнта й дає записатися на сесію онлайн.",
      "A calm, clear site that explains your approach and training, answers a client's first questions and lets them book a session online."],
    card: ["Підхід, освіта, формати й онлайн-запис на сесію.", "Approach, training, formats and online session booking."],
    headline: ["Перший крок, який легко зробити", "A first step that's easy to take"],
    intro: [
      ["Людині, яка вперше шукає психолога, важливо зрозуміти, з чим ви працюєте, у якому підході й скільки коштує сесія, а записатися без дзвінка. Чим менше бар'єрів, тим імовірніше вона звернеться.",
        "Someone looking for a psychologist for the first time needs to understand what you work with, your approach and the session price, and to book without a call. The fewer barriers, the more likely they reach out."],
      ["Робимо сайт-візитку чи сайт центру з описом запитів, з якими ви працюєте, освітою й супервізією, цінами й онлайн-записом у календар.",
        "We build a business card site or a centre site with the issues you work with, your training and supervision, prices and online booking into your calendar."],
    ],
    uses: [
      c("Запити", "З чим ви працюєте: тривога, стосунки, вигорання, втрата тощо.",
        "Issues", "What you work with: anxiety, relationships, burnout, loss and so on."),
      c("Підхід і освіта", "Метод, освіта, сертифікати, супервізія й членство в асоціаціях.",
        "Approach and training", "Method, education, certificates, supervision and memberships."),
      c("Формати й ціни", "Онлайн чи очно, тривалість, вартість сесії й пакетів.",
        "Formats and prices", "Online or in person, length, session and package prices."),
      c("Онлайн-запис", "Вибір вільного часу з передачею в Google Calendar і нагадуванням.",
        "Online booking", "Free slot selection sent to Google Calendar with a reminder."),
      c("Статті", "Матеріали, що відповідають на питання клієнтів і приводять трафік.",
        "Articles", "Content answering clients' questions and bringing traffic."),
      c("Конфіденційність", "Захищені форми й зрозуміла політика щодо персональних даних.",
        "Confidentiality", "Secure forms and a clear personal data policy."),
    ],
    faq: [
      q("Чи можна приймати оплату сесії на сайті?", "Так, підключаємо онлайн-оплату через Monobank чи LiqPay разом із записом, щоб клієнт бронював і оплачував сесію в один крок.",
        "Can clients pay for a session on the site?", "Yes, we connect online payment alongside booking so clients book and pay in one step."),
    ],
  }),
  vertical({
    slug: "website-for-school",
    who: { uk: "школи чи курсів", en: "a school or course" },
    h1: ["Сайт для школи, курсів і освітнього проєкту", "Website for a School, Course or Education Project"],
    title: ["Сайт для школи й онлайн-курсів з реєстрацією | Webrarium", "Website for Schools and Online Courses | Webrarium"],
    desc: ["Розробка сайту для школи, курсів, тренінгового центру чи освітньої програми: програми, викладачі, ціни, реєстрація й оплата онлайн, реклама й аналітика.",
      "Websites for schools, courses, training centres and education programmes: programmes, teachers, prices, online registration and payment, ads and analytics."],
    subtitle: ["Сайт, який продає програму: пояснює, чого навчать і хто викладає, збирає реєстрації та приймає оплату, а аналітика показує, яка реклама приводить студентів.",
      "A site that sells the programme: it explains what students learn and who teaches, collects registrations and payments, and analytics shows which ads bring students."],
    card: ["Програми, викладачі, реєстрація й оплата онлайн.", "Programmes, teachers, registration and online payment."],
    headline: ["Сторінки, з яких реєструються", "Pages people register from"],
    intro: [
      ["Студент обирає курс за програмою, викладачами, форматом і ціною. Кожен потік чи програма потребує окремої сторінки, з якої зручно зареєструватися й на яку можна вести рекламу.",
        "Students choose a course by syllabus, teachers, format and price. Each cohort or programme needs its own page that's easy to register from and to send ads to."],
      ["Для бізнес-школи УКУ ми зробили сторінку програми й налаштували рекламну кампанію, яка привела 146 реєстрацій. Такий самий підхід застосовуємо до шкіл, курсів і тренінгів.",
        "For the UCU Business School we built a programme page and ran an ad campaign that brought 146 registrations. We apply the same approach to schools, courses and trainings."],
    ],
    uses: [
      c("Сторінки програм", "Окрема сторінка для кожного курсу з програмою, датами й ціною.",
        "Programme pages", "A page per course with syllabus, dates and price."),
      c("Викладачі", "Профілі викладачів і менторів із досвідом.",
        "Teachers", "Teacher and mentor profiles with experience."),
      c("Реєстрація й оплата", "Форма реєстрації, онлайн-оплата й лист-підтвердження.",
        "Registration and payment", "A registration form, online payment and a confirmation email."),
      c("Розклад", "Календар потоків, вебінарів і подій.",
        "Schedule", "A calendar of cohorts, webinars and events."),
      c("Відгуки випускників", "Історії студентів і результати навчання.",
        "Alumni reviews", "Student stories and learning outcomes."),
      c("Реклама й аналітика", "Відстеження реєстрацій для Google Ads і Meta.",
        "Ads and analytics", "Registration tracking for Google Ads and Meta."),
    ],
    faq: [
      q("Чи можна підключити платформу для навчання?", "Так, сайт можна пов'язати з LMS чи закритими матеріалами: після оплати студент отримує доступ автоматично.",
        "Can it connect to a learning platform?", "Yes, the site can link to an LMS or private materials so students get access automatically after paying."),
    ],
    projects: ["projects/146-registrations-from-the-advertising-campaign-for-the-ucu-business-school"],
    articles: ["google-ads-dlia-osvitnikh-prohram", "vidstezhennia-zaiavok-ga4", "skilky-koshtuie-sait-dlia-biznesu"],
  }),
  vertical({
    slug: "website-for-restaurant",
    who: { uk: "ресторану чи кафе", en: "a restaurant or café" },
    h1: ["Сайт для ресторану й кафе", "Website for a Restaurant or Café"],
    title: ["Сайт для ресторану чи кафе з меню й бронюванням | Webrarium", "Restaurant and Café Website with Menu and Booking | Webrarium"],
    desc: ["Розробка сайту для ресторану, кафе чи кав'ярні: меню з цінами, бронювання столика, доставка, події, Google Карти й відгуки. Від $300.",
      "Websites for restaurants, cafés and coffee shops: menu with prices, table booking, delivery, events, Google Maps and reviews. From $300."],
    subtitle: ["Сайт, де гість за хвилину бачить меню й ціни, атмосферу та адресу, бронює столик чи замовляє доставку, а ви легко оновлюєте меню самі.",
      "A site where guests see the menu, prices, atmosphere and address in a minute, book a table or order delivery, and you update the menu yourself."],
    card: ["Меню, бронювання, доставка й Google Карти.", "Menu, booking, delivery and Google Maps."],
    headline: ["Меню, яке хочеться замовити", "A menu people want to order from"],
    intro: [
      ["Гості шукають заклад із телефону: дивляться фото, меню, ціни й чи є вільні столики. PDF-меню, яке не відкривається на мобільному, і відсутність бронювання відправляють їх до сусідів.",
        "Guests search from their phones: photos, menu, prices and free tables. A PDF menu that won't open on mobile and no booking send them next door."],
      ["Робимо швидкий мобільний сайт із меню, яке ви змінюєте в адмінці, бронюванням столика, замовленням доставки чи самовивозу й розміткою для Google Карт.",
        "We build a fast mobile site with a menu you edit in the admin, table booking, delivery or pickup orders and Google Maps markup."],
    ],
    uses: [
      c("Меню з цінами", "Категорії, фото страв, алергени й ціни, які ви змінюєте самі.",
        "Menu with prices", "Categories, dish photos, allergens and prices you change yourself."),
      c("Бронювання столика", "Форма чи календар із підтвердженням у Telegram.",
        "Table booking", "A form or calendar with confirmation in Telegram."),
      c("Доставка й самовивіз", "Замовлення з онлайн-оплатою або передачею в касу чи Telegram.",
        "Delivery and pickup", "Orders with online payment or sent to the POS or Telegram."),
      c("Події", "Афіша вечорів, дегустацій і банкетні пропозиції.",
        "Events", "Listings for evenings, tastings and banquet offers."),
      c("Атмосфера", "Фото інтер'єру, команди й кухні.",
        "Atmosphere", "Photos of the interior, team and kitchen."),
      c("Google Карти й відгуки", "Адреса, графік і розмітка для пошуку «поруч».",
        "Google Maps and reviews", "Address, hours and markup for \"near me\" searches."),
    ],
    faq: [
      q("Чи можна приймати замовлення доставки через сайт?", "Так. Робимо кошик з онлайн-оплатою або простішу форму замовлення, що приходить у Telegram, і за потреби інтегруємо з касовою системою.",
        "Can the site take delivery orders?", "Yes. We build a cart with online payment or a simpler order form that goes to Telegram, and integrate with your POS if needed."),
    ],
  }),
];
