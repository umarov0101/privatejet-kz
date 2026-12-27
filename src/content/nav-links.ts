import type { Locale } from "@/i18n/dictionaries";

export type NavLink = { to: string; label: string };

/**
 * Внутренние ссылки на коммерческие страницы — для главной и футера.
 * Только на страницы, которые существуют на этом языке.
 */
export const SERVICE_LINKS: Record<Locale, NavLink[]> = {
  ru: [
    { to: "/ceny-transfer-astana", label: "Цены на трансфер" },
    { to: "/airport", label: "Трансфер из аэропорта NQZ" },
    { to: "/miniven-s-voditelem", label: "Минивэн с водителем" },
    { to: "/arenda-hyundai-staria", label: "Аренда Hyundai Staria" },
    { to: "/mikroavtobus-s-voditelem", label: "Аренда микроавтобуса" },
    { to: "/arenda-avtobusa", label: "Аренда автобуса" },
    { to: "/vip-sedan-s-voditelem", label: "VIP-седан с водителем" },
    { to: "/vnedorozhnik-s-voditelem", label: "Внедорожник с водителем" },
    { to: "/maybach-s-voditelem", label: "Mercedes-Maybach с водителем" },
    { to: "/mercedes-s-class-s-voditelem", label: "Mercedes S-Class с водителем" },
    { to: "/lexus-lx-600-s-voditelem", label: "Lexus LX 600 с водителем" },
    { to: "/land-cruiser-s-voditelem", label: "Land Cruiser с водителем" },
    { to: "/arenda-avto-s-voditelem", label: "Аренда авто с водителем" },
    { to: "/arenda-sprintera", label: "Аренда Mercedes Sprinter" },
    { to: "/mercedes-v-class-s-voditelem", label: "Mercedes V-Class с водителем" },
    { to: "/vstrecha-delegaciy", label: "Встреча делегаций" },
    { to: "/svadebnyy-kortezh", label: "Свадебный кортеж" },
    { to: "/transfer-vokzal-nurly-zhol", label: "Трансфер с вокзала Нурлы Жол" },
  ],
  kz: [
    { to: "/kz/airport", label: "NQZ әуежайынан трансфер" },
    { to: "/kz/services", label: "Барлық қызметтер мен бағалар" },
    { to: "/kz/directions", label: "Бағыттар бойынша трансфер" },
  ],
  en: [
    { to: "/en/airport", label: "Astana airport (NQZ) transfer" },
    { to: "/en/directions", label: "Intercity transfers from Astana" },
    { to: "/en/services", label: "All services & prices" },
  ],
};

export const DIRECTION_LINKS: Record<Locale, NavLink[]> = {
  ru: [
    { to: "/transfer-astana-borovoe", label: "Астана — Боровое" },
    { to: "/transfer-astana-shchuchinsk", label: "Астана — Щучинск" },
    { to: "/transfer-astana-karaganda", label: "Астана — Караганда" },
    { to: "/transfer-astana-temirtau", label: "Астана — Темиртау" },
    { to: "/transfer-astana-kokshetau", label: "Астана — Кокшетау" },
    { to: "/transfer-astana-ekibastuz", label: "Астана — Экибастуз" },
    { to: "/transfer-astana-stepnogorsk", label: "Астана — Степногорск" },
    { to: "/directions", label: "Все направления →" },
  ],
  kz: [
    { to: "/kz/transfer-astana-borovoe", label: "Астана — Бурабай" },
    { to: "/kz/transfer-astana-shchuchinsk", label: "Астана — Щучинск" },
    { to: "/kz/transfer-astana-karaganda", label: "Астана — Қарағанды" },
    { to: "/kz/transfer-astana-temirtau", label: "Астана — Теміртау" },
    { to: "/kz/transfer-astana-kokshetau", label: "Астана — Көкшетау" },
    { to: "/kz/transfer-astana-ekibastuz", label: "Астана — Екібастұз" },
    { to: "/kz/transfer-astana-stepnogorsk", label: "Астана — Степногорск" },
    { to: "/kz/directions", label: "Барлық бағыттар →" },
  ],
  en: [
    { to: "/en/transfer-astana-borovoe", label: "Astana — Borovoe (Burabay)" },
    { to: "/en/transfer-astana-shchuchinsk", label: "Astana — Shchuchinsk" },
    { to: "/en/transfer-astana-karaganda", label: "Astana — Karaganda" },
    { to: "/en/transfer-astana-temirtau", label: "Astana — Temirtau" },
    { to: "/en/transfer-astana-kokshetau", label: "Astana — Kokshetau" },
    { to: "/en/transfer-astana-ekibastuz", label: "Astana — Ekibastuz" },
    { to: "/en/transfer-astana-stepnogorsk", label: "Astana — Stepnogorsk" },
    { to: "/en/directions", label: "All destinations →" },
  ],
};

export const LINKS_TITLE: Record<Locale, { services: string; directions: string }> = {
  ru: { services: "Услуги", directions: "Популярные направления" },
  kz: { services: "Қызметтер", directions: "Танымал бағыттар" },
  en: { services: "Services", directions: "Intercity" },
};
