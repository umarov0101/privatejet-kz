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
    title: "Трансфер по направлениям из Астаны | Private Jet KZ",
    description: `Междугородние трансферы из Астаны на Hyundai Staria LUXE: Боровое, Щучинск, Караганда, Темиртау, Кокшетау, Павлодар, Экибастуз, Омск и другие. В одну сторону от ${KM_RATE} ₸/км, аренда на день с выездом за город от 150 000 ₸.`,
  },
  kz: {
    title: "Астанадан бағыттар бойынша трансфер | Private Jet KZ",
    description: `Астанадан Hyundai Staria LUXE-те қалааралық трансфер: Бурабай, Щучинск, Қарағанды, Теміртау, Көкшетау, Павлодар, Екібастұз, Омбы және т.б. Бір бағытқа ${KM_RATE} ₸/км-ден, қала сыртына бір күнге жалға алу 150 000 ₸-ден.`,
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
    component: lazyRouteComponent(
      () => import("@/pages/DirectionsHubPage"),
      locale === "kz" ? "DirectionsHubKz" : "DirectionsHubRu",
    ),
  };
}
