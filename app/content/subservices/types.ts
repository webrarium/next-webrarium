/** Data shape of a narrow service page (e.g. "Chatbot for Instagram"). Rendered by the regular service components. */
export type P = { uk: string; en: string };
export type Card = { t: P; d: P };
export type LinkCard = Card & { href?: string };
export type StackGroup = { t: P; d: P; logos: string[] };
export type Sub = {
  slug: string;
  /** direction page slug, e.g. "ai-automation" */
  parent: string;
  h1: P;
  metaTitle: P;
  metaDescription: P;
  subtitle: P;
  /** short line for cards and the catalogue */
  card: P;
  intro: { headline: P; text: P[] };
  usesTitle: P;
  uses: Card[];
  forTitle?: P;
  forWho?: Card[];
  stepsTitle?: P;
  steps?: Card[];
  /** extra modern add-ons block (booking, CRM, bots…), cards may link to a service page */
  extrasTitle?: P;
  extras?: LinkCard[];
  results: Card[];
  stackTitle?: P;
  stack: StackGroup[];
  faq: { q: P; a: P }[];
  /** TOOLS keys (app/lib/blog-tools) shown as pins at the top */
  pins: string[];
  /** blog article slugs shown under the page */
  articles?: string[];
  /** project full slugs (projects/...) */
  projects?: string[];
  calc?: "chatbot" | "site";
};

export const p = (uk: string, en: string): P => ({ uk, en });
export const lc = (ukT: string, ukD: string, enT: string, enD: string, href?: string): LinkCard => ({ t: { uk: ukT, en: enT }, d: { uk: ukD, en: enD }, href });
export const c = (ukT: string, ukD: string, enT: string, enD: string): Card => ({ t: { uk: ukT, en: enT }, d: { uk: ukD, en: enD } });
export const s = (ukT: string, enT: string, ukD: string, enD: string, logos: string[]): StackGroup => ({ t: { uk: ukT, en: enT }, d: { uk: ukD, en: enD }, logos });
export const q = (ukQ: string, ukA: string, enQ: string, enA: string) => ({ q: { uk: ukQ, en: enQ }, a: { uk: ukA, en: enA } });
