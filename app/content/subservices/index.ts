import type { Sub } from "./types";
import { AI_SUBS } from "./ai";
import { CHATBOT_SUBS } from "./chatbots";
import { AUTOMATION_SUBS } from "./automation";
import { WEBSITE_SUBS } from "./websites";
import { STORE_SUBS } from "./stores";
import { ADS_SUBS } from "./ads";
import { DESIGN_SUBS } from "./design";
import { NICHE_SUBS } from "./niche";
import { PROMOTION_SUBS } from "./promotion";

export const SUBSERVICES: Sub[] = [...CHATBOT_SUBS, ...AI_SUBS, ...AUTOMATION_SUBS, ...WEBSITE_SUBS, ...STORE_SUBS, ...ADS_SUBS, ...DESIGN_SUBS, ...NICHE_SUBS, ...PROMOTION_SUBS];
export const SUB_BY_SLUG: Record<string, Sub> = Object.fromEntries(SUBSERVICES.map((s) => [s.slug, s]));
export { subMeta, subStory } from "./build";
