// Каталог автопарка: весь транспорт, доступный для заказа через Private Jet KZ.
// Hyundai Staria LUXE — основное предложение, идёт первым (featured).
// У остальных моделей цена «по запросу»; seats — только подтверждённые владельцем значения.
import type { Locale } from "@/i18n/dictionaries";
import staria from "@/assets/staria-front-headlights.webp";
import stariaSalon from "@/assets/staria-interior-captain.webp";
import vFront from "@/assets/fleet/v-class-front.webp";
import vRear from "@/assets/fleet/v-class-rear.webp";
import vSalon from "@/assets/fleet/v-class-salon.webp";
import vSalon2 from "@/assets/fleet/v-class-salon-2.webp";
import sprinter from "@/assets/fleet/sprinter.webp";
import sprinterSalon from "@/assets/fleet/sprinter-salon.webp";
import sprinterSalon2 from "@/assets/fleet/sprinter-salon-2.webp";
import s223 from "@/assets/fleet/s-class-w223.webp";
import s223Salon from "@/assets/fleet/s-class-w223-salon.webp";
import s223Rear from "@/assets/fleet/s-class-w223-rear.webp";
import maybach from "@/assets/fleet/maybach.webp";
import maybachDoor from "@/assets/fleet/maybach-door.webp";
import lc300 from "@/assets/fleet/land-cruiser-300.webp";
import lc300Side from "@/assets/fleet/land-cruiser-300-side.webp";
import lc300Salon from "@/assets/fleet/land-cruiser-300-salon.webp";
import tahoe from "@/assets/fleet/tahoe.webp";
import tahoeRear from "@/assets/fleet/tahoe-rear.webp";
import tahoeSalon from "@/assets/fleet/tahoe-salon.webp";
import palisade from "@/assets/fleet/palisade.webp";
import palisadeRear from "@/assets/fleet/palisade-rear.webp";
import palisadeSalon from "@/assets/fleet/palisade-salon.webp";
import palisadeSalon2 from "@/assets/fleet/palisade-salon-2.webp";

type L = Record<Locale, string>;

export type FleetPhoto = { src: string; alt: L; pos?: string };

export type FleetModel = {
  id: string;
  name: string;
  cls: L;
  /** Пассажирских мест — только подтверждённое число. */
  seats?: number;
  photos: FleetPhoto[];
  featured?: boolean;
};

export type FleetCategory = {
  id: string;
  title: L;
  intro: L;
  models: FleetModel[];
  /** RU-страница категории (посадочная). */
  page?: string;
  pageLabel?: string;
  /** Модели без фото: показываем строкой «Также по запросу». */
  more?: string[];
};

const alt = (name: string, ru: string, kz: string, en: string): L => ({
  ru: `${name} — ${ru}`,
  kz: `${name} — ${kz}`,
  en: `${name} — ${en}`,
});
const ext = (n: string) =>
  alt(n, "аренда с водителем в Астане", "Астанада жүргізушімен", "with driver in Astana");
const sal = (n: string) => alt(n, "салон", "салоны", "interior");

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: "minivans",
    title: { ru: "VIP-минивэны", kz: "VIP-минивэндер", en: "VIP minivans" },
    intro: {
      ru: "Для семьи, делегации и трансфера с багажом: капитанские кресла и просторный салон.",
      kz: "Отбасы, делегация және жүкпен трансфер үшін: капитан креслолары және кең салон.",
      en: "For families, delegations and transfers with luggage: captain's seats and a spacious cabin.",
    },
    models: [
      {
        id: "staria",
        name: "Hyundai Staria LUXE",
        featured: true,
        seats: 6,
        cls: { ru: "VIP-минивэн", kz: "VIP-минивэн", en: "VIP minivan" },
        photos: [
          { src: staria, alt: ext("Hyundai Staria LUXE") },
          { src: stariaSalon, alt: sal("Hyundai Staria LUXE") },
        ],
      },
      {
        id: "v-class",
        name: "Mercedes-Benz V-Class",
        cls: { ru: "VIP-минивэн", kz: "VIP-минивэн", en: "VIP minivan" },
        photos: [
          { src: vRear, alt: ext("Mercedes-Benz V-Class") },
          { src: vFront, alt: ext("Mercedes-Benz V-Class"), pos: "center 60%" },
          { src: vSalon, alt: sal("Mercedes-Benz V-Class") },
          { src: vSalon2, alt: sal("Mercedes-Benz V-Class") },
        ],
      },
    ],
    more: ["Toyota Hiace"],
  },
  {
    id: "sedans",
    page: "/vip-sedan-s-voditelem",
    pageLabel: "VIP-седан с водителем",
    title: { ru: "VIP-седаны", kz: "VIP-седандар", en: "VIP sedans" },
    intro: {
      ru: "Представительский класс для встречи первых лиц, деловых поездок и торжеств.",
      kz: "Бірінші тұлғаларды қарсы алу, іссапар және салтанатты шаралар үшін өкілдік класс.",
      en: "Executive class for VIP guests, business trips and celebrations.",
    },
    models: [
      {
        id: "maybach",
        name: "Mercedes-Maybach",
        cls: { ru: "Люкс-седан", kz: "Люкс-седан", en: "Luxury sedan" },
        photos: [
          { src: maybach, alt: ext("Mercedes-Maybach"), pos: "center 60%" },
          { src: maybachDoor, alt: sal("Mercedes-Maybach") },
        ],
      },
      {
        id: "s-class-w223",
        name: "Mercedes-Benz S-Class W223",
        cls: { ru: "Бизнес-седан", kz: "Бизнес-седан", en: "Executive sedan" },
        photos: [
          { src: s223, alt: ext("Mercedes-Benz S-Class W223") },
          { src: s223Salon, alt: sal("Mercedes-Benz S-Class W223") },
          { src: s223Rear, alt: ext("Mercedes-Benz S-Class W223") },
        ],
      },
    ],
    more: ["Mercedes-Benz S-Class W222"],
  },
  {
    id: "suv",
    page: "/vnedorozhnik-s-voditelem",
    pageLabel: "Внедорожник с водителем",
    title: { ru: "Внедорожники", kz: "Жол талғамайтын көліктер", en: "SUVs" },
    intro: {
      ru: "Высокая посадка и полный привод — для зимы, загородных поездок и кортежей.",
      kz: "Биік отырғызу және толық жетек — қыс, қала сыртына сапар және кортеж үшін.",
      en: "High seating and all-wheel drive for winter, out-of-town trips and motorcades.",
    },
    models: [
      {
        id: "land-cruiser-300",
        name: "Toyota Land Cruiser 300",
        cls: { ru: "Внедорожник", kz: "Жол талғамайтын", en: "SUV" },
        photos: [
          { src: lc300, alt: ext("Toyota Land Cruiser 300"), pos: "center 70%" },
          { src: lc300Side, alt: ext("Toyota Land Cruiser 300"), pos: "center 60%" },
          { src: lc300Salon, alt: sal("Toyota Land Cruiser 300") },
        ],
      },
      {
        id: "tahoe",
        name: "Chevrolet Tahoe",
        cls: { ru: "Внедорожник", kz: "Жол талғамайтын", en: "SUV" },
        photos: [
          { src: tahoe, alt: ext("Chevrolet Tahoe") },
          { src: tahoeRear, alt: ext("Chevrolet Tahoe") },
          { src: tahoeSalon, alt: sal("Chevrolet Tahoe") },
        ],
      },
      {
        id: "palisade",
        name: "Hyundai Palisade",
        cls: { ru: "Кроссовер", kz: "Кроссовер", en: "Crossover SUV" },
        photos: [
          { src: palisade, alt: ext("Hyundai Palisade") },
          { src: palisadeRear, alt: ext("Hyundai Palisade") },
          { src: palisadeSalon, alt: sal("Hyundai Palisade") },
          { src: palisadeSalon2, alt: sal("Hyundai Palisade") },
        ],
      },
    ],
    more: ["Toyota Land Cruiser 200", "Lexus LX 600"],
  },
  {
    id: "minibus",
    page: "/mikroavtobus-s-voditelem",
    pageLabel: "Аренда микроавтобуса с водителем",
    title: { ru: "Микроавтобусы", kz: "Шағын автобустар", en: "Minibuses" },
    intro: {
      ru: "Для групп, корпоративных выездов и свадеб: вся группа в одной машине.",
      kz: "Топтар, корпоративтік сапарлар мен тойлар үшін: бүкіл топ бір көлікте.",
      en: "For groups, corporate trips and weddings: the whole group in one vehicle.",
    },
    models: [
      {
        id: "sprinter",
        name: "Mercedes-Benz Sprinter",
        cls: { ru: "VIP-микроавтобус", kz: "VIP шағын автобус", en: "VIP minibus" },
        photos: [
          { src: sprinter, alt: ext("Mercedes-Benz Sprinter") },
          { src: sprinterSalon, alt: sal("Mercedes-Benz Sprinter") },
          { src: sprinterSalon2, alt: sal("Mercedes-Benz Sprinter") },
        ],
      },
    ],
  },
  {
    id: "buses",
    page: "/arenda-avtobusa",
    pageLabel: "Аренда автобуса с водителем",
    title: { ru: "Автобусы", kz: "Автобустар", en: "Coaches" },
    intro: {
      ru: "Туристические и междугородние автобусы вместимостью до 50 пассажиров — для конференций, туров и выездов в регионы.",
      kz: "Сыйымдылығы 50 жолаушыға дейінгі туристік және қалааралық автобустар — конференциялар, турлар мен өңірлерге сапарлар үшін.",
      en: "Tour and intercity coaches for up to 50 passengers — for conferences, tours and regional trips.",
    },
    models: [],
    more: ["Туристические автобусы", "Междугородние автобусы", "Автобусы до 50 мест"],
  },
];

export const FLEET_UI = {
  ru: {
    eyebrow: "Весь автопарк",
    h2: "Автопарк Private Jet KZ: минивэны, седаны, внедорожники и автобусы",
    sub: "Hyundai Staria LUXE — наше основное предложение. Для особых задач подберём VIP-седан, внедорожник, микроавтобус или автобус — все с профессиональным водителем.",
    main: "Основной автомобиль",
    seats: (n: number) => `до ${n} пассажиров`,
    price: "Стоимость по запросу",
    stariaPrice: "от 25 000 ₸ · трансфер",
    ask: "Уточнить стоимость",
    order: "Заказать",
    more: "Также по запросу:",
    wa: (m: string) => `Здравствуйте! Хочу заказать ${m}. Дата: , маршрут: `,
  },
  kz: {
    eyebrow: "Барлық автопарк",
    h2: "Private Jet KZ автопаркі: минивэндер, седандар, жол талғамайтын көліктер және автобустар",
    sub: "Hyundai Staria LUXE — біздің негізгі ұсынысымыз. Ерекше міндеттерге VIP-седан, жол талғамайтын көлік, шағын автобус немесе автобус таңдаймыз — бәрі кәсіби жүргізушімен.",
    main: "Негізгі көлік",
    seats: (n: number) => `${n} жолаушыға дейін`,
    price: "Бағасы сұрау бойынша",
    stariaPrice: "25 000 ₸ бастап · трансфер",
    ask: "Бағасын білу",
    order: "Тапсырыс беру",
    more: "Сондай-ақ сұрау бойынша:",
    wa: (m: string) => `Сәлеметсіз бе! ${m} тапсырыс бергім келеді. Күні: , бағыты: `,
  },
  en: {
    eyebrow: "Full fleet",
    h2: "Private Jet KZ fleet: minivans, sedans, SUVs and coaches",
    sub: "Hyundai Staria LUXE is our main offer. For special needs we provide a VIP sedan, SUV, minibus or coach — always with a professional driver.",
    main: "Main vehicle",
    seats: (n: number) => `up to ${n} passengers`,
    price: "Price on request",
    stariaPrice: "from 25,000 ₸ · transfer",
    ask: "Ask for price",
    order: "Book",
    more: "Also on request:",
    wa: (m: string) => `Hello! I'd like to book a ${m}. Date: , route: `,
  },
} as const;

/** Подписи строки «Также по запросу» для автобусов на KZ/EN. */
export const MORE_I18N: Record<string, { kz: string; en: string }> = {
  "Туристические автобусы": { kz: "Туристік автобустар", en: "Tour coaches" },
  "Междугородние автобусы": { kz: "Қалааралық автобустар", en: "Intercity coaches" },
  "Автобусы до 50 мест": { kz: "50 орынға дейінгі автобустар", en: "Coaches up to 50 seats" },
};

/** Вместимость моделей из строки «Также по запросу» (подтверждено владельцем 27.12.2026). */
export const MORE_NOTE: Record<string, { ru: string; kz: string; en: string }> = {
  "Toyota Hiace": {
    ru: "до 14 пассажиров",
    kz: "14 жолаушыға дейін",
    en: "up to 14 passengers",
  },
  "Mercedes-Benz S-Class W222": {
    ru: "2 пассажира сзади + 1 впереди",
    kz: "артта 2 жолаушы + алдында 1",
    en: "2 rear passengers + 1 front",
  },
  "Toyota Land Cruiser 200": { ru: "5–7 пассажиров", kz: "5–7 жолаушы", en: "5–7 passengers" },
  "Lexus LX 600": { ru: "5–7 пассажиров", kz: "5–7 жолаушы", en: "5–7 passengers" },
};
