import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-side-open.webp";
import { DIRECTIONS } from "@/content/directions";
import { fmtKzt, getDirectionText, KM_RATE } from "@/content/directions-i18n";

// Таблица считается из тех же данных, что и страницы направлений, —
// цены в статье не разойдутся с ценами на сайте.
const sorted = [...DIRECTIONS].sort((a, b) => a.km - b.km);
const EN_CITY: Record<string, string> = { borovoe: "Borovoe (Burabay)" };
function enCity(slug: string): string {
  const k = slug.replace("transfer-astana-", "");
  return EN_CITY[k] ?? k.charAt(0).toUpperCase() + k.slice(1);
}

function rows(locale: "ru" | "kz" | "en", price: (n: string) => string): string[][] {
  return sorted.map((d) => {
    const sum = price(fmtKzt(d.km * KM_RATE));
    if (locale === "en") return [enCity(d.slug), `~${d.km} km`, sum];
    const tx = getDirectionText(d, locale);
    return [tx.city, `~${d.km} км`, tx.duration, sum];
  });
}

export const taksiAstanaMezhgorod: Post = {
  slug: "taksi-astana-mezhgorod",
  date: "2026-12-07",
  updated: "2026-12-07",
  image: cover,
  imageWidth: 1536,
  imageHeight: 1024,
  minutes: 6,
  related: [
    "indriver-astana-kokshetau",
    "indriver-astana-borovoe",
    "indriver-astana-karaganda",
    "transfer-astana-kokshetau",
    "transfer-astana-omsk-granica",
  ],
  service: "services",
  orderSlugs: [
    "transfer-astana-karaganda",
    "transfer-astana-kokshetau",
    "transfer-astana-petropavlovsk",
    "transfer-astana-kostanay",
    "transfer-astana-pavlodar",
  ],
  t: {
    ru: {
      title: "Такси или VIP-трансфер из Астаны по межгороду: цены в 14 городов",
      tldr: `Межгородний трансфер из Астаны на Hyundai Staria LUXE считается по тарифу ${KM_RATE} ₸/км за машину до 6 человек. Топливо, платные трассы, вода и Wi-Fi включены, цена фиксируется заранее. Ниже — таблица расстояний, времени в пути и ориентировочных цен до Караганды, Кокшетау, Павлодара, Петропавловска, Костаная, Омска и других городов.`,
      description:
        "Сколько стоит такси или трансфер из Астаны в другой город: Караганда, Кокшетау, Петропавловск, Костанай, Павлодар, Омск. Расстояния, время в пути и цены.",
      body: [
        {
          type: "p",
          text: "Междугороднее такси из Астаны можно найти в приложениях, на досках объявлений или у частных водителей. Это вариант для тех, кому важна только цена: машина — какая приедет, в салоне могут быть попутчики, а обратный рейс придётся искать заново. Наш формат — для тех, кто ценит комфорт и время: единый автопарк идентичных Hyundai Staria LUXE, фиксированная цена за машину и водитель в деловом стиле, который везёт от двери до двери.",
        },
        { type: "h2", text: "Цены на трансфер из Астаны в другие города" },
        {
          type: "table",
          head: ["Город", "Расстояние", "В пути", "В одну сторону, за машину"],
          rows: rows("ru", (n) => `от ~${n} ₸`),
        },
        {
          type: "p",
          text: `Расчёт по тарифу ${KM_RATE} ₸/км и примерному расстоянию по трассе. Туда-обратно — вдвое больше километров; вариант с ожиданием на месте уточняйте в WhatsApp. Точную сумму называем при бронировании, и в пути она не меняется.`,
        },
        { type: "h2", text: "Что входит в цену" },
        {
          type: "ul",
          items: [
            "Подача к вашему адресу в Астане или встреча в аэропорту с табличкой",
            "Топливо и оплата платных участков трассы",
            "Вода, Wi-Fi и зарядка в салоне",
            "Остановки по пути — кафе, заправка, фото",
            "Помощь с багажом и высадка у входа",
            "Детское кресло или бустер — бесплатно",
          ],
        },
        { type: "h2", text: "Чем VIP-трансфер отличается от междугороднего такси" },
        {
          type: "ul",
          items: [
            "Машина только для вас: без попутчиков и подсадок по дороге",
            "Каждый пассажир — в отдельном капитанском кожаном кресле с оттоманкой, а не втроём на заднем диване",
            "Тонировка со шторками и тишина в салоне: можно работать, говорить по телефону или спать",
            "Водитель в деловом стиле, который помогает с багажом и знает трассу",
            "Подача к подъезду или встреча в аэропорту с табличкой, высадка у входа в отель или офис",
            "Цена фиксируется заранее и не меняется в пути",
          ],
        },
        { type: "h2", text: "Международные направления" },
        {
          type: "p",
          text: "Возим также в Россию: Омск, Челябинск, Магнитогорск, Барнаул. Это долгая дорога с пересечением границы — водитель знает пункты пропуска, а время в пути с учётом границы называем заранее. Паспорта и документы для въезда — на стороне пассажиров.",
        },
        { type: "h2", text: "Как заказать" },
        {
          type: "p",
          text: "Напишите в WhatsApp город, дату, время и число пассажиров. Подтвердим машину и сумму за несколько минут. На выходные и праздники лучше бронировать за 1–2 дня.",
        },
      ],
      faq: [
        {
          q: "Сколько стоит такси из Астаны в другой город?",
          a: `У нас — ${KM_RATE} ₸ за километр за всю машину до 6 человек. Например, Караганда — от ~110 000 ₸, Кокшетау — от ~135 000 ₸ в одну сторону. Топливо и платные трассы включены.`,
        },
        {
          q: "Цена за человека или за машину?",
          a: "За машину. В ней до 6 пассажиров с багажом.",
        },
        {
          q: "Можно ли вернуться тем же водителем?",
          a: "Да, обратный рейс или ожидание на месте согласуем сразу при бронировании.",
        },
        {
          q: "Работаете ночью?",
          a: "Да, круглосуточно и без доплаты за ночное время.",
        },
      ],
    },
    kz: {
      title: "Астанадан қалааралық такси: 14 қалаға трансфер бағасы",
      tldr: `Астанадан қалааралық трансфер Hyundai Staria LUXE-те 6 адамға дейінгі көлікке ${KM_RATE} ₸/км тарифімен есептеледі. Жанармай, ақылы жолдар, су мен Wi-Fi бағаға кіреді, баға алдын ала бекітіледі.`,
      description:
        "Астанадан басқа қалаға такси немесе трансфер қанша тұрады: Қарағанды, Көкшетау, Петропавл, Қостанай, Павлодар. Қашықтық, жол уақыты және баға.",
      body: [
        {
          type: "p",
          text: "Бізде бірдей Hyundai Staria LUXE бірыңғай автопаркі, көлікке тіркелген баға және есіктен есікке дейін жеткізетін жүргізуші бар.",
        },
        {
          type: "table",
          head: ["Қала", "Қашықтық", "Жолда", "Бір бағытқа, көлікке"],
          rows: rows("kz", (n) => `~${n} ₸-ден`),
        },
        {
          type: "ul",
          items: [
            "Жанармай мен ақылы жол учаскелерінің ақысы",
            "Су, Wi-Fi және қуаттандыру",
            "Жолда аялдамалар",
            "Балалар креслосы тегін",
          ],
        },
      ],
      faq: [
        {
          q: "Баға адамға ма, көлікке ме?",
          a: "Көлікке. Оған багажымен 6 жолаушыға дейін сыяды.",
        },
      ],
    },
    en: {
      title: "Intercity Taxi from Astana: Transfer Prices to 14 Cities",
      tldr: `Intercity transfers from Astana in a Hyundai Staria LUXE are charged at ${KM_RATE} ₸/km per car for up to 6 people. Fuel, tolls, water and Wi-Fi are included and the price is fixed in advance.`,
      description:
        "How much a taxi or private transfer from Astana to another city costs: Karaganda, Kokshetau, Petropavlovsk, Kostanay, Pavlodar, Omsk. Distances and prices.",
      body: [
        {
          type: "p",
          text: "We run a unified fleet of identical Hyundai Staria LUXE vans, with a fixed price per car and a driver who takes you door to door.",
        },
        {
          type: "table",
          head: ["City", "Distance", "One way, per car"],
          rows: rows("en", (n) => `from ~${n} ₸`),
        },
        {
          type: "ul",
          items: [
            "Fuel and toll road fees included",
            "Water, Wi-Fi and charging on board",
            "Stops along the way",
            "Free child seats",
          ],
        },
      ],
      faq: [
        {
          q: "Is the price per person or per car?",
          a: "Per car, for up to 6 passengers with luggage.",
        },
      ],
    },
  },
};
