// Каталог автопарка: весь транспорт, доступный для заказа через Private Jet KZ.
// Hyundai Staria LUXE — основное предложение, идёт первым (featured).
// Цены — по прайсу партнёров (декабрь 2026), за машину с водителем по Астане.
// Модели без цены показываем с текстом «Уточнить у менеджера».
// Число мест — только подтверждённые владельцем значения.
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
import mb223Front from "@/assets/fleet/maybach-w223-front.webp";
import mb223Side from "@/assets/fleet/maybach-w223-side.webp";
import mb223Rear from "@/assets/fleet/maybach-w223-rear.webp";
import mb223Salon from "@/assets/fleet/maybach-w223-salon.webp";
import mb223RearSeat from "@/assets/fleet/maybach-w223-rear-seat.webp";
import mb222Front from "@/assets/fleet/maybach-w222-front.webp";
import mb222Rear from "@/assets/fleet/maybach-w222-rear.webp";
import mb222Salon from "@/assets/fleet/maybach-w222-salon.webp";
import mb222Salon2 from "@/assets/fleet/maybach-w222-salon-2.webp";
import lxFront from "@/assets/fleet/lexus-lx600-front.webp";
import lxRear from "@/assets/fleet/lexus-lx600-rear.webp";
import lxSalon from "@/assets/fleet/lexus-lx600-salon.webp";
import lxRearSeat from "@/assets/fleet/lexus-lx600-rear-seat.webp";
import lc200 from "@/assets/fleet/land-cruiser-200.webp";
import lc200SalonFront from "@/assets/fleet/land-cruiser-200-salon-front.webp";
import lc200Salon from "@/assets/fleet/land-cruiser-200-salon.webp";
import higerSalon from "@/assets/fleet/bus-higer-salon.webp";

type L = Record<Locale, string>;

export type FleetPhoto = { src: string; alt: L; pos?: string };

/** Цена за машину с водителем, ₸: трансфер, 1 час, 12 часов. from — «от» (несколько вариантов модели). */
export type FleetPrice = { transfer: number; hour: number; day: number; from?: boolean };

export type FleetModel = {
  id: string;
  name: string;
  cls: L;
  /** Вместимость — только подтверждённая. */
  seats?: L;
  photos: FleetPhoto[];
  /** Без цены — «Уточнить у менеджера». */
  price?: FleetPrice;
  /** RU-страница модели. */
  page?: string;
  featured?: boolean;
};

/** Модель без фото: строка «Также в автопарке». */
export type FleetMore = { name: string; note?: L; price?: FleetPrice };

export type FleetCategory = {
  id: string;
  title: L;
  intro: L;
  models: FleetModel[];
  /** RU-страница категории (посадочная). */
  page?: string;
  pageLabel?: string;
  more?: FleetMore[];
};

const alt = (name: string, ru: string, kz: string, en: string): L => ({
  ru: `${name} — ${ru}`,
  kz: `${name} — ${kz}`,
  en: `${name} — ${en}`,
});
const ext = (n: string) =>
  alt(n, "аренда с водителем в Астане", "Астанада жүргізушімен", "with driver in Astana");
const sal = (n: string) => alt(n, "салон", "салоны", "interior");
const rear = (n: string) => alt(n, "задний ряд", "артқы қатар", "rear seats");
const upTo = (n: number): L => ({
  ru: `до ${n} пассажиров`,
  kz: `${n} жолаушыға дейін`,
  en: `up to ${n} passengers`,
});
const seatsN = (n: number): L => ({ ru: `${n} мест`, kz: `${n} орын`, en: `${n} seats` });
const range = (a: number, b: number): L => ({
  ru: `${a}–${b} пассажиров`,
  kz: `${a}–${b} жолаушы`,
  en: `${a}–${b} passengers`,
});
const P = (transfer: number, hour: number, day: number, from?: boolean): FleetPrice => ({
  transfer,
  hour,
  day,
  from,
});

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
        seats: upTo(6),
        price: P(25000, 15000, 150000),
        cls: { ru: "VIP-минивэн", kz: "VIP-минивэн", en: "VIP minivan" },
        photos: [
          { src: staria, alt: ext("Hyundai Staria LUXE") },
          { src: stariaSalon, alt: sal("Hyundai Staria LUXE") },
        ],
      },
      {
        id: "v-class",
        name: "Mercedes-Benz V-Class",
        page: "/mercedes-v-class-s-voditelem",
        seats: upTo(6),
        price: P(30000, 20000, 200000),
        cls: { ru: "VIP-минивэн", kz: "VIP-минивэн", en: "VIP minivan" },
        photos: [
          { src: vFront, alt: ext("Mercedes-Benz V-Class"), pos: "center 60%" },
          { src: vRear, alt: ext("Mercedes-Benz V-Class") },
          { src: vSalon, alt: sal("Mercedes-Benz V-Class") },
          { src: vSalon2, alt: sal("Mercedes-Benz V-Class") },
        ],
      },
    ],
    more: [
      { name: "Toyota Granvia", price: P(50000, 30000, 300000) },
      { name: "Mercedes-Benz Viano", price: P(20000, 15000, 150000) },
    ],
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
        id: "maybach-w223",
        name: "Mercedes-Maybach W223",
        page: "/maybach-s-voditelem",
        price: P(100000, 60000, 600000),
        cls: { ru: "Люкс-седан", kz: "Люкс-седан", en: "Luxury sedan" },
        photos: [
          { src: mb223Front, alt: ext("Mercedes-Maybach W223"), pos: "center 65%" },
          { src: maybach, alt: ext("Mercedes-Maybach W223"), pos: "center 60%" },
          { src: mb223Side, alt: ext("Mercedes-Maybach W223") },
          { src: mb223Rear, alt: ext("Mercedes-Maybach W223") },
          { src: mb223RearSeat, alt: rear("Mercedes-Maybach W223") },
          { src: mb223Salon, alt: sal("Mercedes-Maybach W223") },
        ],
      },
      {
        id: "maybach-w222",
        name: "Mercedes-Maybach W222",
        page: "/maybach-s-voditelem",
        price: P(40000, 25000, 250000),
        cls: { ru: "Люкс-седан", kz: "Люкс-седан", en: "Luxury sedan" },
        photos: [
          { src: mb222Front, alt: ext("Mercedes-Maybach W222"), pos: "center 70%" },
          { src: mb222Rear, alt: ext("Mercedes-Maybach W222"), pos: "center 65%" },
          { src: mb222Salon, alt: rear("Mercedes-Maybach W222") },
          { src: mb222Salon2, alt: sal("Mercedes-Maybach W222") },
        ],
      },
      {
        id: "s-class-w223",
        name: "Mercedes-Benz S-Class W223",
        page: "/mercedes-s-class-s-voditelem",
        price: P(60000, 35000, 350000),
        cls: { ru: "Бизнес-седан", kz: "Бизнес-седан", en: "Executive sedan" },
        photos: [
          { src: s223, alt: ext("Mercedes-Benz S-Class W223") },
          { src: s223Salon, alt: sal("Mercedes-Benz S-Class W223") },
          { src: s223Rear, alt: ext("Mercedes-Benz S-Class W223") },
        ],
      },
    ],
    more: [
      {
        name: "Mercedes-Benz S-Class W222",
        note: {
          ru: "2 пассажира сзади + 1 впереди",
          kz: "артта 2 жолаушы + алдында 1",
          en: "2 rear passengers + 1 front",
        },
        price: P(30000, 17000, 170000),
      },
      {
        name: "Toyota Camry 80",
        note: { ru: "бизнес-класс", kz: "бизнес-класс", en: "business class" },
        price: P(13000, 8000, 80000),
      },
      {
        name: "Toyota Camry 75",
        note: { ru: "бизнес-класс", kz: "бизнес-класс", en: "business class" },
        price: P(10000, 7000, 70000),
      },
    ],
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
        id: "lexus-lx600",
        name: "Lexus LX 600",
        page: "/lexus-lx-600-s-voditelem",
        seats: range(5, 7),
        price: P(50000, 30000, 300000),
        cls: { ru: "Внедорожник", kz: "Жол талғамайтын", en: "SUV" },
        photos: [
          { src: lxFront, alt: ext("Lexus LX 600"), pos: "center 75%" },
          { src: lxRear, alt: ext("Lexus LX 600"), pos: "center 65%" },
          { src: lxRearSeat, alt: rear("Lexus LX 600") },
          { src: lxSalon, alt: sal("Lexus LX 600") },
        ],
      },
      {
        id: "land-cruiser-300",
        name: "Toyota Land Cruiser 300",
        page: "/land-cruiser-s-voditelem",
        price: P(50000, 25000, 250000),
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
        seats: upTo(6),
        price: P(50000, 28000, 280000),
        cls: { ru: "Внедорожник", kz: "Жол талғамайтын", en: "SUV" },
        photos: [
          { src: tahoe, alt: ext("Chevrolet Tahoe") },
          { src: tahoeRear, alt: ext("Chevrolet Tahoe") },
          { src: tahoeSalon, alt: sal("Chevrolet Tahoe") },
        ],
      },
      {
        id: "land-cruiser-200",
        name: "Toyota Land Cruiser 200",
        page: "/land-cruiser-s-voditelem",
        seats: range(5, 7),
        price: P(35000, 20000, 200000),
        cls: { ru: "Внедорожник", kz: "Жол талғамайтын", en: "SUV" },
        photos: [
          { src: lc200, alt: ext("Toyota Land Cruiser 200") },
          { src: lc200Salon, alt: rear("Toyota Land Cruiser 200") },
          { src: lc200SalonFront, alt: sal("Toyota Land Cruiser 200") },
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
        name: "Mercedes-Benz Sprinter VIP",
        page: "/arenda-sprintera",
        seats: { ru: "от 8 до 20 мест", kz: "8-ден 20 орынға дейін", en: "8 to 20 seats" },
        price: P(25000, 15000, 150000, true),
        cls: { ru: "VIP-микроавтобус", kz: "VIP шағын автобус", en: "VIP minibus" },
        photos: [
          { src: sprinter, alt: ext("Mercedes-Benz Sprinter") },
          { src: sprinterSalon, alt: sal("Mercedes-Benz Sprinter") },
          { src: sprinterSalon2, alt: sal("Mercedes-Benz Sprinter") },
        ],
      },
    ],
    more: [
      { name: "Mercedes-Benz Sprinter VIP", note: seatsN(8), price: P(40000, 25000, 250000) },
      { name: "Mercedes-Benz Sprinter VIP", note: seatsN(14), price: P(30000, 20000, 200000) },
      {
        name: "Mercedes-Benz Sprinter NEW",
        note: { ru: "белый", kz: "ақ", en: "white" },
        price: P(25000, 15000, 150000),
      },
      { name: "Toyota Hiace", note: upTo(14), price: P(20000, 10000, 100000) },
      { name: "Toyota Hiace NEW", note: seatsN(12), price: P(25000, 15000, 150000) },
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
    models: [
      {
        id: "higer",
        name: "Higer",
        price: P(45000, 18000, 180000),
        cls: { ru: "Туристический автобус", kz: "Туристік автобус", en: "Tour coach" },
        photos: [{ src: higerSalon, alt: sal("Higer") }],
      },
    ],
    more: [{ name: "Yutong", price: P(40000, 16000, 160000) }],
  },
];

export const fmtPrice = (n: number) =>
  `${n.toLocaleString("ru-RU").replace(/\s/g, "\u00a0")}\u00a0₸`;

/** Все модели с фото: id → модель (для страниц моделей). */
export function fleetModel(id: string): FleetModel | undefined {
  for (const c of FLEET_CATEGORIES) {
    const m = c.models.find((x) => x.id === id);
    if (m) return m;
  }
  return undefined;
}

export const FLEET_UI = {
  ru: {
    eyebrow: "Весь автопарк",
    h2: "Автопарк Private Jet KZ: минивэны, седаны, внедорожники и автобусы",
    sub: "Hyundai Staria LUXE — наше основное предложение. Для особых задач подберём VIP-седан, внедорожник, микроавтобус или автобус — все с профессиональным водителем.",
    main: "Основной автомобиль",
    transfer: "Трансфер",
    hour: "1 час",
    day: "12 часов",
    from: "от",
    noPrice: "Стоимость — уточните у менеджера",
    ask: "Уточнить у менеджера",
    order: "Заказать",
    details: "Подробнее о модели →",
    more: "Также в автопарке:",
    note: "Цены за машину с водителем по Астане. Межгород и выезд за город — уточните у менеджера.",
    wa: (m: string) => `Здравствуйте! Хочу заказать ${m}. Дата: , маршрут: `,
  },
  kz: {
    eyebrow: "Барлық автопарк",
    h2: "Private Jet KZ автопаркі: минивэндер, седандар, жол талғамайтын көліктер және автобустар",
    sub: "Hyundai Staria LUXE — біздің негізгі ұсынысымыз. Ерекше міндеттерге VIP-седан, жол талғамайтын көлік, шағын автобус немесе автобус таңдаймыз — бәрі кәсіби жүргізушімен.",
    main: "Негізгі көлік",
    transfer: "Трансфер",
    hour: "1 сағат",
    day: "12 сағат",
    from: "бастап",
    noPrice: "Бағасын менеджерден нақтылаңыз",
    ask: "Менеджерден нақтылау",
    order: "Тапсырыс беру",
    details: "Толығырақ →",
    more: "Автопаркте тағы:",
    note: "Бағалар Астана бойынша жүргізушісі бар көлік үшін. Қалааралық және қала сыртына сапарды менеджерден нақтылаңыз.",
    wa: (m: string) => `Сәлеметсіз бе! ${m} тапсырыс бергім келеді. Күні: , бағыты: `,
  },
  en: {
    eyebrow: "Full fleet",
    h2: "Private Jet KZ fleet: minivans, sedans, SUVs and coaches",
    sub: "Hyundai Staria LUXE is our main offer. For special needs we provide a VIP sedan, SUV, minibus or coach — always with a professional driver.",
    main: "Main vehicle",
    transfer: "Transfer",
    hour: "1 hour",
    day: "12 hours",
    from: "from",
    noPrice: "Price: ask our manager",
    ask: "Ask our manager",
    order: "Book",
    details: "More about this car →",
    more: "Also in the fleet:",
    note: "Prices per car with driver within Astana. For intercity and out-of-town trips, ask our manager.",
    wa: (m: string) => `Hello! I'd like to book a ${m}. Date: , route: `,
  },
} as const;
