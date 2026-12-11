import type { Post } from "@/lib/blog";
import cover from "@/assets/fleet-real-3.webp";
import { dirFacts } from "@/content/direction-facts";

const EK = dirFacts("ekibastuz");

const f = dirFacts("ekibastuz");

export const astanaEkibastuzBayanaul: Post = {
  slug: "astana-ekibastuz-bayanaul",
  date: "2026-12-07",
  updated: "2026-12-11",
  image: cover,
  imageWidth: 563,
  imageHeight: 1000,
  minutes: 5,
  related: [
    "transfer-astana-pavlodar-rasstoyanie-cena",
    "borovoe-na-odin-den-s-voditelem",
    "poezdka-s-detmi-po-kazakhstanu",
  ],
  service: "services",
  orderSlugs: ["transfer-astana-ekibastuz", "transfer-astana-pavlodar"],
  t: {
    ru: {
      title: `Астана — Экибастуз и Баянаул: расстояние ${EK.km} км, как доехать`,
      tldr: `Экибастуз — на трассе Астана — Павлодар, около ${f.km} км и ${f.duration} пути, трансфер от ~${f.oneWay} ₸ за машину до 6 человек. Баянаул — национальный парк с озёрами и скалами в Павлодарской области; туда возим по тарифу 500 ₸/км, точный километраж маршрута называем при бронировании.`,
      description: `Расстояние Астана — Экибастуз ~${EK.km} км, ${EK.duration} на машине; дальше — Баянаул. Поезд, автобус или трансфер с водителем от ${EK.oneWay} ₸.`,
      body: [
        {
          type: "table",
          head: [`Коротко о дороге`, `Астана — Экибастуз`],
          rows: [
            [`Расстояние по трассе`, `~${EK.km} км`],
            [`Время в пути на машине`, `${EK.duration}`],
            [`Маршрут`, `трасса Астана — Павлодар на восток`],
            [`Платные участки`, `если есть на маршруте — оплата уже в цене трансфера`],
            [`Трансфер в одну сторону`, `от ${EK.oneWay} ₸ за машину до 6 человек`],
            [`Баянаул`, `дальше от Экибастуза; расстояние до вашей базы отдыха уточним при заказе`],
          ],
        },
        {
          type: "p",
          text: "Экибастуз — город энергетиков и угольных разрезов, куда часто едут по работе. Баянаул — один из самых красивых национальных парков Казахстана: сосны на скалах, озёра Жасыбай, Сабындыколь и Торайгыр. Оба направления удобно проехать на машине с водителем — без пересадок и с остановками там, где хочется.",
        },
        { type: "h2", text: "Астана — Экибастуз" },
        {
          type: "p",
          text: `Экибастуз находится на восточной трассе в сторону Павлодара. По нашим данным, около ${f.km} км и ${f.duration} в пути. Поездку можно продлить до Павлодара без пересадки или вернуться в тот же день.`,
        },
        {
          type: "table",
          head: ["Вариант", "Цена за машину"],
          rows: [
            ["Астана — Экибастуз в одну сторону", `от ~${f.oneWay} ₸`],
            ["Туда и обратно в разные дни", `от ~${f.roundTrip} ₸`],
            ["Командировка на день с ожиданием", `150 000 ₸ + ~${f.dayTripKm} ₸ пробег`],
          ],
        },
        { type: "h2", text: "Астана — Баянаул на отдых" },
        {
          type: "p",
          text: "Баянаул выбирают на выходные и летний отпуск: купание в озёрах, прогулки по скалам, базы отдыха у воды. На машине с водителем удобно ехать семьёй или компанией: вещи, продукты, детские кресла — всё в одном просторном салоне, а водитель довезёт до нужной базы отдыха.",
        },
        {
          type: "ul",
          items: [
            "Трансфер в одну сторону — 500 ₸/км по маршруту до вашей базы отдыха",
            "Обратный трансфер бронируйте сразу — назовите дату выезда",
            "Если машина нужна на месте, подойдёт аренда на день: 150 000 ₸ за 12 часов + 200 ₸/км в обе стороны",
            "Многодневная поездка — аренда за каждый день",
          ],
        },
        {
          type: "p",
          text: "Точный километраж до Баянаула зависит от базы отдыха и маршрута — назовём сумму при бронировании, и в дороге она не изменится.",
        },
        { type: "h2", text: "Что входит в поездку" },
        {
          type: "ul",
          items: [
            "Подача к вашему адресу в Астане или встреча в аэропорту",
            "Топливо и платные участки трассы",
            "Вода, Wi-Fi и зарядка в салоне",
            "Остановки на обед и отдых",
            "Детские кресла бесплатно",
          ],
        },
        { type: "h2", text: `Поезд, автобус, такси или трансфер` },
        {
          type: "p",
          text: `До Экибастуза из Астаны ходят поезда и междугородние автобусы; время в пути и цены сверяйте на [официальном сайте продажи билетов КТЖ](https://bilet.railways.kz) и в расписании автовокзала. В Баянаул железной дороги нет: после поезда до Экибастуза или Павлодара дальше всё равно нужна машина.`,
        },
        {
          type: "p",
          text: `Такси из приложения на межгород — цена договорная, машину и водителя заранее не знаете. Трансфер на Hyundai Staria LUXE едет ${EK.duration} от двери до двери: подача к вашему адресу в Астане, остановки по пути, помощь с багажом.`,
        },
        {
          type: "p",
          text: `Цена и заказ — на странице [трансфер Астана — Экибастуз](/transfer-astana-ekibastuz): в одну сторону от ${EK.oneWay} ₸ за всю машину, топливо и платные участки включены.`,
        },
        { type: "h2", text: "Как заказать" },
        {
          type: "p",
          text: "Напишите в WhatsApp дату, адрес подачи, точку назначения — город, предприятие или базу отдыха — и число пассажиров. Посчитаем маршрут и предложим удобный формат: трансфер или аренду на день.",
        },
      ],
      faq: [
        {
          q: "Сколько стоит трансфер Астана — Экибастуз?",
          a: `От ~${f.oneWay} ₸ за машину до 6 человек в одну сторону. Топливо и платные участки включены.`,
        },
        {
          q: "Возите в Баянаул?",
          a: "Да, до любой базы отдыха в Баянауле. Цена по тарифу 500 ₸/км, точную сумму называем при бронировании.",
        },
        {
          q: "Можно поехать с ночёвкой и машиной на месте?",
          a: "Да, это многодневная аренда: 150 000 ₸ за каждый день плюс междугородний пробег 200 ₸/км в обе стороны.",
        },
      ],
    },
    kz: {
      title: `Астана — Екібастұз және Баянауыл: қашықтығы ${EK.km} км, қалай жетуге`,
      tldr: `Екібастұз Астана — Павлодар трассасында, шамамен ${f.km} км, жолда ${f.durationKz}, көлікке ~${f.oneWay} ₸-ден. Баянауыл ұлттық паркіне 500 ₸/км тарифімен апарамыз, нақты соманы брондау кезінде айтамыз.`,
      description: `Астана — Екібастұз ~${EK.km} км, көлікпен ${EK.durationKz}; әрі қарай — Баянауыл. Пойыз, автобус немесе трансфер ~${EK.oneWay} ₸-ден.`,
      body: [
        {
          type: "table",
          head: [`Жол туралы қысқаша`, `Астана — Екібастұз`],
          rows: [
            [`Трасса бойынша қашықтық`, `~${EK.km} км`],
            [`Көлікпен жол уақыты`, `${EK.durationKz}`],
            [`Маршрут`, `Астана — Павлодар трассасы, шығысқа`],
            [`Ақылы учаскелер`, `маршрутта болса — трансфер бағасына кіреді`],
            [`Бір бағытқа трансфер`, `~${EK.oneWay} ₸-ден, 6 адамға дейінгі көлікке`],
            [
              `Баянауыл`,
              `Екібастұздан әрі қарай; демалыс базасына дейінгі қашықтықты тапсырыс кезінде нақтылаймыз`,
            ],
          ],
        },
        {
          type: "table",
          head: ["Нұсқа", "Көлікке баға"],
          rows: [
            ["Астана — Екібастұз, бір бағытқа", `~${f.oneWay} ₸-ден`],
            ["Астана — Баянауыл", "500 ₸/км, WhatsApp-та нақтылаңыз"],
            ["Бір күнге жалға алу", "150 000 ₸ + екі бағытта 200 ₸/км"],
          ],
        },
        {
          type: "p",
          text: "Баянауылдағы кез келген демалыс базасына дейін жеткіземіз. Кері трансферді бірден брондауға болады.",
        },
        { type: "h2", text: `Пойыз, автобус, такси немесе трансфер` },
        {
          type: "p",
          text: `Астанадан Екібастұзға пойыздар мен қалааралық автобустар қатынайды; жол уақыты мен бағаны [ҚТЖ билеттерін сатудың ресми сайтынан](https://bilet.railways.kz) және автовокзал кестесінен тексеріңіз. Баянауылға темір жол жоқ: Екібастұзға немесе Павлодарға пойызбен барғаннан кейін бәрібір көлік керек.`,
        },
        {
          type: "p",
          text: `Қосымшадағы қалааралық такси — баға келісім бойынша, көлік пен жүргізуші алдын ала белгісіз. Hyundai Staria LUXE трансфері есіктен есікке дейін ${EK.durationKz} жүреді: Астанадағы мекенжайыңыздан алып кету, жолда аялдамалар, багажға көмек.`,
        },
        {
          type: "p",
          text: `Баға мен тапсырыс — [Астана — Екібастұз трансфері](/kz/transfer-astana-ekibastuz) бетінде: бір бағытқа бүкіл көлікке ~${EK.oneWay} ₸-ден, жанармай мен ақылы учаскелер кіреді.`,
        },
      ],
      faq: [
        {
          q: "Баянауылға апарасыздар ма?",
          a: "Иә, 500 ₸/км тарифімен, нақты соманы брондау кезінде айтамыз.",
        },
      ],
    },
    en: {
      title: `Astana to Ekibastuz & Bayanaul: ${EK.km} km, Travel Time & Transfer`,
      tldr: `Ekibastuz is on the Astana–Pavlodar highway, about ${f.km} km and ${f.durationEn}, from ~${f.oneWay} ₸ per car. Bayanaul National Park is charged at 500 ₸/km; we confirm the exact price when you book.`,
      description: `Astana to Ekibastuz is ~${EK.km} km, ${EK.durationEn} by car; Bayanaul lies beyond. Train, bus or a private transfer from ${EK.oneWay} ₸.`,
      body: [
        {
          type: "table",
          head: [`The road at a glance`, `Astana — Ekibastuz`],
          rows: [
            [`Road distance`, `~${EK.km} km`],
            [`Driving time`, `${EK.durationEn}`],
            [`Route`, `Astana — Pavlodar highway east`],
            [`Toll sections`, `where there are any, included in the transfer price`],
            [`One-way transfer`, `from ${EK.oneWay} ₸ per car, up to 6 people`],
            [
              `Bayanaul`,
              `further on from Ekibastuz; we confirm the distance to your resort when you book`,
            ],
          ],
        },
        {
          type: "table",
          head: ["Option", "Price per car"],
          rows: [
            ["Astana — Ekibastuz, one way", `from ~${f.oneWay} ₸`],
            ["Astana — Bayanaul", "500 ₸/km, ask on WhatsApp"],
            ["Day rental", "150 000 ₸ + 200 ₸/km both ways"],
          ],
        },
        {
          type: "p",
          text: "We drive to any guest house or resort in Bayanaul and can book your return trip at the same time.",
        },
        { type: "h2", text: `Train, bus, taxi or private transfer` },
        {
          type: "p",
          text: `Trains and intercity buses run from Astana to Ekibastuz; check times and fares on the [official KTZ ticket website](https://bilet.railways.kz) and the bus station timetable. There is no railway to Bayanaul: after a train to Ekibastuz or Pavlodar you still need a car.`,
        },
        {
          type: "p",
          text: `An app taxi for an intercity trip means a negotiated fare and a car and driver you don't know in advance. A Hyundai Staria LUXE transfer takes ${EK.durationEn} door to door: pickup at your Astana address, stops on the way, help with luggage.`,
        },
        {
          type: "p",
          text: `Price and booking: [Astana to Ekibastuz transfer](/en/transfer-astana-ekibastuz) — one way from ${EK.oneWay} ₸ for the whole car, fuel and tolls included.`,
        },
      ],
      faq: [
        {
          q: "Do you go to Bayanaul?",
          a: "Yes, at 500 ₸/km. We confirm the exact price when you book.",
        },
      ],
    },
  },
};
