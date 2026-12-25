import type { Depth } from "./types";
import { AI_DEPTH } from "./ai";
import { AUTOMATION_DEPTH } from "./automation";
import { WEBSITES_DEPTH } from "./websites";
import { COMMERCE_DEPTH } from "./commerce";
import { MARKETING_DEPTH } from "./marketing";
import { DESIGN_DEPTH } from "./design";
import { CHATBOTS_DEPTH } from "./chatbots";
import { ANSWERS } from "./answers";

export const DEPTH: Record<string, Depth> = { ...AI_DEPTH, ...AUTOMATION_DEPTH, ...WEBSITES_DEPTH, ...COMMERCE_DEPTH, ...MARKETING_DEPTH, ...DESIGN_DEPTH, ...CHATBOTS_DEPTH };

/** Adds the practical sections before the FAQ and the extra questions to it. Works for pages from code and from Storyblok. */
export function withDepth(story: any, slug: string, locale: string) {
  const d = DEPTH[slug];
  const body: any[] = story?.content?.body;
  if (!d || !Array.isArray(body)) return story;
  const en = locale === "en";
  const l = en ? 1 : 0;
  const list = (x: [string, string][]) => x.map((v) => v[l]);
  const fit = { _uid: `${slug}-depth-fit`, component: "service_fit", title: d.fit[l], heads: en ? ["A good fit", "Not the right time"] : ["Вам підійде", "Поки не варто"], yes: list(d.yes), no: list(d.no) };
  const cost = {
    _uid: `${slug}-depth-cost`,
    component: "service_cost",
    title: d.cost[l],
    head: en ? ["What matters", "Costs less when", "Costs more when"] : ["Що впливає", "Дешевше, коли", "Дорожче, коли"],
    rows: d.rows.map((r) => (en ? r.slice(3) : r.slice(0, 3))),
  };
  const prep = { _uid: `${slug}-depth-prep`, component: "service_prep", title: en ? "What to prepare before we start" : "Що підготувати до старту", items: list(d.prep), tipTitle: en ? "Our tip" : "Наша порада", tip: d.tip[l] };
  const faq = d.faq.map((f, i) => ({ _uid: `${slug}-depth-faq-${i}`, component: "faq_item", question: en ? f[2] : f[0], answer: en ? f[3] : f[1] }));
  const at = body.findIndex((b) => b.component === "service_faq");
  const cut = at < 0 ? body.length : at;
  const a = ANSWERS[slug];
  const answer = a && {
    _uid: `${slug}-answer`,
    component: "service_answer",
    title: a.title[l],
    text: a.text.map((x) => x[l]),
    head: a.head?.map((x) => x[l]),
    rows: a.rows?.map((r) => r.map((x) => x[l])),
  };
  const first = Math.min(1, cut);
  const out = [
    ...body.slice(0, first),
    ...(answer ? [answer] : []),
    ...body.slice(first, cut),
    fit,
    cost,
    prep,
    ...body.slice(cut).map((b, i) => (i === 0 && at >= 0 ? { ...b, items: [...(b.items || []), ...faq] } : b)),
  ];
  return { ...story, content: { ...story.content, body: out } };
}
