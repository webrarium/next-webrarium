/**
 * Our prices are written once, in dollars ("$1 000"). The Ukrainian site shows them in hryvnias
 * at the NBU rate, the English site keeps dollars.
 * Only whole amounts with the sign in front are ours and get converted: third-party tariffs are
 * written as "25 $", and results of past projects ("$1,20") stay as they were reported.
 */
import { nbuRate } from "@/app/components/PromoPrice/promo";

const OURS = /\$\s?(\d{1,3}(?:[ \u00a0,]\d{3})+|\d+)(?!\d|[.,]\d)/g;

export const roundUah = (v: number) => (v < 1000 ? Math.round(v / 5) * 5 : Math.round(v / 100) * 100);
export const toUah = (text: string, rate: number) =>
  text.replace(OURS, (_, n: string) =>
    `${roundUah(Number(n.replace(/\D/g, "")) * rate).toString().replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0грн`
  );

export function deepUah<T>(value: T, rate: number): T {
  if (typeof value === "string") return toUah(value, rate) as T;
  if (Array.isArray(value)) return value.map((x) => deepUah(x, rate)) as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype)
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepUah(v, rate)])) as T;
  return value;
}

/** Server helper: hryvnias for the Ukrainian version, unchanged for the English one. */
export async function localPrices<T>(value: T, locale: string): Promise<T> {
  return locale === "en" ? value : deepUah(value, await nbuRate());
}
