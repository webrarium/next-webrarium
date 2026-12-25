import type { Depth } from "./types";

export const CHATBOTS_DEPTH: Record<string, Depth> = {
  "chatbots-developing": {
    fit: ["Кому варто замовити чат-бота", "Who should order a chatbot"],
    yes: [["однакові питання приходять десятки разів на день", "the same questions arrive dozens of times a day"], ["клієнти пишуть увечері, а відповідь отримують уранці", "customers write in the evening and get a reply in the morning"], ["заявки доводиться переносити в CRM руками", "leads have to be copied into the CRM by hand"]],
    no: [["звернень кілька на тиждень: бот не окупиться", "you get a few requests a week and a bot won't pay off"], ["відповіді щоразу різні й ніде не записані", "answers differ every time and aren't written down"]],
    cost: ["Від чого залежить ціна розробки чат-бота", "What drives the cost of chatbot development"],
    rows: [["Логіка", "кнопки й готові відповіді", "вільний текст, AI і база знань", "Logic", "buttons and ready answers", "free text, AI and a knowledge base"], ["Канали", "один месенджер", "кілька каналів зі спільною історією", "Channels", "one messenger", "several channels with shared history"], ["Інтеграції", "заявка падає в чат чи таблицю", "CRM, оплата, склад, календар", "Integrations", "leads go to a chat or sheet", "CRM, payments, stock, calendar"]],
    prep: [["20–30 справжніх переписок з клієнтами", "20–30 real customer chats"], ["одну головну дію, заради якої потрібен бот", "the one main action the bot is for"], ["список сервісів, з якими він має працювати", "the services it should work with"]],
    tip: ["Замовляйте спершу один сценарій, який болить найбільше. Бот, що добре робить одну справу, запускається швидше й показує, чи варто додавати решту.", "Order the one flow that hurts most first. A bot that does one job well launches faster and shows whether the rest is worth adding."],
    faq: [["Що робити, якщо бот не знає відповіді?", "Він чесно про це каже, бере контакт і передає розмову людині разом з історією. Такі питання ми збираємо й додаємо до бази знань.", "What happens when the bot doesn't know the answer?", "It says so, takes a contact and passes the chat to a person with its history. We collect these questions and add them to the knowledge base."], ["Чи допомагаєте після запуску?", "Так. Перші тижні читаємо діалоги й виправляємо відповіді, далі можна взяти супровід або змінювати тексти самостійно.", "Do you help after launch?", "Yes. We read the chats and fix answers for the first weeks, then you can take ongoing support or edit the copy yourself."]],
  },
};
