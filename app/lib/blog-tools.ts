/**
 * Small brand icons of the services an article is about, shown in the article
 * header and on the cover in the brand green. Brand marks come from Simple Icons
 * (public/logos/tools/*.svg, CC0); services without an open icon get a neutral glyph.
 */
export type Tool = { key: string; name: string; file: string };

const T = (key: string, name: string, file = key): Tool => ({ key, name, file: `/logos/tools/${file}.svg` });

export const TOOLS: Record<string, Tool> = Object.fromEntries(
  [
    T("telegram", "Telegram"),
    T("instagram", "Instagram"),
    T("meta", "Meta"),
    T("whatsapp", "WhatsApp"),
    T("viber", "Viber"),
    T("shopify", "Shopify"),
    T("woocommerce", "WooCommerce"),
    T("wordpress", "WordPress"),
    T("webflow", "Webflow"),
    T("framer", "Framer"),
    T("figma", "Figma"),
    T("googleanalytics", "Google Analytics 4"),
    T("googleads", "Google Ads"),
    T("googletagmanager", "Google Tag Manager"),
    T("googlesearchconsole", "Google Search Console"),
    T("googlecalendar", "Google Calendar"),
    T("googlesheets", "Google Sheets"),
    T("make", "Make"),
    T("zapier", "Zapier"),
    T("n8n", "n8n"),
    T("claude", "Claude"),
    T("googlegemini", "Gemini"),
    T("mistralai", "Mistral AI"),
    T("chatgpt", "ChatGPT", "spark"),
    T("python", "Python"),
    T("nodedotjs", "Node.js"),
    T("nextdotjs", "Next.js"),
    T("render", "Render"),
    T("hotjar", "Hotjar"),
    T("novaposhta", "Нова пошта", "parcel"),
    T("monobank", "Monobank", "card"),
    T("checkbox", "Checkbox", "receipt"),
  ].map((t) => [t.key, t])
);

/** Tools per article slug (same for both languages). */
export const ARTICLE_TOOLS: Record<string, string[]> = {
  "ai-agent-vs-chatbot": ["claude", "chatgpt", "googlegemini", "telegram", "shopify", "novaposhta"],
  "avtomatyzatsiia-biznes-protsesiv-za-dopomohoiu-shi": ["make", "zapier", "n8n", "claude", "googlesheets", "telegram"],
  "chat-bot-dlia-instagram": ["instagram", "meta", "telegram"],
  "chomu-vidmovytysia-vid-bitrix24": ["n8n", "make", "googlesheets", "telegram"],
  "chomu-vidmovytysia-vid-tilda": ["webflow", "framer", "wordpress", "shopify", "nextdotjs"],
  "claude-chatgpt-gemini-dlia-biznesu": ["claude", "chatgpt", "googlegemini", "mistralai", "meta"],
  "dyzain-internet-mahazynu-konversiia": ["shopify", "woocommerce", "figma"],
  "google-ads-dlia-osvitnikh-prohram": ["googleads", "googleanalytics", "googletagmanager"],
  "make-zapier-n8n-shcho-obraty": ["make", "zapier", "n8n"],
  "n8n-shcho-tse-i-yak-pochaty": ["n8n", "telegram", "googlesheets", "novaposhta", "claude"],
  "mihratsiia-na-shopify-bez-vtraty-seo": ["shopify", "woocommerce", "googlesearchconsole"],
  "sait-dlia-konferentsii-ta-podii": ["googlecalendar", "googleanalytics", "googlesheets"],
  "shopify-chy-woocommerce": ["shopify", "woocommerce", "wordpress"],
  "shopify-nova-poshta-monobank-avtomatyzatsiia": ["shopify", "novaposhta", "monobank", "render"],
  "skilky-koshtuie-chat-bot": ["telegram", "instagram", "claude", "chatgpt"],
  "skilky-koshtuie-sait-dlia-biznesu": ["webflow", "wordpress", "shopify", "nextdotjs"],
  "telegram-bot-nova-poshta": ["telegram", "novaposhta", "shopify"],
  "ux-audyt-saitu": ["googleanalytics", "hotjar", "figma"],
  "vidstezhennia-zaiavok-ga4": ["googleanalytics", "googletagmanager", "googleads", "telegram", "whatsapp"],
  "yak-stvoryty-telegram-bota-dlia-biznesu": ["telegram", "python", "nodedotjs"],
};

export function articleTools(slug: string, extra: string[] = []): Tool[] {
  const keys = extra.length ? extra : ARTICLE_TOOLS[slug] || [];
  return keys.map((k) => TOOLS[k]).filter(Boolean);
}
