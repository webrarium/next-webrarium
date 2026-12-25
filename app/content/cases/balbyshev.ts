/**
 * Extra sections for the artist store case (balbyshev.com).
 * Facts come from the live store (catalogue, product page, shipping policy, biography), checked on 25.12.2026:
 * 433 works, 11 collections, first publications in September 2023, 91 works published since 2024.
 * Artwork prices are the client's, so they are written "800 $" in Ukrainian and never converted.
 */
import type { CaseTextPart } from "@/app/components/StoryblokComponents/ProjectPage/CaseText";
import type { CaseStepsData } from "@/app/components/StoryblokComponents/ProjectPage/CaseSteps";

type L = "uk" | "en";
const t = (text: string) => ({ type: "text", text });
const doc = (...paras: string[]) => ({ type: "doc", content: paras.map((p) => ({ type: "paragraph", content: [t(p)] })) });
const B = "https://balbyshev.com/cdn/shop/files/";

export function balbyshevInject(l: L) {
  const en = l === "en";
  let n = 0;
  const card = (uk: string, ukD: string, enT: string, enD: string) => ({
    _uid: `bal-c-${++n}`,
    component: "service_details_card",
    title: en ? enT : uk,
    description: doc(en ? enD : ukD),
  });
  const text = (key: string, uk: { title: string; parts: CaseTextPart[] }, enV: { title: string; parts: CaseTextPart[] }) => ({
    _uid: `bal-t-${key}`,
    component: "case_text",
    ...(en ? enV : uk),
  });

  const built = {
    _uid: "bal-built",
    component: "service_details",
    title: en ? "Shopify store development: what's inside" : "Розробка магазину на Shopify: що всередині",
    service_details_cards: [
      card("Власна тема на Liquid", "Білий фон, тонкий шрифт і підпис художника замість логотипа. Інтерфейс поводиться як стіна в галереї: тримає картину й не просить уваги до себе.",
        "A custom Liquid theme", "A white background, a light typeface and the artist's signature instead of a logo. The interface behaves like a gallery wall: it holds the painting and doesn't ask for attention."),
      card("Два входи в каталог", "Покупець може піти в «Доступні роботи», де є лише те, що можна купити, або дивитися серії: портрети, композиції, готичні портрети, скульптури. Разом 433 роботи в 11 колекціях.",
        "Two ways into the catalogue", "A buyer can open Available Artworks, which holds only what is for sale, or browse by series: portraits, compositions, gothic portraits, sculptures. That's 433 works in 11 collections."),
      card("Продані картини лишаються", "Робота з позначкою Sold не зникає з каталогу. Вона показує, що художника купують, і може далі приводити людей з пошуку.",
        "Sold paintings stay online", "A work marked Sold doesn't disappear from the catalogue. It shows that people buy this artist and can keep bringing visitors from search."),
      card("Картка картини", "Техніка, розмір у сантиметрах і дюймах, ціна з доставкою, фото в інтер'єрі й під кутом, опис роботи, пакування та сертифікат автентичності.",
        "The artwork page", "Medium, size in centimetres and inches, a price with shipping, photos at an angle and in the studio, the story of the work, packaging and a certificate of authenticity."),
      card("Не лише «Купити»", "Поруч із кошиком є «Запропонувати ціну» й запит на лімітований принт. Хто не готовий віддати повну суму за оригінал, усе одно починає розмову.",
        "More than Add to cart", "Next to the cart there is Make an offer and a request for a limited edition print. Someone who isn't ready to pay full price for an original still starts a conversation."),
      card("SEO для кожної роботи", "Окремі title й description з назвою, жанром, технікою та розміром. Так картину знаходять і за ім'ям художника, і за запитом на кшталт «abstract oil painting».",
        "SEO for every work", "Each piece has its own title and description with the name, genre, medium and size, so it can be found by the artist's name and by queries like \"abstract oil painting\"."),
    ],
  };

  const gallery = {
    _uid: "bal-gallery",
    component: "case_gallery",
    title: en ? "What the online art store looks like" : "Як виглядає онлайн-магазин картин",
    text: en
      ? "Screens from balbyshev.com and works from the catalogue. All the colour on the page comes from the paintings."
      : "Екрани balbyshev.com і роботи з каталогу. Увесь колір на сторінці дають самі картини.",
    screens: [
      { src: "/cases/balbyshev/catalog.webp", w: 1496, h: 794, alt: en ? "Paintings catalogue in Oleksandr Balbyshev's Shopify store" : "Каталог картин у Shopify-магазині Олександра Балбишева", caption: en ? "Collection" : "Колекція" },
      { src: "/cases/balbyshev/product.webp", w: 1496, h: 794, alt: en ? "Artwork page with price, size, Make an offer and print request buttons" : "Картка картини з ціною, розміром і кнопками пропозиції ціни та принта", caption: en ? "Artwork page" : "Картка картини" },
      { src: "/cases/balbyshev/details.webp", w: 1496, h: 794, alt: en ? "Certificate of authenticity, shipping terms and artwork description" : "Сертифікат автентичності, умови доставки й опис роботи", caption: en ? "Certificate and description" : "Сертифікат і опис" },
    ],
    photos: [
      ["CompositionNo.3_upto20.jpg", "Composition No. 3"],
      ["CompositionNo.1_upto20.jpg", "Composition No. 1"],
      ["UltravioletComposition_upto20.jpg", "Ultraviolet Composition"],
      ["Composition_No._4_up_to_20.jpg", "Composition No. 4"],
    ].map(([f, name]) => ({ src: `${B}${f}?width=700`, alt: en ? `${name}, painting by Oleksandr Balbyshev` : `${name}, картина Олександра Балбишева` })),
  };

  const why = text(
    "why",
    {
      title: "Де продавати картини онлайн: свій магазин, маркетплейс чи галерея",
      parts: [
        {
          p: [
            "Художнику рідко треба обирати щось одне. Маркетплейс дає аудиторію, галерея дає ім'я, а **власний магазин** дає клієнта, якого ніхто не забере. Різниця найкраще видна на грошах.",
          ],
          table: {
            head: ["Де продаєте", "Скільки забирають", "Чий покупець", "Коли підходить"],
            rows: [
              ["Свій магазин на Shopify", "тариф від 29 $ на місяць при оплаті за рік і комісія за оплату", "ваш: контакти, історія, розсилка", "є аудиторія в соцмережах або постійні покупці"],
              ["Арт-маркетплейс", "Saatchi Art бере 40% з оригіналу", "майданчика", "потрібні перші продажі й нова аудиторія"],
              ["Галерея", "зазвичай близько 50%", "галереї", "важливі виставки, репутація й колекціонери"],
            ],
          },
        },
        {
          p: [
            "Порахуймо на картині за 1 500 $. На маркетплейсі з комісією 40% художник віддасть 600 $. У власному магазині з цієї ж суми підуть лише відсотки за оплату, а місячний тариф однаковий, хоч одна картина продалася, хоч п'ять.",
            "Балбишев не відмовився від майданчиків. Оригінали він продає у своєму магазині, а кнопка на картці веде по **відкриті принти на Saatchi Art**, де друк і відправку бере на себе платформа. Кожен канал робить те, що вміє найкраще.",
          ],
        },
      ],
    },
    {
      title: "Where to sell art online: your own store, a marketplace or a gallery",
      parts: [
        {
          p: [
            "An artist rarely has to pick just one. A marketplace brings an audience, a gallery brings a name, and **your own store** brings a client nobody can take away. The difference is clearest in money.",
          ],
          table: {
            head: ["Where you sell", "What it costs", "Whose buyer", "When it fits"],
            rows: [
              ["Your own Shopify store", "a plan from $29 a month on annual billing, plus payment fees", "yours: contacts, history, newsletter", "you have a social media audience or returning buyers"],
              ["An art marketplace", "Saatchi Art takes 40% of an original", "the platform's", "you need first sales and a new audience"],
              ["A gallery", "usually around 50%", "the gallery's", "exhibitions, reputation and collectors matter"],
            ],
          },
        },
        {
          p: [
            "Take a $1,500 painting. On a marketplace with a 40% commission the artist gives away $600. In their own store only payment fees come out of that sum, and the monthly plan costs the same whether one painting sells or five.",
            "Balbyshev didn't give up on platforms. He sells originals in his own store, while a button on the artwork page leads to **open edition prints on Saatchi Art**, where the platform takes care of printing and shipping. Each channel does what it is best at.",
          ],
        },
      ],
    }
  );

  const howUk: CaseStepsData = {
    title: "Як створити онлайн-магазин для художника на Shopify",
    lead: "Той самий порядок підійде фотографу, керамісту чи невеликій галереї. Найбільше часу забирає не розробка, а підготовка робіт.",
    stages: [
      {
        title: "Підготуйте роботи",
        result: "На виході папка з фото й описами, з якої збирається каталог.",
        steps: [
          { h: "Сфотографуйте кожну картину", text: "Рівне денне світло, точний колір, фрагмент фактури, фото під кутом і знімок у кімнаті. У Балбишева в середньому шість фото на роботу." },
          { h: "Опишіть техніку й стан", text: "Розмір у сантиметрах і дюймах, матеріал, підпис, рама. Напишіть, чи картина готова висіти на стіні." },
          { h: "Розкладіть за серіями", text: "Люди шукають настрій і тему, а не рік створення. Роботи, які можна купити зараз, зберіть в окрему колекцію." },
        ],
      },
      {
        title: "Зберіть магазин",
        result: "На виході магазин, де картину можна оплатити з іншої країни.",
        steps: [
          { h: "Поставте кількість 1", text: "Shopify сам позначить оригінал проданим після оплати. Для лімітованого принта вкажіть реальний тираж." },
          { h: "Підключіть оплату", text: "Shopify Payments працює для бізнесу в Німеччині чи Польщі, а для України потрібен інший сервіс.", link: { text: "Як це зробити в Україні", href: "/blog/yak-stvoryty-mahazyn-na-shopify-v-ukraini" } },
          { h: "Порахуйте доставку", text: "Покупцеві найпростіше, коли вона вже в ціні. Саме так працює цей магазин." },
        ],
      },
      {
        title: "Приведіть покупців",
        result: "На виході трафік, який не залежить від одного майданчика.",
        steps: [
          { h: "Налаштуйте SEO для робіт", text: "Title з назвою, жанром і технікою та окремий description для кожної картини." },
          { h: "Збирайте підписників", text: "Форма підписки в меню й щоденник майстерні дають людям причину повернутися, навіть якщо сьогодні вони не купили." },
        ],
      },
    ],
    facts: {
      title: "Доставка картин за кордон",
      rows: [
        ["Підготовка", "до 5 робочих днів"],
        ["Картини", "у міцному захисному пакуванні"],
        ["Принти", "пласко або в тубусі, що не мнеться"],
        ["Відстеження", "трек-номер для кожного відправлення"],
        ["Мито й податки", "платить покупець, і на картці про це сказано до оплати"],
      ],
    },
    proof: {
      title: "Чи впорається художник без розробника",
      value: "91",
      label: "нова робота в каталозі з початку 2024 року",
      text: "Магазин живе після здачі: художник сам додає картини, змінює ціни й веде щоденник. Допомагає однакова картка для всіх робіт, де треба лише заповнити поля й завантажити фото.",
    },
  };
  const howEn: CaseStepsData = {
    title: "How to set up an online art store on Shopify",
    lead: "The same order works for a photographer, a ceramicist or a small gallery. Preparing the works takes longer than development.",
    stages: [
      {
        title: "Prepare the works",
        result: "You end up with a folder of photos and descriptions to build the catalogue from.",
        steps: [
          { h: "Photograph every painting", text: "Even daylight, accurate colour, a close-up of the texture, a shot at an angle and one in a room. Balbyshev has six photos per work on average." },
          { h: "Describe medium and condition", text: "Size in centimetres and inches, material, signature, frame. Say whether the painting is ready to hang." },
          { h: "Arrange by series", text: "People look for a mood and a subject, not the year. Keep works available right now in a separate collection." },
        ],
      },
      {
        title: "Build the store",
        result: "You end up with a store where a painting can be paid for from another country.",
        steps: [
          { h: "Set the quantity to 1", text: "Shopify marks an original as sold once it's paid for. For a limited print, enter the real edition size." },
          { h: "Connect payments", text: "Shopify Payments works for businesses in the US, Germany or Poland, but not in Ukraine, where you need another provider.", link: { text: "How it works in Ukraine", href: "/en/blog/shopify-store-in-ukraine" } },
          { h: "Work out shipping", text: "It's easiest for the buyer when shipping is already in the price. That's how this store works." },
        ],
      },
      {
        title: "Bring in buyers",
        result: "You end up with traffic that doesn't depend on a single platform.",
        steps: [
          { h: "Set up SEO for each work", text: "A title with the name, genre and medium, and a separate description for every painting." },
          { h: "Collect subscribers", text: "A subscribe link in the menu and a studio diary give people a reason to come back, even if they didn't buy today." },
        ],
      },
    ],
    facts: {
      title: "Shipping paintings abroad",
      rows: [
        ["Preparation", "up to 5 business days"],
        ["Paintings", "in sturdy protective packaging"],
        ["Prints", "flat or in a dent-resistant tube"],
        ["Tracking", "a tracking number for every shipment"],
        ["Duties and taxes", "paid by the buyer, and the artwork page says so before payment"],
      ],
    },
    proof: {
      title: "Can an artist run it without a developer?",
      value: "91",
      label: "new works in the catalogue since the start of 2024",
      text: "The store stays alive after handover: the artist adds paintings, changes prices and keeps the diary himself. It helps that every work uses the same page, where you only fill in the fields and upload photos.",
    },
  };
  const how = { _uid: "bal-how", component: "case_steps", ...(en ? howEn : howUk) };

  const next = text(
    "next",
    {
      title: "Магазин на Shopify під ключ для вашого проєкту",
      parts: [
        {
          p: [
            "Те саме рішення працює для всього, що існує в одному екземплярі або малим тиражем: кераміки, прикрас, вінтажу, меблів, фотографії. Подивіться, як ми зробили [ювелірний магазин «Тобі Можна»](/projects/development-of-an-online-store-for-a-jewelry-brand), де до каталогу додалися Нова пошта й Monobank.",
            "Що входить у роботу, описано на сторінці [розробки магазину на Shopify](/services/shopify-store). Якщо магазин у вас уже є на іншій платформі, почніть зі статті про [міграцію на Shopify без втрати SEO](/blog/mihratsiia-na-shopify-bez-vtraty-seo), а якщо ще вагаєтеся, порівняйте [Shopify і WooCommerce](/blog/shopify-chy-woocommerce).",
          ],
        },
      ],
    },
    {
      title: "A turnkey Shopify store for your project",
      parts: [
        {
          p: [
            "The same approach works for anything that exists as a single piece or in a small run: ceramics, jewellery, vintage, furniture, photography. See how we built the [Tobi Mozhna jewellery store](/en/projects/development-of-an-online-store-for-a-jewelry-brand), where the catalogue is tied to local delivery and payments.",
            "The scope of work is on our [Shopify store development](/en/services/shopify-store) page. If your store already runs on another platform, start with [migrating to Shopify without losing SEO](/en/blog/shopify-migration-without-losing-seo), and if you're still deciding, compare [Shopify and WooCommerce](/en/blog/shopify-vs-woocommerce).",
          ],
        },
      ],
    }
  );

  return [
    { after: "project_headline", blocks: [built] },
    { after: "project_challenge_and_instruments", blocks: [gallery] },
    { after: "project_realization", blocks: [why, how] },
    { after: "testimonials", blocks: [next] },
  ];
}

export const BALBYSHEV_FAQ_EXTRA = [
  {
    q: { uk: "Як продавати картини онлайн, якщо кожна існує в одному екземплярі?", en: "How do you sell one-of-a-kind paintings online?" },
    a: {
      uk: "Для кожного оригіналу створюють окремий товар із кількістю 1. Після оплати Shopify сам позначає роботу проданою, тож двоє людей не куплять одну картину. Продану роботу варто лишити в каталозі: вона підтверджує попит і приводить людей з пошуку.",
      en: "Create a separate product with a quantity of 1 for every original. Once it's paid for, Shopify marks the work as sold, so two people can't buy the same painting. Keep sold works in the catalogue: they prove demand and bring visitors from search.",
    },
  },
  {
    q: { uk: "Чи потрібен художнику свій сайт, якщо є Instagram і Saatchi Art?", en: "Does an artist need a website if they're on Instagram and Saatchi Art?" },
    a: {
      uk: "Так, якщо покупці вже є. Instagram показує роботи, але не приймає замовлення з доставкою за кордон, а Saatchi Art бере 40% з продажу оригіналу. У своєму магазині лишаються і контакти покупця, і більша частина суми. Майданчики при цьому можна не закривати.",
      en: "Yes, if you already have buyers. Instagram shows your work but doesn't handle an international order for you, and Saatchi Art takes 40% of an original's sale price. In your own store you keep the buyer's contacts and most of the money. You can still stay on the platforms.",
    },
  },
  {
    q: { uk: "Чи можна в одному магазині продавати оригінали й принти?", en: "Can one store sell both originals and prints?" },
    a: {
      uk: "Так. Оригінал і принт роблять окремими товарами або додають на картку оригіналу запит на принт, як у цьому кейсі. Для лімітованих принтів у залишках вказують тираж, для друку на замовлення підключають сервіс, який сам друкує й відправляє.",
      en: "Yes. Make the original and the print separate products, or add a print request to the original's page as in this case. For limited prints, set the stock to the edition size; for print on demand, connect a service that prints and ships for you.",
    },
  },
  {
    q: { uk: "Скільки часу займає створення магазину картин на Shopify?", en: "How long does it take to build an art store on Shopify?" },
    a: {
      uk: "Залежить від дизайну й готовності матеріалів. Магазин на готовій темі запускається швидше, власна тема потребує більше часу на дизайн і верстку. Найчастіше термін визначають фото й описи робіт, тому починайте з них. Точний графік даємо після брифу.",
      en: "It depends on the design and on whether your materials are ready. A store on a ready-made theme launches faster, while a custom theme needs more time for design and development. Photos and descriptions usually set the pace, so start with them. We give an exact schedule after the brief.",
    },
  },
];
