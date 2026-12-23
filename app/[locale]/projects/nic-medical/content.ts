/** Texts of the Nic Medical case in both languages. **text** is rendered bold. */
export type CaseText = typeof UK;

export const UK = {
  title: "Онлайн-запис і CRM для медичного центру Нік Медікал",
  subtitle:
    "Власна система онлайн-запису на сайті клініки: розклад лікарів, кабінет реєстратури, застосунок для лікарів, база з 2 160 пацієнтів і сповіщення в Telegram.",
  ogTitle: "Кейс: Онлайн-запис і CRM для медичного центру Нік Медікал",
  metaDescription: "Кейс: власна система онлайн-запису для клініки Нік Медікал. Розклад лікарів, кабінет реєстратури, застосунок для лікарів, 2 160 пацієнтів і Telegram.",
  ogAlt: "Онлайн-запис і CRM для медичного центру Нік Медікал: календар записів",
  keywords: "онлайн-запис до лікаря, CRM для клініки, кабінет реєстратури, застосунок для лікарів, нагадування пацієнтам, Telegram, Viber, WordPress",
  crumbs: { home: "Головна", projects: "Проєкти", projectsLower: "проєкти", current: "нік медікал", section: "Кейси" },
  discuss: "Обговорити проєкт",
  heroVideo: "Скринкаст CRM клініки: календар записів, картка запису, база пацієнтів і аналітика",
  demoH: "Відео-демо: онлайн-запис і CRM для клініки за 4 хвилини",
  demo: [
    "Повний шлях у системі з озвучкою: **запис пацієнта з телефона**, сповіщення адміністратору в Telegram, **календар реєстратури**, запис із дзвінка, база пацієнтів, аналітика джерел, вкладки адмінки, **ролі й доступи персоналу**, застосунок лікаря і нагадування пацієнтам.",
    "Усі лікарі, пацієнти й телефони у відео вигадані.",
  ],
  demoName: "Демо системи онлайн-запису і CRM для медичного центру Нік Медікал",
  demoDesc: "Відеоогляд з озвучкою: онлайн-запис пацієнта, календар реєстратури, база пацієнтів, аналітика, ролі персоналу, застосунок лікаря і нагадування в Telegram та Viber. Дані вигадані.",
  cardDesc: "Власний онлайн-запис на сайті клініки, кабінет реєстратури, застосунок для лікарів і нагадування пацієнтам у Telegram та Viber.",
  contextH: "Онлайн-запис у клініці: що було до нас",
  context: [
    "Нік Медікал — медичний центр у Вишгороді: гінекологія, УЗД, репродуктологія, аналізи, ведення вагітності. **Онлайн-запис на прийом** працював через сторонній віджет запису в окремому вікні. Клієнтська база лежала в іншому сервісі, ціни підтягувалися з Google-таблиці, а послуги й лікарі жили на сайті окремо. Чотири джерела даних не були пов'язані між собою, і кожне доводилося оновлювати вручну.",
    "Клініка хотіла мати **онлайн-запис на власному сайті** з власною базою: без абонплати за сторонні сервіси, у фірмовому стилі і з повною картиною того, звідки приходять пацієнти.",
  ],
  challengesH: "Виклики",
  challenges: [
    ["Один розклад для всіх", "Коли реєстратура веде розклад в одному місці, а сайт записує в інше, рано чи пізно двоє пацієнтів потрапляють на той самий час. Тому все, що стосується запису, мало жити в одній системі."],
    ["Повільна сторінка цін", "Сайт при кожному відкритті окремо звертався до Google-таблиці за кожну категорію послуг, і пацієнт чекав кілька секунд до першого рядка."],
    ["Перехід без зупинки роботи", "Клініка щодня приймає пацієнтів. Нову систему треба було зібрати й перевірити на живому сайті так, щоб пацієнти й реєстратура цього не помітили."],
  ],
  toolsH: "Інструменти",
  tools: "Власний модуль запису для WordPress із базою на хостингу клініки та єдиним API для сайту, адмінки й застосунку.",
  bookingH: "Онлайн-запис до лікаря на сайті клініки",
  booking: [
    "Пацієнт починає з **лікаря, послуги чи зручного часу**, у будь-якому порядку. Можна обрати кілька послуг, і система одразу рахує загальну тривалість і вартість. У календарі активні лише дні з вільним часом. **Вільні слоти** розраховуються з графіка лікаря з урахуванням перерв, відпусток і вже зроблених записів. Захист від **подвійного запису** ми перевірили навантаженням: з десяти одночасних спроб записатися на той самий час проходить рівно одна.",
    "Запис відкривається з кнопки на кожній сторінці: на комп'ютері це бічна панель, на телефоні вікно на весь екран. На сторінці лікаря форма вже знає, до кого записуватись. Після запису пацієнт одним натиском додає візит у **Google Календар, Apple Календар чи Outlook**, прокладає маршрут у Google Maps, телефонує в клініку або підключає нагадування в Telegram чи Viber. Сторінку запису можна **встановити на телефон як застосунок (PWA)**.",
  ],
  crmH: "CRM для клініки: кабінет реєстратури",
  crm: [
    "В адмінці сайту з'явився **календар записів** з окремою колонкою для кожного лікаря. Є вигляд за день, тиждень і місяць і фільтр за кабінетами. Реєстратор створює запис із дзвінка, змінює час і тривалість, переносить або скасовує візит, позначає, що пацієнт прийшов і оплатив. Пошук працює за телефоном, прізвищем чи email, а новий запис одразу підказує пацієнтів з бази.",
    "**Графік лікарів** налаштовується без розробника: тижневі години, шаблони графіка, відпустки й лікарняні, а клік на ім'я лікаря в календарі змінює графік лише на цей день. Послуги перетягуються в потрібному порядку, вмикаються й вимикаються, ціна й тривалість змінюються прямо в списку.",
  ],
  crmCaption: "Календар реєстратури, картка запису, база пацієнтів і аналітика. Відео записане на демо-даних: лікарі, пацієнти й номери телефонів вигадані.",
  appH: "Застосунок для лікарів на телефоні",
  app: [
    "Кабінет лікар **встановлює на телефон з браузера**, без App Store і Google Play. Він бачить свої записи за день, тиждень чи місяць, змінює статуси й позначає оплату. Зателефонувати пацієнтові можна одним дотиком прямо з картки запису, а коли пацієнт телефонує сам, лікар за кілька секунд додає його на вільний час, обравши послуги з пошуком і категоріями на шкалі дня.",
    "Дані ті самі, що в адмінці, й оновлюються одразу. Лікар бачить лише свої записи, реєстратура бачить усіх.",
  ],
  remindH: "Нагадування пацієнтам у Telegram, Viber і на пошту",
  remind: [
    "Про кожен новий запис адміністратор отримує повідомлення в **Telegram** з кнопками «Підтвердити» і «Скасувати», а персонал клініки ще й лист на пошту. Пацієнт одразу отримує **email-підтвердження** з файлом для календаря.",
    "Месенджери не дозволяють бізнесу першим писати на номер телефону, тому на екрані «Ви записані» є дві кнопки з одноразовим кодом: пацієнт один раз відкриває **бота клініки в Telegram чи Viber**, і відтоді кожен його візит отримує **нагадування за добу і за 3 години**. Якщо клініка скасовує прийом, пацієнт дізнається про це там само.",
    "З картки пацієнта реєстратура пише йому одразу або **планує повідомлення** на потрібний час. Тексти нагадувань клініка редагує сама в налаштуваннях, з підстановкою лікаря, дати, часу й кабінету.",
  ],
  baseH: "База пацієнтів і перенесення з інших систем",
  base: [
    "До системи перенесено близько **2 160 пацієнтів**. У картці є контакти, історія візитів із сумами, канал, через який пацієнт прийшов уперше, і кнопки, щоб написати в Telegram чи зателефонувати. Базу можна вивантажити в Excel і завантажити назад.",
    "Лікарі й послуги з цінами та тривалістю підтягнулися з попереднього сервісу запису під час встановлення, а візити з попередньої системи переносяться **повторюваним імпортом**: другий запуск оновлює час і статус, а не створює дублікати. Так клініка перейшла на нову систему без паузи в роботі.",
  ],
  pricesH: "Прайс-лист клініки з Excel",
  prices: [
    "Ціни тепер завантажуються з **Excel-файлу клініки**. Сторінка «Ціни» на сайті показує їх одразу, без звернень до Google-таблиці, тому відкривається швидко, а послуги в онлайн-записі отримують ті самі ціни. Оновити прайс означає завантажити новий файл.",
  ],
  analyticsH: "Аналітика онлайн-запису: звідки приходять пацієнти",
  analytics: [
    "**Воронка запису** показує, скільки людей відкрили форму, обрали час, перейшли до контактів і записалися. Для кожного запису видно **джерело** (Google, реклама, Instagram, Facebook, прямі заходи) і сторінку, з якої він почався. Окремо рахуються записи реєстратури й сума візитів, що відбулися.",
  ],
  analyticsAlt: "Аналітика онлайн-запису: воронка і джерела пацієнтів",
  securityH: "Ролі, доступи й безпека медичних даних",
  security: [
    "У системі є ролі **Керівник, Адміністратор, Лікар і Медсестра**. Права кожної ролі вмикаються галочками, доступ співробітника можна закрити миттєво, а **журнал дій** показує, хто й що змінював.",
    "Усі дані зберігаються **на хостингу клініки**, сторонні сервіси до них доступу не мають. Щоночі робиться **резервна копія** бази: останні 14 копій лежать на сервері, і копія приходить на пошту. Форма запису захищена від ботів і масових заявок, вимагає згоди на обробку персональних даних і перевіряє український номер телефону.",
  ],
  resultsH: "Результати",
  results: [
    ["1 база", "Онлайн-запис, розклад, пацієнти й ціни зберігаються в одній системі клініки, без абонплати за сторонні сервіси запису."],
    ["2 160", "пацієнтів перенесено до нової бази з історією та контактами."],
    ["5 лікарів", "працюють у спільному розкладі: реєстратура в календарі на комп'ютері, лікарі в кабінеті на телефоні."],
    ["1 API", "для сайту, адмінки й застосунку лікаря. Та сама система стане основою для майбутнього мобільного застосунку клініки."],
  ],
};

export const EN: CaseText = {
  title: "Online Booking and CRM for the Nic Medical Clinic",
  subtitle:
    "A custom online booking system on the clinic's own website: doctors' schedules, a reception dashboard, a doctors' app, a database of 2,160 patients and Telegram notifications.",
  ogTitle: "Case study: Online Booking and CRM for the Nic Medical Clinic",
  metaDescription: "Case study: a custom online booking system for the Nic Medical clinic: doctors' schedules, a reception dashboard, a doctors' app and Telegram alerts.",
  ogAlt: "Online booking and CRM for the Nic Medical clinic: appointment calendar",
  keywords: "online doctor booking, clinic CRM, reception dashboard, doctors' app, patient reminders, Telegram, Viber, WordPress",
  crumbs: { home: "Home", projects: "Projects", projectsLower: "projects", current: "nic medical", section: "Case studies" },
  discuss: "Discuss a project",
  heroVideo: "Screencast of the clinic CRM: appointment calendar, booking card, patient database and analytics",
  demoH: "Video demo: clinic online booking and CRM in 4 minutes",
  demo: [
    "The whole system with a voiceover (in Ukrainian, with subtitles): **a patient booking from a phone**, a Telegram alert to the admin, **the reception calendar**, a booking from a phone call, the patient database, source analytics, the admin tabs, **staff roles and access**, the doctors' app and patient reminders.",
    "All doctors, patients and phone numbers in the video are fictional.",
  ],
  demoName: "Demo of the online booking and CRM system for the Nic Medical clinic",
  demoDesc: "Narrated video walkthrough: patient online booking, reception calendar, patient database, analytics, staff roles, doctors' app and reminders in Telegram and Viber. Fictional data.",
  cardDesc: "A clinic's own online booking on its website, a reception dashboard, a doctors' app and patient reminders in Telegram and Viber.",
  contextH: "Clinic online booking: where things stood",
  context: [
    "Nic Medical is a medical centre in Vyshhorod, Ukraine: gynaecology, ultrasound, reproductive medicine, lab tests and pregnancy care. **Online appointment booking** ran through a third-party booking widget in a separate window. The patient base lived in another service, prices were pulled from a Google Sheet, and services and doctors lived on the site separately. Four data sources were not connected, and each had to be updated by hand.",
    "The clinic wanted **online booking on its own website** with its own database: no subscription fees for third-party services, in the clinic's own style, and with a full picture of where patients come from.",
  ],
  challengesH: "Challenges",
  challenges: [
    ["One schedule for everyone", "When reception keeps the schedule in one place and the website books into another, sooner or later two patients land on the same slot. So everything to do with booking had to live in one system."],
    ["A slow price page", "On every visit the site queried a Google Sheet separately for each service category, and patients waited several seconds for the first row."],
    ["Switching without downtime", "The clinic sees patients every day. The new system had to be built and tested on the live site without patients or reception noticing."],
  ],
  toolsH: "Tools",
  tools: "A custom booking module for WordPress with the database on the clinic's hosting and one API for the website, admin and app.",
  bookingH: "Online doctor booking on the clinic's website",
  booking: [
    "Patients start with **a doctor, a service or a convenient time**, in any order. They can pick several services, and the system instantly adds up the total duration and price. Only days with free time are active in the calendar. **Free slots** are calculated from the doctor's schedule, taking breaks, holidays and existing bookings into account. We load-tested the **double-booking protection**: out of ten simultaneous attempts to book the same slot, exactly one goes through.",
    "Booking opens from a button on every page: a side panel on desktop, a full-screen window on mobile. On a doctor's page the form already knows who to book with. After booking, patients add the visit to **Google Calendar, Apple Calendar or Outlook** in one tap, get directions in Google Maps, call the clinic or turn on reminders in Telegram or Viber. The booking page can be **installed on a phone as an app (PWA)**.",
  ],
  crmH: "Clinic CRM: the reception dashboard",
  crm: [
    "The site's admin now has an **appointment calendar** with a column for each doctor, day, week and month views and a filter by room. Reception creates a booking from a phone call, changes the time and length, reschedules or cancels a visit, and marks that the patient arrived and paid. Search works by phone, surname or email, and a new booking suggests patients from the database.",
    "**Doctors' schedules** are managed without a developer: weekly hours, schedule templates, holidays and sick leave, and clicking a doctor's name in the calendar changes the hours for that day only. Services can be dragged into order, switched on and off, and their price and length edited right in the list.",
  ],
  crmCaption: "Reception calendar, booking card, patient database and analytics. Recorded on demo data: doctors, patients and phone numbers are fictional.",
  appH: "A mobile app for doctors",
  app: [
    "Doctors **install the dashboard on their phone from the browser**, with no App Store or Google Play. They see their appointments by day, week or month, change statuses and mark payments. They can call a patient with one tap from the booking card, and when a patient calls, a doctor adds them to a free slot in seconds, picking services by search and category on a day timeline.",
    "The data is the same as in the admin and updates instantly. Doctors see only their own appointments; reception sees everyone's.",
  ],
  remindH: "Patient reminders in Telegram, Viber and by email",
  remind: [
    "For every new booking the administrator gets a **Telegram** message with Confirm and Cancel buttons, and clinic staff also get an email. The patient immediately receives an **email confirmation** with a calendar file.",
    "Messengers don't let a business message a phone number first, so the booking confirmation screen shows two buttons with a one-time code: the patient opens the **clinic's Telegram or Viber bot** once, and from then on every visit gets a **reminder a day and 3 hours before**. If the clinic cancels a visit, the patient hears about it there too.",
    "From a patient's card, reception can message them right away or **schedule a message** for later. The clinic edits the reminder texts itself in the settings, with the doctor, date, time and room filled in automatically.",
  ],
  baseH: "Patient database and migration from other systems",
  base: [
    "About **2,160 patients** were moved into the system. Each card has contacts, visit history with amounts, the channel the patient first came from, and buttons to message them on Telegram or call. The database can be exported to Excel and imported back.",
    "Doctors and services with prices and durations were pulled from the previous booking service during installation, and visits from the previous system are moved with a **re-runnable import**: a second run updates time and status instead of creating duplicates. That's how the clinic switched systems without a pause.",
  ],
  pricesH: "The clinic's price list from Excel",
  prices: [
    "Prices are now loaded from the **clinic's Excel file**. The site's price page shows them straight away without querying a Google Sheet, so it opens fast, and services in online booking get the same prices. Updating the price list means uploading a new file.",
  ],
  analyticsH: "Booking analytics: where patients come from",
  analytics: [
    "The **booking funnel** shows how many people opened the form, picked a time, moved on to contact details and booked. Every booking shows its **source** (Google, ads, Instagram, Facebook, direct) and the page where it started. Reception bookings and the total of completed visits are counted separately.",
  ],
  analyticsAlt: "Online booking analytics: funnel and patient sources",
  securityH: "Roles, access and medical data security",
  security: [
    "The system has **Director, Administrator, Doctor and Nurse** roles. Each role's permissions are switched on with ticks, a staff member's access can be closed instantly, and an **action log** shows who changed what.",
    "All data is stored **on the clinic's own hosting**, and no third-party service has access to it. A **backup** of the database is made every night: the last 14 copies stay on the server and a copy is emailed. The booking form is protected against bots and mass submissions, requires consent to personal data processing and validates Ukrainian phone numbers.",
  ],
  resultsH: "Results",
  results: [
    ["1 database", "Online booking, schedules, patients and prices live in one clinic system, with no subscription fees for third-party booking services."],
    ["2,160", "patients moved to the new database with their history and contacts."],
    ["5 doctors", "share one schedule: reception in the calendar on a computer, doctors in the dashboard on their phones."],
    ["1 API", "for the website, admin and doctors' app. The same system will be the foundation of the clinic's future mobile app."],
  ],
};
