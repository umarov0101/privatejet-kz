import type { Post } from "@/lib/blog";
import { dirFacts } from "@/content/direction-facts";
import cover from "@/assets/fleet-real-2.webp";

const KO = dirFacts("kokshetau");
const SH = dirFacts("shchuchinsk");

export const transferAstanaKokshetau: Post = {
  slug: "transfer-astana-kokshetau",
  date: "2026-06-16",
  updated: "2026-12-11",
  image: cover,
  imageWidth: 750,
  imageHeight: 1000,
  minutes: 5,
  related: [
    "indriver-astana-kokshetau",
    "taksi-astana-mezhgorod",
    "transfer-astana-borovoe",
    "transfer-astana-karaganda",
  ],
  service: "services",
  orderSlugs: ["transfer-astana-kokshetau", "transfer-astana-shchuchinsk"],
  t: {
    ru: {
      title: `Астана — Кокшетау и Щучинск: расстояние ${KO.km} и ${SH.km} км, время`,
      tldr: "Трансфер из Астаны: до Кокшетау ~270 км (3–3,5 ч), до Щучинска ~220 км (~3 ч). Поездка на Hyundai Staria LUXE — от 500 ₸/км, итог фиксируем в WhatsApp. Щучинск по пути в Боровое — маршрут удобно совместить с отдыхом в Бурабае.",
      description: `Расстояние Астана — Кокшетау ~${KO.km} км (${KO.duration}), Астана — Щучинск ~${SH.km} км. Поезд, автобус или трансфер с водителем от ${SH.oneWay} ₸.`,
      body: [
        {
          type: "table",
          head: [`Коротко о дороге`, `Астана — Кокшетау`],
          rows: [
            [`Расстояние по трассе`, `~${KO.km} км`],
            [`Время в пути на машине`, `${KO.duration}`],
            [`Маршрут`, `трасса А-1 на север через Щучинск и Бурабай`],
            [`Платные участки`, `если есть на маршруте — оплата уже в цене трансфера`],
            [`Трансфер в одну сторону`, `от ${KO.oneWay} ₸ за машину до 6 человек`],
            [`Астана — Щучинск`, `~${SH.km} км, ${SH.duration}; трансфер от ${SH.oneWay} ₸`],
          ],
        },
        {
          type: "p",
          text: "Из Астаны до Кокшетау — около 270 км и 3–3,5 часов, до Щучинска — около 220 км и 3 часов. Поездка на Hyundai Staria LUXE с водителем стоит от 500 ₸/км; итог туда-обратно фиксируем при бронировании в WhatsApp.",
        },
        { type: "h2", text: "Расстояние и время" },
        {
          type: "table",
          head: ["Направление", "Расстояние", "Время в пути"],
          rows: [
            ["Кокшетау", "~270 км", "3–3,5 ч"],
            ["Щучинск", "~220 км", "~3 ч"],
            ["Боровое (по пути)", "~240 км", "~3 ч"],
          ],
        },
        {
          type: "ul",
          items: [
            "Астана — Кокшетау: ~270 км, 3–3,5 часа",
            "Астана — Щучинск: ~220 км, около 3 часов",
            "Щучинск — ворота в Боровое (Бурабай), удобно совместить",
          ],
        },
        { type: "h2", text: "Что входит в трансфер?" },
        {
          type: "ul",
          items: [
            "Подача Hyundai Staria LUXE к адресу в Астане в нужное время",
            "Опытный водитель, знающий северное направление",
            "Бутылка воды, Wi-Fi и зарядка в салоне",
            "Остановки в пути по запросу",
            "Помощь с багажом и проводы у входа",
          ],
        },
        { type: "h2", text: "Можно ли совместить с Боровым?" },
        {
          type: "p",
          text: "Щучинск находится по пути в Боровое, поэтому поездку часто планируют комбинированно: Кокшетау или Щучинск плюс отдых в Бурабае. На такие маршруты удобно брать машину с ожиданием или на полный день.",
        },
        { type: "h2", text: `Поезд, автобус, такси или трансфер` },
        {
          type: "p",
          text: `До Кокшетау из Астаны ходят поезда и междугородние автобусы. Время в пути и цены зависят от рейса и сезона — сверяйте их на [официальном сайте продажи билетов КТЖ](https://bilet.railways.kz) и в расписании автовокзала. От вокзала до адреса придётся добираться отдельно.`,
        },
        {
          type: "p",
          text: `Такси из приложения на межгород — цена договорная, машину и водителя заранее не знаете. Трансфер на Hyundai Staria LUXE едет ${KO.duration} от двери до двери: подача к вашему адресу в Астане, остановки по пути, помощь с багажом.`,
        },
        {
          type: "p",
          text: `Цена и заказ — на странице [трансфер Астана — Кокшетау](/transfer-astana-kokshetau): в одну сторону от ${KO.oneWay} ₸ за всю машину, топливо и платные участки включены. До Щучинска — на странице [трансфер Астана — Щучинск](/transfer-astana-shchuchinsk).`,
        },
        { type: "h2", text: "Как забронировать?" },
        {
          type: "p",
          text: "Напишите в WhatsApp точку назначения, дату и время — подтвердим машину и назовём итоговую стоимость. Для поездок в выходные бронируйте заранее.",
        },
      ],
      faq: [
        {
          q: "Сколько стоит трансфер Астана — Кокшетау?",
          a: "От 500 ₸ за километр. При ~270 км в одну сторону итог туда-обратно фиксируем при бронировании в WhatsApp.",
        },
        {
          q: "Сколько ехать до Щучинска?",
          a: "Около 3 часов (~220 км). Щучинск по пути в Боровое, поездку можно совместить.",
        },
        {
          q: "Можно ли доехать до Борового этим же маршрутом?",
          a: "Да. Щучинск — ворота в Бурабай; удобно взять машину с ожиданием или на полный день.",
        },
      ],
    },
    kz: {
      title: `Астана — Көкшетау және Щучинск: қашықтығы ${KO.km} және ${SH.km} км`,
      tldr: "Астанадан трансфер: Көкшетауға ~270 км (3–3,5 сағ), Щучинскіге ~220 км (~3 сағ). Hyundai Staria LUXE сапары — 500 ₸/км бастап, қорытындыны WhatsApp-та бекітеміз. Щучинск Бурабайға баратын жолда — маршрутты демалыспен ұштастыруға болады.",
      description: `Астана — Көкшетау ~${KO.km} км (${KO.durationKz}), Астана — Щучинск ~${SH.km} км. Пойыз, автобус немесе жүргізушімен трансфер ~${SH.oneWay} ₸-ден.`,
      body: [
        {
          type: "table",
          head: [`Жол туралы қысқаша`, `Астана — Көкшетау`],
          rows: [
            [`Трасса бойынша қашықтық`, `~${KO.km} км`],
            [`Көлікпен жол уақыты`, `${KO.durationKz}`],
            [`Маршрут`, `А-1 трассасы солтүстікке, Щучинск пен Бурабай арқылы`],
            [`Ақылы учаскелер`, `маршрутта болса — трансфер бағасына кіреді`],
            [`Бір бағытқа трансфер`, `~${KO.oneWay} ₸-ден, 6 адамға дейінгі көлікке`],
            [`Астана — Щучинск`, `~${SH.km} км, ${SH.durationKz}; трансфер ~${SH.oneWay} ₸-ден`],
          ],
        },
        {
          type: "p",
          text: "Астанадан Көкшетауға дейін — шамамен 270 км және 3–3,5 сағат, Щучинскіге дейін — шамамен 220 км және 3 сағат. Жүргізушімен Hyundai Staria LUXE сапары 500 ₸/км бастап; барып-қайту қорытындысын WhatsApp-та брондау кезінде бекітеміз.",
        },
        { type: "h2", text: "Қашықтық пен уақыт" },
        {
          type: "table",
          head: ["Бағыт", "Қашықтық", "Жол уақыты"],
          rows: [
            ["Көкшетау", "~270 км", "3–3,5 сағ"],
            ["Щучинск", "~220 км", "~3 сағ"],
            ["Бурабай (жолда)", "~240 км", "~3 сағ"],
          ],
        },
        {
          type: "ul",
          items: [
            "Астана — Көкшетау: ~270 км, 3–3,5 сағат",
            "Астана — Щучинск: ~220 км, шамамен 3 сағат",
            "Щучинск — Бурабайға кіреберіс, ұштастыру ыңғайлы",
          ],
        },
        { type: "h2", text: "Трансферге не кіреді?" },
        {
          type: "ul",
          items: [
            "Hyundai Staria LUXE-ті Астанадағы мекенжайға қажет уақытта жеткізу",
            "Солтүстік бағытты білетін тәжірибелі жүргізуші",
            "Салонда су, Wi-Fi және қуаттандыру",
            "Сұраныс бойынша жолда аялдамалар",
            "Багажға көмек және кіреберісте шығарып салу",
          ],
        },
        { type: "h2", text: "Бурабаймен қалай ұштастыруға болады?" },
        {
          type: "p",
          text: "Щучинск Бурабайға баратын жолда, сондықтан сапарды жиі біріктіріп жоспарлайды: Көкшетау немесе Щучинск қоса Бурабайда демалу. Мұндай маршруттарға күтумен немесе толық күнге көлік алу ыңғайлы.",
        },
        { type: "h2", text: `Пойыз, автобус, такси немесе трансфер` },
        {
          type: "p",
          text: `Астанадан Көкшетау бағытына пойыздар мен қалааралық автобустар қатынайды. Жол уақыты мен баға рейс пен маусымға байланысты — оларды [ҚТЖ билеттерін сатудың ресми сайтынан](https://bilet.railways.kz) және автовокзал кестесінен тексеріңіз. Вокзалдан мекенжайға дейін бөлек жету керек.`,
        },
        {
          type: "p",
          text: `Қосымшадағы қалааралық такси — баға келісім бойынша, көлік пен жүргізуші алдын ала белгісіз. Hyundai Staria LUXE трансфері есіктен есікке дейін ${KO.durationKz} жүреді: Астанадағы мекенжайыңыздан алып кету, жолда аялдамалар, багажға көмек.`,
        },
        {
          type: "p",
          text: `Баға мен тапсырыс — [Астана — Көкшетау трансфері](/kz/transfer-astana-kokshetau) бетінде: бір бағытқа бүкіл көлікке ~${KO.oneWay} ₸-ден, жанармай мен ақылы учаскелер кіреді. Щучинскіге — [Астана — Щучинск трансфері](/kz/transfer-astana-shchuchinsk) бетінде.`,
        },
        { type: "h2", text: "Қалай брондау керек?" },
        {
          type: "p",
          text: "WhatsApp-қа бару нүктесін, күні мен уақытын жазыңыз — көлікті растап, түпкі құнды айтамыз. Демалыс сапарларына алдын ала брондаңыз.",
        },
      ],
      faq: [
        {
          q: "Астана — Көкшетау трансфері қанша тұрады?",
          a: "Шақырымына 500 ₸ бастап. Бір жаққа ~270 км болғанда барып-қайту қорытындысын WhatsApp-та брондау кезінде бекітеміз.",
        },
        {
          q: "Щучинскіге дейін қанша уақыт?",
          a: "Шамамен 3 сағат (~220 км). Щучинск Бурабайға баратын жолда, сапарды ұштастыруға болады.",
        },
        {
          q: "Осы маршрутпен Бурабайға жетуге бола ма?",
          a: "Иә. Щучинск — Бурабайға кіреберіс; күтумен немесе толық күнге көлік алу ыңғайлы.",
        },
      ],
    },
    en: {
      title: `Astana to Kokshetau & Shchuchinsk Distance: ${KO.km}/${SH.km} km`,
      tldr: "From Astana: Kokshetau ~270 km (3–3.5 h), Shchuchinsk ~220 km (~3 h). A Hyundai Staria LUXE trip is from 500 ₸/km; we fix the total on WhatsApp. Shchuchinsk is on the way to Borovoe — easy to combine the route with a Burabay break.",
      description: `Astana to Kokshetau is ~${KO.km} km (${KO.durationEn}), to Shchuchinsk ~${SH.km} km. Train, bus or a private transfer from ${SH.oneWay} ₸ per car.`,
      body: [
        {
          type: "table",
          head: [`The road at a glance`, `Astana — Kokshetau`],
          rows: [
            [`Road distance`, `~${KO.km} km`],
            [`Driving time`, `${KO.durationEn}`],
            [`Route`, `A-1 highway north via Shchuchinsk and Burabay`],
            [`Toll sections`, `where there are any, included in the transfer price`],
            [`One-way transfer`, `from ${KO.oneWay} ₸ per car, up to 6 people`],
            [
              `Astana — Shchuchinsk`,
              `~${SH.km} km, ${SH.durationEn}; transfer from ${SH.oneWay} ₸`,
            ],
          ],
        },
        {
          type: "p",
          text: "From Astana to Kokshetau is about 270 km and 3–3.5 hours; to Shchuchinsk about 220 km and 3 hours. A chauffeured Hyundai Staria LUXE trip costs from 500 ₸/km; we fix the round-trip total at booking on WhatsApp.",
        },
        { type: "h2", text: "Distance and time" },
        {
          type: "table",
          head: ["Destination", "Distance", "Travel time"],
          rows: [
            ["Kokshetau", "~270 km", "3–3.5 h"],
            ["Shchuchinsk", "~220 km", "~3 h"],
            ["Borovoe (en route)", "~240 km", "~3 h"],
          ],
        },
        {
          type: "ul",
          items: [
            "Astana — Kokshetau: ~270 km, 3–3.5 hours",
            "Astana — Shchuchinsk: ~220 km, about 3 hours",
            "Shchuchinsk is the gateway to Borovoe (Burabay) — easy to combine",
          ],
        },
        { type: "h2", text: "What's included?" },
        {
          type: "ul",
          items: [
            "Hyundai Staria LUXE picked up at your Astana address on time",
            "An experienced driver who knows the northern route",
            "Bottled water, Wi-Fi and charging on board",
            "Stops along the way on request",
            "Luggage help and drop-off at the entrance",
          ],
        },
        { type: "h2", text: "Can you combine it with Borovoe?" },
        {
          type: "p",
          text: "Shchuchinsk is on the way to Borovoe, so trips are often planned together: Kokshetau or Shchuchinsk plus a rest in Burabay. For such routes it's convenient to hire the car with waiting or for a full day.",
        },
        { type: "h2", text: "How much does it cost?" },
        {
          type: "table",
          head: ["Route", "Distance", "One way, per car"],
          rows: [
            ["Astana — Kokshetau", "~270 km", "from ~135 000 ₸"],
            ["Astana — Shchuchinsk", "~220 km", "from ~110 000 ₸"],
            ["Astana — Borovoe (Burabay)", "~240 km", "from ~120 000 ₸"],
          ],
        },
        {
          type: "p",
          text: "Prices are per car for up to 6 passengers with luggage, based on 500 ₸/km. Fuel, toll roads, water and Wi-Fi are included. The car seats you in leather captain's chairs — a comfortable way to spend three hours on the road compared with a train or a shared taxi.",
        },
        { type: "h2", text: `Train, bus, taxi or private transfer` },
        {
          type: "p",
          text: `Trains and intercity buses run from Astana to Kokshetau. Travel times and fares depend on the service and season — check them on the [official KTZ ticket website](https://bilet.railways.kz) and the bus station timetable. You still need to get from the station to your address.`,
        },
        {
          type: "p",
          text: `An app taxi for an intercity trip means a negotiated fare and a car and driver you don't know in advance. A Hyundai Staria LUXE transfer takes ${KO.durationEn} door to door: pickup at your Astana address, stops on the way, help with luggage.`,
        },
        {
          type: "p",
          text: `Price and booking: [Astana to Kokshetau transfer](/en/transfer-astana-kokshetau) — one way from ${KO.oneWay} ₸ for the whole car, fuel and tolls included. For Shchuchinsk see the [Astana to Shchuchinsk transfer](/en/transfer-astana-shchuchinsk).`,
        },
        { type: "h2", text: "How to book?" },
        {
          type: "p",
          text: "Message us on WhatsApp with the destination, date and time — we confirm the car and quote the final price. Book ahead for weekend trips.",
        },
      ],
      faq: [
        {
          q: "How much is an Astana–Kokshetau transfer?",
          a: "From 500 ₸ per kilometre. With ~270 km one way, we fix the round-trip total at booking on WhatsApp.",
        },
        {
          q: "How long is the drive to Shchuchinsk?",
          a: "About 3 hours (~220 km). Shchuchinsk is on the way to Borovoe, so trips can be combined.",
        },
        {
          q: "Can I reach Borovoe on this route?",
          a: "Yes. Shchuchinsk is the gateway to Burabay; it's convenient to hire the car with waiting or for a full day.",
        },
      ],
    },
  },
};
