import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-front-headlights.webp";

export const transferAstanaKaraganda: Post = {
  slug: "transfer-astana-karaganda",
  date: "2026-06-16",
  updated: "2026-06-16",
  image: cover,
  imageWidth: 1536,
  imageHeight: 1024,
  minutes: 5,
  related: [
    "indriver-astana-karaganda",
    "taksi-astana-mezhgorod",
    "transfer-astana-borovoe",
    "transfer-astana-kokshetau",
  ],
  service: "services",
  orderSlugs: ["transfer-astana-karaganda", "transfer-astana-temirtau"],
  t: {
    ru: {
      title: "Дорога Астана — Караганда: сколько ехать, остановки и советы",
      tldr: "Трансфер Астана — Караганда на Hyundai Staria LUXE с водителем: ~220 км, около 2,5–3 часов. Цена — от 500 ₸/км, итог туда-обратно фиксируем в WhatsApp заранее. В поездку входят остановки по запросу, помощь с багажом и вода в салоне.",
      description:
        "Дорога Астана — Караганда: ~220 км, 2,5–3 часа в пути, где остановиться и как съездить туда-обратно за день с водителем на Hyundai Staria LUXE.",
      body: [
        {
          type: "p",
          text: "Дорога из Астаны в Караганду — около 220 км и 2,5–3 часов по трассе. Поездка на Hyundai Staria LUXE с водителем стоит от 500 ₸/км; точную сумму туда-обратно фиксируем при бронировании в WhatsApp, без доплат в пути.",
        },
        { type: "h2", text: "Расстояние и время" },
        {
          type: "table",
          head: ["Направление", "Расстояние", "Время в пути", "Цена"],
          rows: [
            ["Караганда", "~220 км", "2,5–3 ч", "от 500 ₸/км"],
            ["Боровое (Бурабай)", "~240 км", "~3 ч", "от 500 ₸/км"],
            ["Кокшетау", "~270 км", "3–3,5 ч", "от 500 ₸/км"],
          ],
        },
        {
          type: "p",
          text: "Астану и Караганду разделяют примерно 220 километров по республиканской трассе. В обычных условиях дорога занимает 2,5–3 часа в одну сторону. Зимой или при выезде в час пик закладывайте небольшой запас времени.",
        },
        { type: "h2", text: "Что входит в трансфер?" },
        {
          type: "ul",
          items: [
            "Подача Hyundai Staria LUXE к адресу в Астане в нужное время",
            "Опытный водитель, знающий трассу",
            "Бутылка воды, Wi-Fi и зарядка в салоне",
            "Остановки в пути по запросу",
            "Помощь с багажом, встреча и проводы у входа",
          ],
        },
        { type: "h2", text: "Форматы поездки" },
        {
          type: "ol",
          items: [
            "В одну сторону — оплачиваете фактический километраж.",
            "Туда-обратно в один день — сумму фиксируем заранее.",
            "С ожиданием на месте — удобно для встреч и дел в Караганде.",
          ],
        },
        { type: "h2", text: "Как забронировать?" },
        {
          type: "p",
          text: "Напишите в WhatsApp дату, время и адрес подачи — подтвердим машину и назовём итог за несколько минут. Для поездки в обе стороны лучше бронировать заранее.",
        },
      ],
      faq: [
        {
          q: "Сколько стоит трансфер Астана — Караганда?",
          a: "От 500 ₸ за километр. При ~220 км в одну сторону итоговую сумму туда-обратно фиксируем при бронировании в WhatsApp.",
        },
        {
          q: "Сколько ехать до Караганды?",
          a: "Около 2,5–3 часов в одну сторону (~220 км по трассе).",
        },
        {
          q: "Можно ли с остановками в пути?",
          a: "Да, остановки по запросу включены — скажите водителю заранее.",
        },
      ],
    },
    kz: {
      title: "Астана — Қарағанды трансфері: бағасы мен жол уақыты",
      tldr: "Астана — Қарағанды трансфері Hyundai Staria LUXE-те жүргізушімен: ~220 км, шамамен 2,5–3 сағат. Баға — 500 ₸/км бастап, барып-қайту қорытындысын WhatsApp-та алдын ала бекітеміз. Сапарға сұраныс бойынша аялдамалар, багажға көмек және су кіреді.",
      description:
        "Астана — Қарағанды трансфері Hyundai Staria LUXE-те: ~220 км, 2,5–3 сағат, 500 ₸/км бастап. Сапарға не кіреді және барып-қайтуды қалай брондау керек.",
      body: [
        {
          type: "p",
          text: "Астанадан Қарағандыға дейінгі жол — шамамен 220 км және трасса бойынша 2,5–3 сағат. Жүргізушімен Hyundai Staria LUXE сапары 500 ₸/км бастап; нақты барып-қайту соманы WhatsApp-та брондау кезінде бекітеміз, жолда қосымша ақысыз.",
        },
        { type: "h2", text: "Қашықтық пен уақыт" },
        {
          type: "table",
          head: ["Бағыт", "Қашықтық", "Жол уақыты", "Баға"],
          rows: [
            ["Қарағанды", "~220 км", "2,5–3 сағ", "500 ₸/км бастап"],
            ["Бурабай (Боровое)", "~240 км", "~3 сағ", "500 ₸/км бастап"],
            ["Көкшетау", "~270 км", "3–3,5 сағ", "500 ₸/км бастап"],
          ],
        },
        {
          type: "p",
          text: "Астана мен Қарағандыны республикалық трасса бойынша шамамен 220 шақырым бөліп тұр. Қалыпты жағдайда жол бір жаққа 2,5–3 сағат алады. Қыста немесе кезек уақытында шыққанда аздаған уақыт қорын қалдырыңыз.",
        },
        { type: "h2", text: "Трансферге не кіреді?" },
        {
          type: "ul",
          items: [
            "Hyundai Staria LUXE-ті Астанадағы мекенжайға қажет уақытта жеткізу",
            "Трассаны білетін тәжірибелі жүргізуші",
            "Салонда су, Wi-Fi және қуаттандыру",
            "Сұраныс бойынша жолда аялдамалар",
            "Багажға көмек, кіреберісте қарсы алу және шығарып салу",
          ],
        },
        { type: "h2", text: "Сапар форматтары" },
        {
          type: "ol",
          items: [
            "Бір жаққа — нақты шақырымды төлейсіз.",
            "Бір күнде барып-қайту — соманы алдын ала бекітеміз.",
            "Жерде күтумен — Қарағандыдағы кездесулер мен істерге ыңғайлы.",
          ],
        },
        { type: "h2", text: "Қалай брондау керек?" },
        {
          type: "p",
          text: "WhatsApp-қа күнді, уақытты және жеткізу мекенжайын жазыңыз — көлікті растап, түпкі соманы бірнеше минутта айтамыз. Барып-қайту сапарына алдын ала брондаған жөн.",
        },
      ],
      faq: [
        {
          q: "Астана — Қарағанды трансфері қанша тұрады?",
          a: "Шақырымына 500 ₸ бастап. Бір жаққа ~220 км болғанда барып-қайту сомасын WhatsApp-та брондау кезінде бекітеміз.",
        },
        {
          q: "Қарағандыға дейін қанша уақыт?",
          a: "Бір жаққа шамамен 2,5–3 сағат (~220 км трасса бойынша).",
        },
        {
          q: "Жолда аялдауға бола ма?",
          a: "Иә, сұраныс бойынша аялдамалар кіреді — жүргізушіге алдын ала айтыңыз.",
        },
      ],
    },
    en: {
      title: "Astana to Karaganda Transfer: Price and Travel Time",
      tldr: "Astana–Karaganda transfer in the Hyundai Staria LUXE with a driver: ~220 km, about 2.5–3 hours. From 500 ₸/km; we fix the round-trip total on WhatsApp in advance. The trip includes stops on request, luggage help and water on board.",
      description:
        "Astana to Karaganda transfer in the Hyundai Staria LUXE with a driver: ~220 km, 2.5–3 hours, from 500 ₸/km. What's included and how to book a round trip.",
      body: [
        {
          type: "p",
          text: "The drive from Astana to Karaganda is about 220 km and 2.5–3 hours by highway. A chauffeured Hyundai Staria LUXE trip costs from 500 ₸/km; we fix the round-trip total at booking on WhatsApp, with no surcharges on the way.",
        },
        { type: "h2", text: "Distance and time" },
        {
          type: "table",
          head: ["Destination", "Distance", "Travel time", "Price"],
          rows: [
            ["Karaganda", "~220 km", "2.5–3 h", "from 500 ₸/km"],
            ["Borovoe (Burabay)", "~240 km", "~3 h", "from 500 ₸/km"],
            ["Kokshetau", "~270 km", "3–3.5 h", "from 500 ₸/km"],
          ],
        },
        {
          type: "p",
          text: "Astana and Karaganda are about 220 kilometres apart on the republican highway. Under normal conditions the drive takes 2.5–3 hours one way. In winter or leaving at rush hour, allow a small time buffer.",
        },
        { type: "h2", text: "What's included?" },
        {
          type: "ul",
          items: [
            "Hyundai Staria LUXE picked up at your Astana address on time",
            "An experienced driver who knows the highway",
            "Bottled water, Wi-Fi and charging on board",
            "Stops along the way on request",
            "Luggage help, meet and drop-off at the entrance",
          ],
        },
        { type: "h2", text: "Trip formats" },
        {
          type: "ol",
          items: [
            "One way — you pay the actual mileage.",
            "Same-day round trip — we fix the amount in advance.",
            "With waiting on site — handy for meetings and errands in Karaganda.",
          ],
        },
        { type: "h2", text: "How to book?" },
        {
          type: "p",
          text: "Message us on WhatsApp with the date, time and pickup address — we confirm the car and quote the total within minutes. For a round trip, book ahead.",
        },
      ],
      faq: [
        {
          q: "How much is an Astana–Karaganda transfer?",
          a: "From 500 ₸ per kilometre. With ~220 km one way, we fix the round-trip total at booking on WhatsApp.",
        },
        {
          q: "How long is the drive to Karaganda?",
          a: "About 2.5–3 hours one way (~220 km by highway).",
        },
        {
          q: "Can we make stops along the way?",
          a: "Yes, stops on request are included — tell the driver in advance.",
        },
      ],
    },
  },
};
