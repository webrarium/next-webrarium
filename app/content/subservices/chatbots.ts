import { c, lc, p, q, s, type Sub } from "./types";

/**
 * "Chatbot development": the page Google already shows for "розробка чат ботів / чат бота", "розробник чат ботів"
 * (1,400+ impressions in 90 days, positions 22–30, Dec 2026). The URL is the original one and must not change.
 */
export const CHATBOT_SUBS: Sub[] = [
  {
    slug: "chatbots-developing",
    parent: "ai-automation",
    h1: p("Розробка чат-ботів для бізнесу", "Chatbot Development for Business"),
    metaTitle: p("Розробка чат-ботів: ціна від $350, терміни, приклади | Webrarium", "Chatbot Development: Prices from $350 and Timelines | Webrarium"),
    metaDescription: p(
      "Розробка чат-ботів під ключ для Telegram, Instagram, Viber, WhatsApp і сайту: ціни за типами, терміни від 1 тижня, інтеграція з CRM, оплата, AI. Код і доступи ваші.",
      "Turnkey chatbot development for Telegram, Instagram, Viber, WhatsApp and websites: prices by type, timelines from 1 week, CRM, payments and AI. You own the code."
    ),
    subtitle: p(
      "Робимо ботів, які відповідають клієнтам, приймають заявки й оплати, записують на послуги та передають усе в CRM. Простий бот запускається за 1–2 тижні.",
      "We build bots that answer customers, take requests and payments, book services and pass everything to your CRM. A simple bot launches in 1–2 weeks."
    ),
    card: p("Боти для Telegram, Instagram, Viber, WhatsApp і сайту: заявки, оплата, запис, AI.", "Bots for Telegram, Instagram, Viber, WhatsApp and websites: requests, payments, bookings, AI."),
    intro: {
      headline: p("Скільки коштує розробка чат-бота", "How much chatbot development costs"),
      text: [
        p("Розробка чат-бота коштує від $350 за Telegram-бота зі сценаріями й від $600 за бота з AI для Instagram чи сайту. Простий бот готовий за 1–2 тижні, бот з CRM, оплатою й складною логікою за 3–6 тижнів. Точну суму називаємо після короткої розмови про ваші сценарії.",
          "Chatbot development costs from $350 for a scripted Telegram bot and from $600 for an AI bot on Instagram or your website. A simple bot is ready in 1–2 weeks, one with a CRM, payments and complex logic in 3–6 weeks. We give an exact figure after a short talk about your flows."),
      ],
    },
    usesTitle: p("Які чат-боти ми розробляємо", "Chatbots we develop"),
    uses: [
      c("Бот для заявок і продажів", "Ставить кілька питань, підбирає товар чи послугу, бере контакт і створює угоду в CRM з усією розмовою.",
        "Lead and sales bot", "Asks a few questions, suggests a product or service, takes a contact and creates a CRM deal with the whole conversation."),
      c("Бот підтримки", "Відповідає на типові питання, перевіряє статус замовлення й кличе людину, коли питання складне.",
        "Support bot", "Answers common questions, checks order status and calls a person when the question is hard."),
      c("Бот для запису", "Показує вільні години, записує, нагадує напередодні й дозволяє перенести візит без дзвінка.",
        "Booking bot", "Shows free slots, books, sends a reminder the day before and lets people reschedule without a call."),
      c("Бот-магазин", "Каталог, кошик, оплата карткою й сповіщення про відправку просто в месенджері.",
        "Store bot", "A catalogue, cart, card payment and shipping alerts right in the messenger."),
      c("AI-бот із базою знань", "Розуміє вільні питання й відповідає з ваших документів, цін і правил, а не з інтернету.",
        "AI bot with a knowledge base", "Understands free-form questions and answers from your documents, prices and rules, not from the internet."),
      c("Внутрішній бот для команди", "Сповіщення, погодження, звіти й відповіді на робочі питання в одному чаті.",
        "Internal team bot", "Alerts, approvals, reports and answers to work questions in one chat."),
    ],
    extrasTitle: p("Розробка чат-бота під конкретний канал", "Chatbots by channel"),
    extras: [
      lc("Telegram", "Найгнучкіший канал: меню, оплата, файли, міні-застосунки.", "Telegram", "The most flexible channel: menus, payments, files, mini apps.", "/services/telegram-bots"),
      lc("Instagram", "Відповіді в Direct, на коментарі та згадки в сторіз.", "Instagram", "Replies in Direct, to comments and story mentions.", "/services/instagram-chatbot"),
      lc("Сайт", "Онлайн-консультант, який знає ваші послуги й збирає заявки.", "Website", "An online assistant that knows your services and collects leads.", "/services/website-chatbot"),
      lc("AI-агент для продажів", "Сам кваліфікує ліда й записує його на дзвінок.", "AI sales agent", "Qualifies a lead by itself and books a call.", "/services/ai-sales-agents"),
      lc("Підтримка клієнтів", "Закриває типові звернення й готує чернетки операторам.", "Customer support", "Closes routine tickets and drafts replies for agents.", "/services/ai-customer-support"),
      c("Viber і WhatsApp", "Підключаємо через офіційні бізнес-акаунти з тією самою логікою, що й в інших каналах.", "Viber and WhatsApp", "Connected through official business accounts with the same logic as other channels."),
    ],
    forTitle: p("Для кого розробляємо чат-ботів", "Who we build chatbots for"),
    forWho: [
      c("Інтернет-магазини", "наявність, доставка, статус замовлення", "Online stores", "stock, delivery, order status"),
      c("Клініки й салони", "запис, нагадування, підготовка до візиту", "Clinics and salons", "booking, reminders, visit preparation"),
      c("Школи й курси", "програми, оплата, доступ до навчання", "Schools and courses", "programmes, payment, access"),
      c("Послуги й B2B", "кваліфікація заявок і запис на дзвінок", "Services and B2B", "lead qualification and call booking"),
    ],
    stepsTitle: p("Як відбувається розробка чат-бота", "How chatbot development works"),
    steps: [
      c("Розбираємо звернення", "Дивимося реальні переписки й обираємо сценарії, які забирають найбільше часу.",
        "Review of requests", "We read real chats and pick the flows that take the most time."),
      c("Описуємо сценарій", "Малюємо діалоги, тексти й моменти, коли бот має покликати людину. Ви бачите все до розробки.",
        "The script", "We map the dialogues, copy and the moments when the bot should call a person. You see it all before development."),
      c("Розробляємо й підключаємо", "Пишемо код, з'єднуємо з CRM, оплатою, календарем чи складом.",
        "Build and connect", "We write the code and connect the CRM, payments, calendar or stock."),
      c("Тестуємо й запускаємо", "Проганяємо справжні питання клієнтів, запускаємо й перші тижні читаємо діалоги, щоб дотягнути відповіді.",
        "Test and launch", "We run real customer questions, launch and read the chats for the first weeks to polish the answers."),
    ],
    results: [
      c("Робочий бот", "у вашому акаунті", "A working bot", "in your account"),
      c("Код і доступи", "належать вам", "Code and access", "belong to you"),
      c("Заявки в CRM", "з історією розмови", "Leads in the CRM", "with the chat history"),
      c("Передача людині", "без повторних питань", "Handover to a person", "with no repeated questions"),
      c("Аналітика", "скільки звернень закрив бот", "Analytics", "how many requests the bot closed"),
      c("Інструкція", "як змінювати тексти самостійно", "A guide", "on editing the copy yourself"),
    ],
    stack: [
      s("Канали", "Channels", "Telegram Bot API, Instagram і Messenger через офіційний API Meta, Viber, WhatsApp Business і власний віджет на сайті.",
        "Telegram Bot API, Instagram and Messenger through the official Meta API, Viber, WhatsApp Business and our own website widget.",
        ["telegram", "instagram", "messenger", "widget"]),
      s("AI-моделі", "AI models", "Claude, ChatGPT і Gemini через бізнес-API. Модель обираємо за якістю відповідей і ціною запиту.",
        "Claude, ChatGPT and Gemini through business APIs. We choose by answer quality and cost per request.", ["claude", "openai", "gemini"]),
      s("Код і дані", "Code and data", "Python і Node.js для логіки, PostgreSQL чи Supabase для даних і бази знань.",
        "Python and Node.js for the logic, PostgreSQL or Supabase for data and the knowledge base.", ["python", "node", "supabase", "postgres"]),
      s("Інтеграції", "Integrations", "HubSpot та інші CRM, Google Sheets, Make, Zapier і n8n.",
        "HubSpot and other CRMs, Google Sheets, Make, Zapier and n8n.", ["hubspot", "sheets", "make", "zapier", "n8n"]),
    ],
    faq: [
      q("Скільки часу займає розробка чат-бота?", "Простий бот з відповідями на питання й передачею оператору займає 1–2 тижні. Бот з CRM, оплатою та воронкою продажів займає 3–6 тижнів. Найчастіше терміни тримають тексти й доступи до сервісів.",
        "How long does chatbot development take?", "A simple bot with answers and handover takes 1–2 weeks. A bot with a CRM, payments and a sales funnel takes 3–6 weeks. Copy and access to services are what usually hold things up."),
      q("На якій платформі краще зробити бота?", "Там, де клієнти вам уже пишуть. Для сервісів і доставки це здебільшого Telegram, для одягу й краси Instagram, для B2B сайт. Одну логіку можна підключити до кількох каналів.",
        "Which platform is best for a bot?", "Where customers already write to you. For services and delivery that's mostly Telegram in Ukraine, for fashion and beauty Instagram, for B2B the website. One logic can serve several channels."),
      q("Чи може чат-бот приймати оплату?", "Так. Підключаємо LiqPay, WayForPay, Monobank або Stripe, і клієнт платить, не шукаючи реквізити. Підтвердження повертається в чат і в CRM.",
        "Can a chatbot take payments?", "Yes. We connect LiqPay, WayForPay, Monobank or Stripe, so the customer pays without looking for bank details. The confirmation goes back to the chat and the CRM."),
      q("Чи можна підключити бота до CRM?", "Так, якщо CRM має API. Працюємо з KeyCRM, HubSpot, Pipedrive та іншими: бот шукає контакт, створює угоду й додає переписку.",
        "Can the bot connect to our CRM?", "Yes, if the CRM has an API. We work with KeyCRM, HubSpot, Pipedrive and others: the bot finds the contact, creates a deal and adds the chat."),
      q("Конструктор чи розробка чат-бота з нуля?", "Для кнопок і розсилок вистачить конструктора на кшталт SendPulse чи ManyChat, і ми чесно про це скажемо. Власна розробка потрібна, коли бот має працювати з вашими даними, відповідати своїми словами або не залежати від чужого тарифу.",
        "A builder or a custom chatbot?", "For buttons and broadcasts a builder like SendPulse or ManyChat is enough, and we'll say so. Custom development pays off when the bot works with your data, answers in its own words or shouldn't depend on someone else's plan."),
      q("Скільки коштує бот щомісяця після запуску?", "Сервер, а для AI-бота ще й оплата мовної моделі за кількістю діалогів. До старту рахуємо цю суму на ваших обсягах, приблизну можна побачити в калькуляторі вартості чат-бота.",
        "What does a bot cost per month after launch?", "Hosting, plus language model usage for an AI bot, based on the number of chats. We estimate it on your volumes before the start, and the chatbot cost calculator gives a rough figure."),
    ],
    pins: ["telegram", "instagram", "claude", "chatgpt", "hubspot"],
    articles: ["skilky-koshtuie-chat-bot", "chat-bot-dlia-biznesu", "ai-agent-vs-chatbot"],
    projects: ["projects/ebay-product-monitoring-system-with-telegram-alerts-and-interactive-dashboard", "projects/development-of-an-online-store-for-a-jewelry-brand"],
    calc: "chatbot",
  },
];
