/** New Year offer for the business card website. Regular price follows the USD rate. */
export const PROMO = {
  slug: "business-card-website",
  usdBase: 245,
  promoUah: 9800,
  until: "2026-12-31T23:59:59+02:00",
  untilDate: "2026-12-31",
};

/** Official NBU USD rate, refreshed hourly; falls back to a recent value if the API is down. */
export async function nbuRate(): Promise<number> {
  try {
    const r = await fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&json", { next: { revalidate: 3600 } });
    const j = await r.json();
    const v = Number(j?.[0]?.rate);
    if (v > 20 && v < 100) return v;
  } catch {}
  return 45;
}

export const regularUah = (rate: number) => Math.round((PROMO.usdBase * rate) / 100) * 100;
export const promoActive = (now = Date.now()) => now < Date.parse(PROMO.until);
/** New Year price for the English page, in dollars. */
export const promoUsd = (rate: number) => Math.round(PROMO.promoUah / rate);
export const fmtUah = (n: number) => n.toLocaleString("uk-UA").replace(/\u00a0/g, " ") + " грн";
