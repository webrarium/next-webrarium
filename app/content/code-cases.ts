import { EN as NM_EN, UK as NM_UK } from "@/app/[locale]/projects/nic-medical/content";

/** The Nic Medical case lives in code, not in Storyblok: a story-shaped card for project grids. */
function nicMedicalCard(locale: string) {
  const T = locale === "en" ? NM_EN : NM_UK;
  return {
    id: "code-nic-medical",
    uuid: "code-nic-medical",
    slug: "nic-medical",
    full_slug: `${locale === "en" ? "en/" : ""}projects/nic-medical`,
    content: {
      title: T.title,
      description: T.cardDesc,
      cover: { filename: "/cases/nic-medical/crm-demo-poster.jpg", alt: T.ogAlt },
      cover_video: "/cases/nic-medical/crm-demo.mp4",
      project_site_link: { url: "https://nic-medical.ua" },
    },
  };
}

/**
 * Puts the code-only cases first in every resolved projects_grid of a story.
 * `replace`: slugs of cards to drop in their favour (e.g. on the home page grid).
 */
export function withCodeCases(story: any, locale: string, replace: string[] = []) {
  const card = nicMedicalCard(locale);
  const add = (node: any): any => {
    if (Array.isArray(node)) return node.map(add);
    if (!node || typeof node !== "object") return node;
    if (node.component === "projects_grid" && Array.isArray(node.projects_list) && node.projects_list.length && typeof node.projects_list[0] === "object") {
      const rest = node.projects_list.filter((p: any) => p?.slug !== card.slug && !replace.includes(p?.slug));
      return { ...node, projects_list: [card, ...rest] };
    }
    const out: any = {};
    for (const k of Object.keys(node)) out[k] = add(node[k]);
    return out;
  };
  return story?.content ? { ...story, content: add(story.content) } : story;
}
