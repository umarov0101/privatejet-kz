import { DirectionPage } from "@/pages/DirectionPage";
import { DirectionsHubPage } from "@/pages/DirectionsHubPage";
import { seo, SITE_URL } from "@/lib/site";
import { getDirection } from "@/content/directions";
import { directionLocales, getDirectionText, KM_RATE } from "@/content/directions-i18n";
import { PHOTOS } from "@/content/images";
import {
  directionBreadcrumbLd,
  directionServiceLd,
  directionsHubBreadcrumbLd,
  faqPageLd,
} from "@/lib/schema";
import type { Locale } from "@/i18n/dictionaries";

/**
 * Опции файлового маршрута для посадочной направления на нужном языке:
 * title/description, canonical + hreflang (только существующие языки) и JSON-LD
 * (Service, FAQPage, BreadcrumbList).
 */
export function directionRoute(slug: string, locale: Locale) {
  const dir = getDirection(slug);
  if (!dir) throw new Error(`Unknown direction: ${slug}`);
  const tx = getDirectionText(dir, locale);
  return {
    head: () => {
      const base = seo({
        title: tx.title,
        description: tx.description,
        path: `/${dir.slug}`,
        locale,
        locales: directionLocales(dir),
        ogImage: `${SITE_URL}${PHOTOS[dir.photo].src}`,
      });
      return {
        ...base,
        scripts: [
          { type: "application/ld+json", children: directionServiceLd(dir, locale) },
          { type: "application/ld+json", children: faqPageLd(tx.faq) },
          { type: "application/ld+json", children: directionBreadcrumbLd(dir, locale) },
        ],
      };
    },
    component: () => <DirectionPage dir={dir} locale={locale} />,
  };
}

const HUB = {
  ru: {
    title: "Трансфер по направлениям из Астаны | Private Jet KZ",
    description: `Междугородние трансферы из Астаны на Hyundai Staria LUXE: Боровое, Щучинск, Караганда, Темиртау, Кокшетау, Павлодар, Экибастуз, Омск и другие. От ${KM_RATE} ₸/км.`,
  },
  kz: {
    title: "Астанадан бағыттар бойынша трансфер | Private Jet KZ",
    description: `Астанадан Hyundai Staria LUXE-те қалааралық трансфер: Бурабай, Щучинск, Қарағанды, Теміртау, Көкшетау, Павлодар, Екібастұз, Омбы және т.б. ${KM_RATE} ₸/км-ден.`,
  },
} as const;

/** Хаб направлений: /directions (ru) и /kz/directions (kz). */
export function directionsHubRoute(locale: "ru" | "kz") {
  return {
    head: () => ({
      ...seo({
        ...HUB[locale],
        path: "/directions",
        locale,
        locales: ["ru", "kz"],
      }),
      scripts: [{ type: "application/ld+json", children: directionsHubBreadcrumbLd(locale) }],
    }),
    component: () => <DirectionsHubPage locale={locale} />,
  };
}
