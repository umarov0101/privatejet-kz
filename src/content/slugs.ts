import type { Locale } from "@/i18n/dictionaries";

/**
 * Лёгкий список адресов без текстов страниц. Его читают шапка (переключатель
 * языка) и маршруты, которые грузятся на каждой странице, — поэтому сами тексты
 * направлений, услуг и статей в общий скрипт не попадают.
 * При добавлении направления или посадочной добавьте слаг сюда.
 */
export const DIRECTION_SLUGS = [
  "transfer-astana-omsk",
  "transfer-astana-borovoe",
  "transfer-astana-chelyabinsk",
  "transfer-astana-karaganda",
  "transfer-astana-kokshetau",
  "transfer-astana-barnaul",
  "transfer-astana-magnitogorsk",
  "transfer-astana-pavlodar",
  "transfer-astana-petropavlovsk",
  "transfer-astana-kostanay",
  "transfer-astana-temirtau",
  "transfer-astana-ekibastuz",
  "transfer-astana-shchuchinsk",
  "transfer-astana-stepnogorsk",
] as const;

/** Направления, у которых есть английская версия (сейчас — все). */
export const DIRECTION_EN_SLUGS: readonly string[] = DIRECTION_SLUGS;

/** Статьи блога только на русском (нет KZ/EN): переключатель языка ведёт в блог. */
export const RU_ONLY_POST_SLUGS: readonly string[] = [];

export const LANDING_SLUGS: readonly string[] = [
  "arenda-hyundai-staria",
  "miniven-s-voditelem",
  "vstrecha-delegaciy",
  "svadebnyy-kortezh",
  "transfer-vokzal-nurly-zhol",
  "ceny-transfer-astana",
  "mikroavtobus-s-voditelem",
  "arenda-avtobusa",
  "vip-sedan-s-voditelem",
  "vnedorozhnik-s-voditelem",
  "maybach-s-voditelem",
  "mercedes-s-class-s-voditelem",
  "lexus-lx-600-s-voditelem",
  "land-cruiser-s-voditelem",
  "arenda-avto-s-voditelem",
  "arenda-sprintera",
  "mercedes-v-class-s-voditelem",
];

export function directionLocalesBySlug(slug: string): Locale[] | undefined {
  if (!(DIRECTION_SLUGS as readonly string[]).includes(slug)) return undefined;
  return DIRECTION_EN_SLUGS.includes(slug) ? ["ru", "kz", "en"] : ["ru", "kz"];
}
