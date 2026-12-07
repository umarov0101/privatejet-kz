import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-interior-rear.webp";
import { dirFacts } from "@/content/direction-facts";

const f = dirFacts("kostanay");

export const transferAstanaKostanayBlog: Post = {
  slug: "transfer-astana-kostanay-rasstoyanie-cena",
  date: "2026-12-07",
  updated: "2026-12-07",
  image: cover,
  imageWidth: 1400,
  imageHeight: 1050,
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
      title: `Как доехать из Астаны в Костанай: дальняя поездка с водителем без усталости`,
      tldr: `Костанай — одно из самых дальних направлений внутри Казахстана из Астаны: около ${f.km} км и ${f.duration} пути. VIP-трансфер на Hyundai Staria LUXE — от ~${f.oneWay} ₸ за машину до 6 человек в одну сторону, топливо и платные участки включены, остановки на отдых — по вашей просьбе.`,
      description: `Трансфер из Астаны в Костанай с водителем: ~${f.km} км, ${f.duration} в пути, от ~${f.oneWay} ₸ за машину. Как проходит дальняя поездка и что входит в цену.`,
      body: [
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
      title: `Астанадан Қостанайға қалай жетуге болады: жүргізушімен алыс сапар`,
      tldr: `Астанадан Қостанайға дейін шамамен ${f.km} км, жолда ${f.durationKz}. Hyundai Staria LUXE-тегі VIP трансфер — 6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден, жанармай мен ақылы жол кіреді.`,
      description: `Астанадан Қостанайға жүргізушімен трансфер: ~${f.km} км, жолда ${f.durationKz}, ~${f.oneWay} ₸-ден.`,
      body: [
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
      ],
      faq: [
        {
          q: "Астана — Қостанай трансфері қанша тұрады?",
          a: `6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден.`,
        },
      ],
    },
    en: {
      title: `How to Get from Astana to Kostanay: A Long Drive Without the Fatigue`,
      tldr: `Kostanay is about ${f.km} km from Astana, ${f.durationEn}. A VIP transfer in a Hyundai Staria LUXE costs from ~${f.oneWay} ₸ per car (up to 6 people) one way, fuel and tolls included.`,
      description: `Private transfer from Astana to Kostanay: ~${f.km} km, ${f.durationEn}, from ~${f.oneWay} ₸ per car.`,
      body: [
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
