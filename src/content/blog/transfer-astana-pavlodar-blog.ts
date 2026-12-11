import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-steppe-wide.webp";
import { dirFacts } from "@/content/direction-facts";

const f = dirFacts("pavlodar");

export const transferAstanaPavlodarBlog: Post = {
  slug: "transfer-astana-pavlodar-rasstoyanie-cena",
  date: "2026-12-07",
  updated: "2026-12-11",
  image: cover,
  imageWidth: 750,
  imageHeight: 1333,
  minutes: 5,
  related: [
    "taksi-astana-mezhgorod",
    "astana-ekibastuz-bayanaul",
    "mezhgorod-odna-storona-ili-arenda-na-den",
  ],
  service: "services",
  orderSlugs: ["transfer-astana-pavlodar", "transfer-astana-ekibastuz"],
  t: {
    ru: {
      title: `Астана — Павлодар: расстояние ${f.km} км, сколько ехать и как доехать`,
      tldr: `От Астаны до Павлодара около ${f.km} км и ${f.duration} пути по трассе на восток через Экибастуз. VIP-трансфер на Hyundai Staria LUXE — от ~${f.oneWay} ₸ за машину до 6 человек в одну сторону, топливо и платные участки трассы включены, цена фиксируется заранее.`,
      description: `Расстояние Астана — Павлодар ~${f.km} км через Экибастуз, ${f.duration} на машине. Поезд, автобус или трансфер с водителем от ${f.oneWay} ₸ за машину.`,
      body: [
        {
          type: "table",
          head: [`Коротко о дороге`, `Астана — Павлодар`],
          rows: [
            [`Расстояние по трассе`, `~${f.km} км`],
            [`Время в пути на машине`, `${f.duration}`],
            [`Маршрут`, `трасса на восток через Экибастуз`],
            [`Платные участки`, `если есть на маршруте — оплата уже в цене трансфера`],
            [`Трансфер в одну сторону`, `от ${f.oneWay} ₸ за машину до 6 человек`],
          ],
        },
        {
          type: "p",
          text: "В Павлодар из Астаны едут в командировки на предприятия области, к семье, на отдых в Баянаул. Поезд и автобус привязаны к расписанию и вокзалам, а на машине с водителем вы выезжаете от двери в удобное время и приезжаете прямо по адресу.",
        },
        { type: "h2", text: "Маршрут и время в пути" },
        {
          type: "p",
          text: `Дорога идёт по республиканской трассе на восток через Экибастуз. Расстояние около ${f.km} км, в обычных условиях ${f.duration} в одну сторону. Зимой в метель и гололёд закладывайте запас времени — водитель выбирает безопасный темп.`,
        },
        {
          type: "p",
          text: "По пути удобно сделать одну-две остановки — на кофе, обед или заправку. Если у вас встреча в Экибастузе, заедем туда в рамках той же поездки.",
        },
        { type: "h2", text: "Сколько стоит трансфер Астана — Павлодар" },
        {
          type: "table",
          head: ["Вариант", "Расстояние", "Цена за машину"],
          rows: [
            ["В одну сторону", `~${f.km} км`, `от ~${f.oneWay} ₸`],
            ["Туда и обратно в разные дни", `~${f.km * 2} км`, `от ~${f.roundTrip} ₸`],
            ["Аренда на день с выездом", `~${f.km * 2} км`, `150 000 ₸ + ~${f.dayTripKm} ₸ пробег`],
          ],
        },
        {
          type: "p",
          text: "Трансфер в одну сторону считается по тарифу 500 ₸/км. Если нужно съездить и вернуться в тот же день, подойдёт аренда на 12 часов — 150 000 ₸ плюс междугородний пробег 200 ₸/км в обе стороны. Многодневная поездка оплачивается за каждый день. Топливо, платные участки трассы, вода и Wi-Fi уже в цене.",
        },
        { type: "h2", text: "Кому подходит" },
        {
          type: "ul",
          items: [
            "Командировки: встречи в Павлодаре и Экибастузе за одну поездку",
            "Гости, которые прилетели в Астану и едут дальше — встреча в аэропорту с табличкой",
            "Семьи с детьми и багажом: одна просторная машина до 6 человек",
            "Руководители, которым нужно работать в дороге: Wi-Fi, тишина, шторки",
          ],
        },
        { type: "h2", text: `Поезд, автобус, такси или трансфер` },
        {
          type: "p",
          text: `До Павлодара из Астаны ходят поезда и междугородние автобусы. Время в пути и цены зависят от рейса и сезона — сверяйте их на [официальном сайте продажи билетов КТЖ](https://bilet.railways.kz) и в расписании автовокзала. От вокзала до адреса придётся добираться отдельно.`,
        },
        {
          type: "p",
          text: `Такси из приложения на межгород — цена договорная, машину и водителя заранее не знаете. Трансфер на Hyundai Staria LUXE едет ${f.duration} от двери до двери: подача к вашему адресу в Астане, остановки по пути, помощь с багажом.`,
        },
        {
          type: "p",
          text: `Цена и заказ — на странице [трансфер Астана — Павлодар](/transfer-astana-pavlodar): в одну сторону от ${f.oneWay} ₸ за всю машину, топливо и платные участки включены.`,
        },
        { type: "h2", text: "Как заказать" },
        {
          type: "p",
          text: "Напишите в WhatsApp дату, время, адрес в Астане и адрес в Павлодаре. Если нужны остановки или обратный рейс, скажите сразу — посчитаем весь маршрут. Сумму фиксируем при бронировании, в дороге она не меняется.",
        },
      ],
      faq: [
        {
          q: "Сколько стоит трансфер из Астаны в Павлодар?",
          a: `От ~${f.oneWay} ₸ за машину до 6 человек в одну сторону. Топливо и платные участки трассы включены.`,
        },
        {
          q: "Сколько ехать от Астаны до Павлодара?",
          a: `Около ${f.km} км, обычно ${f.duration}.`,
        },
        {
          q: "Можно съездить в Павлодар и вернуться в тот же день?",
          a: "Да. Для этого удобна аренда на день: 150 000 ₸ за 12 часов плюс 200 ₸/км в обе стороны. Машина и водитель с вами весь день.",
        },
        {
          q: "Можно заехать в Экибастуз?",
          a: "Да, Экибастуз на этой трассе. Назовите все точки при заказе.",
        },
      ],
    },
    kz: {
      title: `Астана — Павлодар: қашықтығы ${f.km} км, жол уақыты және баға`,
      tldr: `Астанадан Павлодарға дейін шамамен ${f.km} км, Екібастұз арқылы жолда ${f.durationKz}. Hyundai Staria LUXE-тегі VIP трансфер — 6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден, жанармай мен ақылы жол бағаға кіреді.`,
      description: `Астана — Павлодар ~${f.km} км Екібастұз арқылы, көлікпен ${f.durationKz}. Пойыз, автобус немесе жүргізушімен трансфер ~${f.oneWay} ₸-ден.`,
      body: [
        {
          type: "table",
          head: [`Жол туралы қысқаша`, `Астана — Павлодар`],
          rows: [
            [`Трасса бойынша қашықтық`, `~${f.km} км`],
            [`Көлікпен жол уақыты`, `${f.durationKz}`],
            [`Маршрут`, `шығысқа, Екібастұз арқылы`],
            [`Ақылы учаскелер`, `маршрутта болса — трансфер бағасына кіреді`],
            [`Бір бағытқа трансфер`, `~${f.oneWay} ₸-ден, 6 адамға дейінгі көлікке`],
          ],
        },
        {
          type: "p",
          text: `Жол шығысқа қарай Екібастұз арқылы өтеді, шамамен ${f.km} км, жолда ${f.durationKz}. Жолда тоқтаулар сұрауыңыз бойынша.`,
        },
        {
          type: "table",
          head: ["Нұсқа", "Қашықтық", "Көлікке баға"],
          rows: [
            ["Бір бағытқа", `~${f.km} км`, `~${f.oneWay} ₸-ден`],
            ["Барып-қайту", `~${f.km * 2} км`, `~${f.roundTrip} ₸-ден`],
            ["Бір күнге жалға алу", `~${f.km * 2} км`, `150 000 ₸ + ~${f.dayTripKm} ₸`],
          ],
        },
        {
          type: "ul",
          items: [
            "Бір бағытқа — 500 ₸/км",
            "Бір күнге жалға алу — 12 сағатқа 150 000 ₸ + екі бағытта 200 ₸/км",
            "Жанармай, ақылы жол, су және Wi-Fi бағаға кіреді",
          ],
        },
        { type: "h2", text: `Пойыз, автобус, такси немесе трансфер` },
        {
          type: "p",
          text: `Астанадан Павлодар бағытына пойыздар мен қалааралық автобустар қатынайды. Жол уақыты мен баға рейс пен маусымға байланысты — оларды [ҚТЖ билеттерін сатудың ресми сайтынан](https://bilet.railways.kz) және автовокзал кестесінен тексеріңіз. Вокзалдан мекенжайға дейін бөлек жету керек.`,
        },
        {
          type: "p",
          text: `Қосымшадағы қалааралық такси — баға келісім бойынша, көлік пен жүргізуші алдын ала белгісіз. Hyundai Staria LUXE трансфері есіктен есікке дейін ${f.durationKz} жүреді: Астанадағы мекенжайыңыздан алып кету, жолда аялдамалар, багажға көмек.`,
        },
        {
          type: "p",
          text: `Баға мен тапсырыс — [Астана — Павлодар трансфері](/kz/transfer-astana-pavlodar) бетінде: бір бағытқа бүкіл көлікке ~${f.oneWay} ₸-ден, жанармай мен ақылы учаскелер кіреді.`,
        },
      ],
      faq: [
        {
          q: "Астанадан Павлодарға трансфер қанша тұрады?",
          a: `6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден.`,
        },
      ],
    },
    en: {
      title: `Astana to Pavlodar Distance: ${f.km} km, Travel Time & Transfer`,
      tldr: `Pavlodar is about ${f.km} km from Astana, ${f.durationEn} via Ekibastuz. A VIP transfer in a Hyundai Staria LUXE costs from ~${f.oneWay} ₸ per car (up to 6 people) one way, fuel and tolls included.`,
      description: `Astana to Pavlodar is ~${f.km} km via Ekibastuz, ${f.durationEn} by car. Train, bus or a private transfer from ${f.oneWay} ₸ per car.`,
      body: [
        {
          type: "table",
          head: [`The road at a glance`, `Astana — Pavlodar`],
          rows: [
            [`Road distance`, `~${f.km} km`],
            [`Driving time`, `${f.durationEn}`],
            [`Route`, `east via Ekibastuz`],
            [`Toll sections`, `where there are any, included in the transfer price`],
            [`One-way transfer`, `from ${f.oneWay} ₸ per car, up to 6 people`],
          ],
        },
        {
          type: "p",
          text: `The road runs east via Ekibastuz: about ${f.km} km and ${f.durationEn} one way. Stops on request.`,
        },
        {
          type: "table",
          head: ["Option", "Distance", "Price per car"],
          rows: [
            ["One way", `~${f.km} km`, `from ~${f.oneWay} ₸`],
            ["Return on different days", `~${f.km * 2} km`, `from ~${f.roundTrip} ₸`],
            ["Day rental with the trip", `~${f.km * 2} km`, `150 000 ₸ + ~${f.dayTripKm} ₸`],
          ],
        },
        {
          type: "ul",
          items: [
            "One way — 500 ₸/km",
            "Day rental — 150 000 ₸ for 12 hours + 200 ₸/km both ways",
            "Fuel, tolls, water and Wi-Fi included",
          ],
        },
        { type: "h2", text: `Train, bus, taxi or private transfer` },
        {
          type: "p",
          text: `Trains and intercity buses run from Astana to Pavlodar. Travel times and fares depend on the service and season — check them on the [official KTZ ticket website](https://bilet.railways.kz) and the bus station timetable. You still need to get from the station to your address.`,
        },
        {
          type: "p",
          text: `An app taxi for an intercity trip means a negotiated fare and a car and driver you don't know in advance. A Hyundai Staria LUXE transfer takes ${f.durationEn} door to door: pickup at your Astana address, stops on the way, help with luggage.`,
        },
        {
          type: "p",
          text: `Price and booking: [Astana to Pavlodar transfer](/en/transfer-astana-pavlodar) — one way from ${f.oneWay} ₸ for the whole car, fuel and tolls included.`,
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Astana to Pavlodar?",
          a: `From ~${f.oneWay} ₸ per car for up to 6 people one way.`,
        },
      ],
    },
  },
};
