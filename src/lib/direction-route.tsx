import { lazyRouteComponent } from "@tanstack/react-router";
import { seo } from "@/lib/site";
import { KM_RATE } from "@/content/rate";
import { directionsHubBreadcrumbLd } from "@/lib/schema";
import type { Locale } from "@/i18n/dictionaries";
import type { DirectionData } from "@/lib/route-data";

/**
 * Опции файлового маршрута для посадочной направления на нужном языке.
 * Текст и meta приходят из loader'а (динамический импорт route-data), а
 * компонент страницы грузится лениво — общий скрипт сайта остаётся лёгким.
 */
export function directionRoute(slug: string, locale: Locale) {
  return {
    loader: async (): Promise<DirectionData> =>
      (await import("@/lib/route-data")).directionData(slug, locale),
    head: ({ loaderData }: { loaderData?: DirectionData }) => loaderData?.head ?? {},
    component: lazyRouteComponent(() => import("@/pages/DirectionPage"), "DirectionRouted"),
  };
}

const HUB = {
  ru: {
    title: "Межгород из Астаны: трансфер в 14 городов | Private Jet KZ",
    description: `Междугородние трансферы из Астаны на Hyundai Staria LUXE: Боровое, Щучинск, Караганда, Темиртау, Кокшетау, Павлодар, Экибастуз, Омск и другие. В одну сторону от ${KM_RATE} ₸/км, аренда на день с выездом за город от 150 000 ₸.`,
  },
  kz: {
    title: "Астанадан қалааралық трансфер: 14 қалаға | Private Jet KZ",
    description: `Астанадан Hyundai Staria LUXE-те қалааралық трансфер: Бурабай, Щучинск, Қарағанды, Теміртау, Көкшетау, Павлодар, Екібастұз, Омбы және т.б. Бір бағытқа ${KM_RATE} ₸/км-ден, қала сыртына бір күнге жалға алу 150 000 ₸-ден.`,
  },
  en: {
    title: "Intercity Transfers from Astana to 14 Cities | Private Jet KZ",
    description: `Private intercity transfers from Astana in a Hyundai Staria LUXE: Borovoe (Burabay), Shchuchinsk, Karaganda, Kokshetau, Pavlodar, Petropavl, Omsk and more. One way from ${KM_RATE} ₸/km, out-of-town day hire from 150 000 ₸.`,
  },
} as const;

/** Хаб направлений: /directions (ru), /kz/directions (kz), /en/directions (en). */
export function directionsHubRoute(locale: Locale) {
  return {
    head: () => ({
      ...seo({
        ...HUB[locale],
        path: "/directions",
        locale,
        locales: ["ru", "kz", "en"],
      }),
      scripts: [{ type: "application/ld+json", children: directionsHubBreadcrumbLd(locale) }],
    }),
    component: lazyRouteComponent(
      () => import("@/pages/DirectionsHubPage"),
      locale === "kz" ? "DirectionsHubKz" : locale === "en" ? "DirectionsHubEn" : "DirectionsHubRu",
    ),
  };
}
