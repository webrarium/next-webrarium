import type { Sub } from "./types";
import { LOGOS } from "./logos";
import { SERVICE_CARDS } from "../service-cards";
import { DEFAULT_STEPS } from "./steps";

type L = "uk" | "en";
const doc = (...paras: string[]) => ({ type: "doc", content: paras.map((t) => ({ type: "paragraph", content: [{ type: "text", text: t }] })) });

export function subMeta(def: Sub, locale: string) {
  const l: L = locale === "en" ? "en" : "uk";
  return { title: def.metaTitle[l], description: def.metaDescription[l], name: def.h1[l] };
}

export function subStory(def: Sub, locale: string, projects: any[] = []) {
  const l: L = locale === "en" ? "en" : "uk";
  const en = l === "en";
  let n = 0;
  const id = (k: string) => `${def.slug}-${k}-${++n}`;
  const steps = def.steps || DEFAULT_STEPS[def.parent] || [];
  const body: any[] = [
    { _uid: id("h"), component: "project_headline", headline: def.intro.headline[l], text: doc(...def.intro.text.map((x) => x[l])) },
    {
      _uid: id("d"),
      component: "service_details",
      title: def.usesTitle[l],
      service_details_cards: def.uses.map((u) => ({ _uid: id("dc"), component: "service_details_card", title: u.t[l], description: doc(u.d[l]) })),
    },
  ];
  if (def.extras?.length) {
    body.push({
      _uid: id("x"),
      component: "service_details",
      title: def.extrasTitle?.[l] || (en ? "What we add to the site" : "Що додаємо до сайту"),
      service_details_cards: def.extras.map((u) => ({
        _uid: id("xc"),
        component: "service_details_card",
        title: u.t[l],
        description: u.href
          ? {
              type: "doc",
              content: [
                {
                  type: "paragraph",
                  content: [
                    { type: "text", text: u.d[l] + " " },
                    { type: "text", text: en ? "Learn more" : "Детальніше", marks: [{ type: "link", attrs: { href: (en ? "/en" : "") + u.href, linktype: "url" } }] },
                  ],
                },
              ],
            }
          : doc(u.d[l]),
      })),
    });
  }
  if (def.forWho?.length) {
    body.push({
      _uid: id("w"),
      component: "project_results",
      title: def.forTitle?.[l] || (en ? "Who it's for" : "Для кого"),
      project_results_cards: def.forWho.map((r) => ({ _uid: id("wc"), component: "project_results_card", title: r.t[l], text: r.d[l] })),
    });
  }
  if (steps.length) {
    body.push({
      _uid: id("n"),
      component: "service_need",
      media: "",
      title: def.stepsTitle?.[l] || (en ? "How we work" : "Як ми працюємо"),
      cards: steps.map((s) => ({ _uid: id("nc"), component: "service_need_card", title: s.t[l], description: doc(s.d[l]) })),
    });
  }
  body.push(
    {
      _uid: id("r"),
      component: "project_results",
      title: en ? "What you get" : "Що ви отримуєте",
      project_results_cards: def.results.map((r) => ({ _uid: id("rc"), component: "project_results_card", title: r.t[l], text: r.d[l] })),
    },
    {
      _uid: id("i"),
      component: "service_instruments",
      title:
        def.stackTitle?.[l] ||
        (def.parent === "ai-automation"
          ? en ? "Models, code, data and channels" : "Моделі, код, дані та канали"
          : en ? "Tools and stack" : "Інструменти й технології"),
      cards: def.stack.map((g) => ({
        _uid: id("ic"),
        component: "service_instruments_card",
        title: g.t[l],
        instruments_list: doc(g.d[l]),
        instruments_logos: g.logos.map((k) => LOGOS[k]).filter(Boolean),
      })),
    },
    {
      _uid: id("f"),
      component: "service_faq",
      title: en ? `FAQ: ${def.h1.en}` : `Часті питання: ${def.h1.uk.charAt(0).toLowerCase()}${def.h1.uk.slice(1)}`,
      items: def.faq.map((f) => ({ _uid: id("fi"), component: "faq_item", question: f.q[l], answer: f.a[l] })),
    }
  );
  if (projects.length) {
    body.push({
      _uid: id("p"),
      component: "projects_grid",
      title: en ? (projects.length > 1 ? "Case studies" : "Case study") : projects.length > 1 ? "Кейси" : "Кейс",
      button_txt: en ? "View Case" : "Переглянути кейс",
      button2_txt: en ? "View Site" : "Переглянути сайт",
      projects_list: projects,
    });
  }
  const parentCard = SERVICE_CARDS[def.parent];
  return {
    name: def.h1[l],
    id: 0,
    uuid: `local-${def.slug}`,
    slug: def.slug,
    full_slug: `${en ? "en/" : ""}services/${def.slug}`,
    lang: en ? "en" : "default",
    content: {
      _uid: `local-${def.slug}`,
      component: "service",
      title: def.h1[l],
      subtitle: def.subtitle[l],
      meta_title: def.metaTitle[l],
      meta_description: def.metaDescription[l],
      description: doc(def.card[l]),
      pins: def.pins,
      parent: parentCard ? { name: parentCard.title[l], href: `${en ? "/en" : ""}/services/${def.parent}` } : undefined,
      body,
    },
  };
}
