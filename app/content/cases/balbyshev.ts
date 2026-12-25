/**
 * Extra sections for the artist store case (balbyshev.com).
 * Facts come from the live store (catalogue, product page, shipping policy, biography), checked on 25.12.2026:
 * 433 works, 11 collections, first publications in September 2023, 91 works published since 2024.
 * Artwork prices are the client's, so they are written "800 $" in Ukrainian and never converted.
 */
import type { CaseTextPart } from "@/app/components/StoryblokComponents/ProjectPage/CaseText";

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

  const how = text(
    "how",
    {
      title: "Як створити онлайн-магазин для художника на Shopify",
      parts: [
        {
          p: ["Порядок, у якому ми робили цей магазин, підійде художнику, фотографу, керамісту чи невеликій галереї. Найдовше триває не розробка, а перший крок."],
          ol: [
            "**Сфотографуйте роботи.** Потрібні рівне денне світло, точний колір, фрагмент фактури, фото під кутом і знімок у кімнаті, щоб було видно масштаб. На картку Балбишева припадає в середньому шість фото.",
            "**Розкладіть каталог по серіях.** Люди шукають настрій і тему, а не рік створення. Окремо зробіть колекцію з роботами, які можна купити зараз.",
            "**Поставте кількість 1 для кожного оригіналу.** Shopify сам покаже, що робота продана, і не дасть двом людям купити одну картину. Для лімітованого принта вкажіть реальний тираж.",
            "**Опишіть техніку, розмір і стан.** Додайте дюйми для покупців зі США, напишіть, чи є рама, підпис і чи готова картина висіти на стіні.",
            "**Підключіть оплату.** Shopify Payments працює, якщо бізнес зареєстрований, наприклад, у Німеччині чи Польщі. Для України його немає, тож потрібен інший платіжний сервіс. Докладніше в статті про [магазин на Shopify в Україні](/blog/yak-stvoryty-mahazyn-na-shopify-v-ukraini).",
            "**Порахуйте доставку до запуску.** Найпростіше для покупця, коли вона вже в ціні. Саме так зроблено тут.",
            "**Налаштуйте SEO й розсилку.** Title з назвою, жанром і технікою для кожної роботи, форма підписки в меню й щоденник майстерні, до якого можна повертатися.",
          ],
        },
        {
          h: "Доставка картин за кордон",
          p: [
            "Дорогу річ від незнайомого продавця купують, коли зрозуміло, що буде після оплати. Тому умови винесені просто на картку. Картини їдуть у захисному пакуванні, принти в міцному тубусі або пласко, відправлення має трек-номер. На підготовку закладено до 5 робочих днів.",
            "Окремо написано про **мито й податки**: їх сплачує покупець за правилами своєї країни. Краще сказати це до оплати, ніж пояснювати, коли посилка вже на митниці.",
          ],
        },
        {
          h: "Чи впорається художник без розробника",
          p: [
            "Найчесніша перевірка тут проста: подивитися, чи живе магазин після здачі. Перші роботи опубліковані у вересні 2023 року, а з початку 2024-го в каталозі з'явилася ще **91 робота**, остання в грудні 2026-го. Художник додає картини, змінює ціни й веде щоденник сам.",
            "Для цього картка товару має бути однаковою для всіх робіт: заповнив поля, завантажив фото, опублікував. Якщо щоразу треба кликати розробника, магазин зупиниться на другому місяці.",
          ],
        },
      ],
    },
    {
      title: "How to set up an online art store on Shopify",
      parts: [
        {
          p: ["The order we followed for this store works for a painter, a photographer, a ceramicist or a small gallery. The longest part isn't development, it's the first step."],
          ol: [
            "**Photograph the works.** You need even daylight, accurate colour, a close-up of the texture, a shot at an angle and one in a room to show the scale. Balbyshev's pages have six photos on average.",
            "**Arrange the catalogue by series.** People look for a mood and a subject, not the year a piece was made. Keep a separate collection for works available right now.",
            "**Set the quantity to 1 for every original.** Shopify marks the work as sold by itself and won't let two people buy the same painting. For a limited print, enter the real edition size.",
            "**Describe the medium, size and condition.** Add inches for buyers in the US, and say whether the work is framed, signed and ready to hang.",
            "**Connect payments.** Shopify Payments works if your business is registered in a supported country such as Germany, Poland or the US. It isn't available in Ukraine, so you need another provider there. More in our guide to [running a Shopify store in Ukraine](/en/blog/shopify-store-in-ukraine).",
            "**Work out shipping before launch.** It's easiest for the buyer when shipping is already in the price, and that's how it works here.",
            "**Set up SEO and a newsletter.** A title with the name, genre and medium for every piece, a subscribe link in the menu and a studio diary worth coming back to.",
          ],
        },
        {
          h: "Shipping paintings abroad",
          p: [
            "People buy an expensive item from a stranger when they know what happens after they pay. So the terms sit right on the artwork page. Paintings travel in protective packaging, prints go flat or in a dent-resistant tube, and every parcel has tracking. Preparation takes up to 5 business days.",
            "**Customs duties and taxes** get their own note: the buyer pays them under the rules of their country. It's better to say so before payment than to explain it when the parcel is already at customs.",
          ],
        },
        {
          h: "Can an artist run the store without a developer?",
          p: [
            "The most honest test is whether the store stays alive after handover. The first works were published in September 2023, and since the start of 2024 another **91 works** have appeared, the latest in December 2026. The artist adds paintings, changes prices and keeps the diary himself.",
            "For that, the product page has to be the same for every work: fill in the fields, upload photos, publish. If you need a developer each time, the store stalls in its second month.",
          ],
        },
      ],
    }
  );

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
