"use client";
import { createContext, useContext } from "react";
import { PRICES } from "@/app/content/prices";
import { PROMO, promoActive } from "@/app/components/PromoPrice/promo";
import { toUah } from "@/app/lib/uah";

const RateContext = createContext(45);

/** Gives client components the NBU rate that the server has already loaded. */
export default function RateProvider({ rate, children }: { rate: number; children: React.ReactNode }) {
  return <RateContext.Provider value={rate}>{children}</RateContext.Provider>;
}

/** "From" price lines of a service in the page currency. */
export function usePrice(slug: string, en: boolean): string[] {
  const rate = useContext(RateContext);
  const price = PRICES[slug];
  if (!price) return [];
  let text = en ? price.en : price.uk;
  if (!en && slug === PROMO.slug && !promoActive()) text = `Від $${PROMO.usdBase} · запуск до тижня`;
  return (en ? text : toUah(text, rate)).split(" · ");
}
