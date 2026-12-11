import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-steppe-front.webp";
import { dirFacts } from "@/content/direction-facts";

const f = dirFacts("kostanay");

export const transferAstanaKostanayBlog: Post = {
  slug: "transfer-astana-kostanay-rasstoyanie-cena",
  date: "2026-12-07",
  updated: "2026-12-11",
  image: cover,
  imageWidth: 750,
  imageHeight: 1333,
  minutes: 4,
  related: [
    "taksi-astana-mezhgorod",
    "mezhgorod-odna-storona-ili-arenda-na-den",
    "poezdka-s-detmi-po-kazakhstanu",
  ],
  service: "services",
  orderSlugs: ["transfer-astana-kostanay"],
  t: {
    ru: {
      title: `Астана — Костанай: расстояние ${f.km} км, сколько ехать и как доехать`,
      tldr: `Костанай — одно из самых дальних направлений внутри Казахстана из Астаны: около ${f.km} км и ${f.duration} пути. VIP-трансфер на Hyundai Staria LUXE — от ~${f.oneWay} ₸ за машину до 6 человек в одну сторону, топливо и платные участки включены, остановки на отдых — по вашей просьбе.`,
      description: `Расстояние Астана — Костанай ~${f.km} км, ${f.duration} на машине. Поезд, автобус или трансфер с водителем от ${f.oneWay} ₸ за машину до 6 человек.`,
      body: [
        {
          type: "table",
          head: [`Коротко о дороге`, `Астана — Костанай`],
          rows: [
            [`Расстояние по трассе`, `~${f.km} км`],
            [`Время в пути на машине`, `${f.duration}`],
            [`Маршрут`, `трасса на северо-запад`],
            [`Платные участки`, `если есть на маршруте — оплата уже в цене трансфера`],
            [`Трансфер в одну сторону`, `от ${f.oneWay} ₸ за машину до 6 человек`],
          ],
        },
        {
          type: "p",
          text: "В Костанай из Астаны едут по делам на предприятия и в агрохолдинги области, к родственникам, с семьёй и большим багажом. На таком расстоянии особенно важно, в какой машине вы едете: несколько часов в тесном салоне утомляют, а в капитанском кресле с оттоманкой дорога проходит спокойно.",
        },
        { type: "h2", text: "Маршрут и время в пути" },
        {
          type: "p",
          text: `Дорога идёт на северо-запад, около ${f.km} км, обычно ${f.duration} в одну сторону. Мы закладываем одну-две остановки на обед и отдых. Выехать можно рано утром, чтобы приехать днём, или вечером — работаем круглосуточно без ночной доплаты.`,
        },
        { type: "h2", text: "Сколько стоит трансфер Астана — Костанай" },
        {
          type: "table",
          head: ["Вариант", "Расстояние", "Цена за машину"],
          rows: [
            ["В одну сторону", `~${f.km} км`, `от ~${f.oneWay} ₸`],
            ["Туда и обратно в разные дни", `~${f.km * 2} км`, `от ~${f.roundTrip} ₸`],
            ["Многодневная поездка с машиной", "по программе", "150 000 ₸ в день + 200 ₸/км"],
          ],
        },
        {
          type: "p",
          text: "Трансфер в одну сторону — 500 ₸/км, топливо и платные участки трассы включены. Если машина нужна вам на месте несколько дней, оплачивается аренда за каждый день плюс междугородний пробег 200 ₸/км в обе стороны.",
        },
        { type: "h2", text: "Что делает дальнюю поездку комфортной" },
        {
          type: "ul",
          items: [
            "Отдельное капитанское кресло с оттоманкой у каждого пассажира второго ряда",
            "Климат, тонировка и шторки — можно спать или работать",
            "Wi-Fi, зарядка и вода в салоне",
            "Остановки там, где удобно вам",
            "Детские кресла бесплатно",
          ],
        },
        { type: "h2", text: `Поезд, автобус, такси или трансфер` },
        {
          type: "p",
          text: `До Костаная из Астаны ходят поезда и междугородние автобусы. Время в пути и цены зависят от рейса и сезона — сверяйте их на [официальном сайте продажи билетов КТЖ](https://bilet.railways.kz) и в расписании автовокзала. От вокзала до адреса придётся добираться отдельно.`,
        },
        {
          type: "p",
          text: `Такси из приложения на межгород — цена договорная, машину и водителя заранее не знаете. Трансфер на Hyundai Staria LUXE едет ${f.duration} от двери до двери: подача к вашему адресу в Астане, остановки по пути, помощь с багажом.`,
        },
        {
          type: "p",
          text: `Цена и заказ — на странице [трансфер Астана — Костанай](/transfer-astana-kostanay): в одну сторону от ${f.oneWay} ₸ за всю машину, топливо и платные участки включены.`,
        },
        { type: "h2", text: "Как заказать" },
        {
          type: "p",
          text: "Напишите в WhatsApp дату, время выезда, адрес в Астане и адрес в Костанае, число пассажиров. Подтвердим машину и сумму, она не изменится в пути.",
        },
      ],
      faq: [
        {
          q: "Сколько стоит трансфер Астана — Костанай?",
          a: `От ~${f.oneWay} ₸ за машину до 6 человек в одну сторону.`,
        },
        {
          q: "Сколько ехать до Костаная?",
          a: `Около ${f.km} км, обычно ${f.duration} с остановками.`,
        },
        {
          q: "Можно выехать ночью?",
          a: "Да, работаем 24/7 без доплаты за ночное время.",
        },
      ],
    },
    kz: {
      title: `Астана — Қостанай: қашықтығы ${f.km} км, жол уақыты және баға`,
      tldr: `Астанадан Қостанайға дейін шамамен ${f.km} км, жолда ${f.durationKz}. Hyundai Staria LUXE-тегі VIP трансфер — 6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден, жанармай мен ақылы жол кіреді.`,
      description: `Астана — Қостанай ~${f.km} км, көлікпен ${f.durationKz}. Пойыз, автобус немесе жүргізушімен трансфер ~${f.oneWay} ₸-ден, 6 адамға дейін.`,
      body: [
        {
          type: "table",
          head: [`Жол туралы қысқаша`, `Астана — Қостанай`],
          rows: [
            [`Трасса бойынша қашықтық`, `~${f.km} км`],
            [`Көлікпен жол уақыты`, `${f.durationKz}`],
            [`Маршрут`, `солтүстік-батысқа қарай трасса`],
            [`Ақылы учаскелер`, `маршрутта болса — трансфер бағасына кіреді`],
            [`Бір бағытқа трансфер`, `~${f.oneWay} ₸-ден, 6 адамға дейінгі көлікке`],
          ],
        },
        {
          type: "table",
          head: ["Нұсқа", "Көлікке баға"],
          rows: [
            ["Бір бағытқа", `~${f.oneWay} ₸-ден`],
            ["Барып-қайту", `~${f.roundTrip} ₸-ден`],
          ],
        },
        {
          type: "ul",
          items: [
            "Капитан креслолары, климат, перделер",
            "Wi-Fi, су, қуаттандыру",
            "Жолда тоқтаулар сұрауыңыз бойынша",
            "Түнде қосымша ақысыз",
          ],
        },
        { type: "h2", text: `Пойыз, автобус, такси немесе трансфер` },
        {
          type: "p",
          text: `Астанадан Қостанай бағытына пойыздар мен қалааралық автобустар қатынайды. Жол уақыты мен баға рейс пен маусымға байланысты — оларды [ҚТЖ билеттерін сатудың ресми сайтынан](https://bilet.railways.kz) және автовокзал кестесінен тексеріңіз. Вокзалдан мекенжайға дейін бөлек жету керек.`,
        },
        {
          type: "p",
          text: `Қосымшадағы қалааралық такси — баға келісім бойынша, көлік пен жүргізуші алдын ала белгісіз. Hyundai Staria LUXE трансфері есіктен есікке дейін ${f.durationKz} жүреді: Астанадағы мекенжайыңыздан алып кету, жолда аялдамалар, багажға көмек.`,
        },
        {
          type: "p",
          text: `Баға мен тапсырыс — [Астана — Қостанай трансфері](/kz/transfer-astana-kostanay) бетінде: бір бағытқа бүкіл көлікке ~${f.oneWay} ₸-ден, жанармай мен ақылы учаскелер кіреді.`,
        },
      ],
      faq: [
        {
          q: "Астана — Қостанай трансфері қанша тұрады?",
          a: `6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден.`,
        },
      ],
    },
    en: {
      title: `Astana to Kostanay Distance: ${f.km} km, Travel Time & Transfer`,
      tldr: `Kostanay is about ${f.km} km from Astana, ${f.durationEn}. A VIP transfer in a Hyundai Staria LUXE costs from ~${f.oneWay} ₸ per car (up to 6 people) one way, fuel and tolls included.`,
      description: `Astana to Kostanay is ~${f.km} km, ${f.durationEn} by car. Train, bus or a private transfer from ${f.oneWay} ₸ per car for up to 6 people.`,
      body: [
        {
          type: "table",
          head: [`The road at a glance`, `Astana — Kostanay`],
          rows: [
            [`Road distance`, `~${f.km} km`],
            [`Driving time`, `${f.durationEn}`],
            [`Route`, `highway north-west`],
            [`Toll sections`, `where there are any, included in the transfer price`],
            [`One-way transfer`, `from ${f.oneWay} ₸ per car, up to 6 people`],
          ],
        },
        {
          type: "table",
          head: ["Option", "Price per car"],
          rows: [
            ["One way", `from ~${f.oneWay} ₸`],
            ["Return on different days", `from ~${f.roundTrip} ₸`],
          ],
        },
        {
          type: "ul",
          items: [
            "Captain's seats, climate control, curtains",
            "Wi-Fi, water and charging",
            "Stops on request",
            "No night surcharge",
          ],
        },
        { type: "h2", text: `Train, bus, taxi or private transfer` },
        {
          type: "p",
          text: `Trains and intercity buses run from Astana to Kostanay. Travel times and fares depend on the service and season — check them on the [official KTZ ticket website](https://bilet.railways.kz) and the bus station timetable. You still need to get from the station to your address.`,
        },
        {
          type: "p",
          text: `An app taxi for an intercity trip means a negotiated fare and a car and driver you don't know in advance. A Hyundai Staria LUXE transfer takes ${f.durationEn} door to door: pickup at your Astana address, stops on the way, help with luggage.`,
        },
        {
          type: "p",
          text: `Price and booking: [Astana to Kostanay transfer](/en/transfer-astana-kostanay) — one way from ${f.oneWay} ₸ for the whole car, fuel and tolls included.`,
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Astana to Kostanay?",
          a: `From ~${f.oneWay} ₸ per car for up to 6 people one way.`,
        },
      ],
    },
  },
};
