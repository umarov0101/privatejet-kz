import type { Locale } from "@/i18n/dictionaries";
import { withLocale } from "@/i18n/path";
import { getDirection } from "@/content/directions";
import { directionLocales, getDirectionText } from "@/content/directions-i18n";
import { getLanding } from "@/content/landings";

export type OrderLink = { to: string; label: string };

const DIRECTION_LABEL: Record<Locale, (city: string) => string> = {
  ru: (city) => `Трансфер Астана — ${city}: цена и заказ`,
  kz: (city) => `Астана — ${city} трансфері: баға және тапсырыс`,
  en: (city) => `Astana — ${city} transfer: price and booking`,
};

/**
 * Ссылка на коммерческую страницу по слагу для нужного языка, либо null,
 * если на этом языке такой страницы нет.
 */
const STATIC_ORDER: Record<string, Record<Locale, string>> = {
  airport: {
    ru: "Трансфер из аэропорта Астаны (NQZ): от 25 000 ₸",
    kz: "Астана әуежайынан (NQZ) трансфер: 25 000 ₸-ден",
    en: "Astana airport (NQZ) transfer: from 25,000 ₸",
  },
  fleet: {
    ru: "Весь автопарк: фото и цены",
    kz: "Барлық автопарк: фото және бағалар",
    en: "Full fleet: photos and prices",
  },
};

export function orderLink(slug: string, locale: Locale): OrderLink | null {
  const st = STATIC_ORDER[slug];
  if (st) return { to: withLocale(locale, `/${slug}`), label: st[locale] };
  const dir = getDirection(slug);
  if (dir) {
    if (!directionLocales(dir).includes(locale)) return null;
    const tx = getDirectionText(dir, locale);
    return { to: withLocale(locale, `/${slug}`), label: DIRECTION_LABEL[locale](tx.city) };
  }
  const landing = getLanding(slug);
  if (landing && locale === "ru") {
    return { to: `/${slug}`, label: `${landing.name}: цены и заказ` };
  }
  return null;
}
