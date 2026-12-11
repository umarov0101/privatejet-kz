import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-interior-detail.webp";
import { dirFacts } from "@/content/direction-facts";

const f = dirFacts("petropavlovsk");

export const transferAstanaPetropavlovskBlog: Post = {
  slug: "transfer-astana-petropavlovsk-rasstoyanie-cena",
  date: "2026-12-07",
  updated: "2026-12-11",
  image: cover,
  imageWidth: 1400,
  imageHeight: 933,
  minutes: 5,
  related: ["transfer-astana-kokshetau", "transfer-astana-omsk-granica", "taksi-astana-mezhgorod"],
  service: "services",
  orderSlugs: ["transfer-astana-petropavlovsk", "transfer-astana-omsk"],
  t: {
    ru: {
      title: `Астана — Петропавловск: расстояние ${f.km} км, сколько ехать`,
      tldr: `От Астаны до Петропавловска около ${f.km} км и ${f.duration} пути по трассе А-1 через Щучинск и Кокшетау. VIP-трансфер на Hyundai Staria LUXE — от ~${f.oneWay} ₸ за машину до 6 человек в одну сторону, топливо и платная трасса включены. По пути можно остановиться в Боровом.`,
      description: `Расстояние Астана — Петропавловск ~${f.km} км по трассе А-1 через Кокшетау, ${f.duration} на машине. Поезд, автобус или трансфер от ${f.oneWay} ₸.`,
      body: [
        {
          type: "table",
          head: [`Коротко о дороге`, `Астана — Петропавловск`],
          rows: [
            [`Расстояние по трассе`, `~${f.km} км`],
            [`Время в пути на машине`, `${f.duration}`],
            [`Маршрут`, `трасса А-1 через Щучинск, Бурабай и Кокшетау`],
            [`Платные участки`, `если есть на маршруте — оплата уже в цене трансфера`],
            [`Трансфер в одну сторону`, `от ${f.oneWay} ₸ за машину до 6 человек`],
          ],
        },
        {
          type: "p",
          text: "Петропавловск — областной центр на севере Казахстана и последний крупный город перед границей с Россией. Туда едут по работе, к родственникам и транзитом дальше, в Омск. На машине с водителем это одна спокойная поездка от двери до двери вместо поезда и пересадок.",
        },
        { type: "h2", text: "Маршрут и время в пути" },
        {
          type: "p",
          text: `Дорога идёт на север по трассе А-1: Щучинск, курортная зона Бурабай, Кокшетау и дальше до Петропавловска. Всего около ${f.km} км, обычно ${f.duration} в одну сторону.`,
        },
        {
          type: "table",
          head: ["Точка на маршруте", "От Астаны"],
          rows: [
            ["Щучинск", "~220 км"],
            ["Боровое", "~240 км"],
            ["Кокшетау", "~270 км"],
            ["Петропавловск", `~${f.km} км`],
          ],
        },
        {
          type: "p",
          text: "Удобная остановка — обед у озера в Боровом или деловая встреча в Кокшетау. Назовите все точки при заказе, и мы спланируем время.",
        },
        { type: "h2", text: "Сколько стоит" },
        {
          type: "table",
          head: ["Вариант", "Цена за машину"],
          rows: [
            ["В одну сторону", `от ~${f.oneWay} ₸`],
            ["Туда и обратно в разные дни", `от ~${f.roundTrip} ₸`],
            ["Дальше до Омска", "по километражу всего маршрута, 500 ₸/км"],
          ],
        },
        {
          type: "p",
          text: "Расчёт по тарифу 500 ₸/км. В цену входят подача к адресу или встреча в аэропорту, топливо, платная трасса А-1, вода, Wi-Fi и остановки. Цена за всю машину до 6 пассажиров с багажом, итог фиксируем при бронировании.",
        },
        { type: "h2", text: "Почему на машине с водителем" },
        {
          type: "ul",
          items: [
            "Выезд в удобное время, без привязки к расписанию поездов",
            "Остановки там, где нужно вам: Боровое, Кокшетау, кафе на трассе",
            "Капитанские кресла и тишина в салоне — пять-шесть часов проходят спокойно",
            "Детские кресла бесплатно, место для багажа всей семьи",
          ],
        },
        { type: "h2", text: `Поезд, автобус, такси или трансфер` },
        {
          type: "p",
          text: `До Петропавловска из Астаны ходят поезда и междугородние автобусы. Время в пути и цены зависят от рейса и сезона — сверяйте их на [официальном сайте продажи билетов КТЖ](https://bilet.railways.kz) и в расписании автовокзала. От вокзала до адреса придётся добираться отдельно.`,
        },
        {
          type: "p",
          text: `Такси из приложения на межгород — цена договорная, машину и водителя заранее не знаете. Трансфер на Hyundai Staria LUXE едет ${f.duration} от двери до двери: подача к вашему адресу в Астане, остановки по пути, помощь с багажом.`,
        },
        {
          type: "p",
          text: `Цена и заказ — на странице [трансфер Астана — Петропавловск](/transfer-astana-petropavlovsk): в одну сторону от ${f.oneWay} ₸ за всю машину, топливо и платные участки включены.`,
        },
        { type: "h2", text: "Как заказать" },
        {
          type: "p",
          text: "Напишите в WhatsApp дату, время, адрес в Астане и адрес в Петропавловске. Если едете дальше в Омск — сразу укажите это, посчитаем весь маршрут вместе с границей.",
        },
      ],
      faq: [
        {
          q: "Сколько стоит трансфер Астана — Петропавловск?",
          a: `От ~${f.oneWay} ₸ за машину до 6 человек в одну сторону. Топливо и платная трасса включены.`,
        },
        {
          q: "Сколько ехать до Петропавловска?",
          a: `Около ${f.km} км, обычно ${f.duration}.`,
        },
        {
          q: "Можно остановиться в Боровом или Кокшетау?",
          a: "Да, оба по пути. Скажите про остановку при бронировании.",
        },
      ],
    },
    kz: {
      title: `Астана — Петропавл: қашықтығы ${f.km} км, жол уақыты және баға`,
      tldr: `Астанадан Петропавлға дейін шамамен ${f.km} км, А-1 трассасымен Щучинск пен Көкшетау арқылы жолда ${f.durationKz}. 6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден, жанармай мен ақылы жол кіреді.`,
      description: `Астана — Петропавл ~${f.km} км А-1 трассасымен Көкшетау арқылы, көлікпен ${f.durationKz}. Пойыз, автобус немесе трансфер ~${f.oneWay} ₸-ден.`,
      body: [
        {
          type: "table",
          head: [`Жол туралы қысқаша`, `Астана — Петропавл`],
          rows: [
            [`Трасса бойынша қашықтық`, `~${f.km} км`],
            [`Көлікпен жол уақыты`, `${f.durationKz}`],
            [`Маршрут`, `А-1 трассасы, Щучинск, Бурабай және Көкшетау арқылы`],
            [`Ақылы учаскелер`, `маршрутта болса — трансфер бағасына кіреді`],
            [`Бір бағытқа трансфер`, `~${f.oneWay} ₸-ден, 6 адамға дейінгі көлікке`],
          ],
        },
        {
          type: "p",
          text: "Жол А-1 трассасымен солтүстікке Щучинск, Бурабай және Көкшетау арқылы өтеді. Жолда Бурабайда немесе Көкшетауда тоқтауға болады.",
        },
        {
          type: "table",
          head: ["Нұсқа", "Көлікке баға"],
          rows: [
            ["Бір бағытқа", `~${f.oneWay} ₸-ден`],
            ["Барып-қайту", `~${f.roundTrip} ₸-ден`],
          ],
        },
        { type: "h2", text: `Пойыз, автобус, такси немесе трансфер` },
        {
          type: "p",
          text: `Астанадан Петропавл бағытына пойыздар мен қалааралық автобустар қатынайды. Жол уақыты мен баға рейс пен маусымға байланысты — оларды [ҚТЖ билеттерін сатудың ресми сайтынан](https://bilet.railways.kz) және автовокзал кестесінен тексеріңіз. Вокзалдан мекенжайға дейін бөлек жету керек.`,
        },
        {
          type: "p",
          text: `Қосымшадағы қалааралық такси — баға келісім бойынша, көлік пен жүргізуші алдын ала белгісіз. Hyundai Staria LUXE трансфері есіктен есікке дейін ${f.durationKz} жүреді: Астанадағы мекенжайыңыздан алып кету, жолда аялдамалар, багажға көмек.`,
        },
        {
          type: "p",
          text: `Баға мен тапсырыс — [Астана — Петропавл трансфері](/kz/transfer-astana-petropavlovsk) бетінде: бір бағытқа бүкіл көлікке ~${f.oneWay} ₸-ден, жанармай мен ақылы учаскелер кіреді.`,
        },
      ],
      faq: [
        {
          q: "Астана — Петропавл трансфері қанша тұрады?",
          a: `6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден.`,
        },
      ],
    },
    en: {
      title: `Astana to Petropavl Distance: ${f.km} km, Travel Time & Transfer`,
      tldr: `Petropavlovsk is about ${f.km} km from Astana, ${f.durationEn} north on the A-1 via Shchuchinsk and Kokshetau. From ~${f.oneWay} ₸ per car (up to 6 people) one way, fuel and tolls included.`,
      description: `Astana to Petropavl is ~${f.km} km on the A-1 via Kokshetau, ${f.durationEn} by car. Train, bus or a private transfer from ${f.oneWay} ₸.`,
      body: [
        {
          type: "table",
          head: [`The road at a glance`, `Astana — Petropavl`],
          rows: [
            [`Road distance`, `~${f.km} km`],
            [`Driving time`, `${f.durationEn}`],
            [`Route`, `A-1 highway via Shchuchinsk, Burabay and Kokshetau`],
            [`Toll sections`, `where there are any, included in the transfer price`],
            [`One-way transfer`, `from ${f.oneWay} ₸ per car, up to 6 people`],
          ],
        },
        {
          type: "p",
          text: "The road runs north on the A-1 via Shchuchinsk, the Burabay resort area and Kokshetau. You can stop in Borovoe or Kokshetau on the way.",
        },
        {
          type: "table",
          head: ["Option", "Price per car"],
          rows: [
            ["One way", `from ~${f.oneWay} ₸`],
            ["Return on different days", `from ~${f.roundTrip} ₸`],
          ],
        },
        { type: "h2", text: `Train, bus, taxi or private transfer` },
        {
          type: "p",
          text: `Trains and intercity buses run from Astana to Petropavl. Travel times and fares depend on the service and season — check them on the [official KTZ ticket website](https://bilet.railways.kz) and the bus station timetable. You still need to get from the station to your address.`,
        },
        {
          type: "p",
          text: `An app taxi for an intercity trip means a negotiated fare and a car and driver you don't know in advance. A Hyundai Staria LUXE transfer takes ${f.durationEn} door to door: pickup at your Astana address, stops on the way, help with luggage.`,
        },
        {
          type: "p",
          text: `Price and booking: [Astana to Petropavl transfer](/en/transfer-astana-petropavlovsk) — one way from ${f.oneWay} ₸ for the whole car, fuel and tolls included.`,
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Astana to Petropavlovsk?",
          a: `From ~${f.oneWay} ₸ per car for up to 6 people one way.`,
        },
      ],
    },
  },
};
