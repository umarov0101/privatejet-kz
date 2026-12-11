import type { Post } from "@/lib/blog";
import cover from "@/assets/hero-staria-astana.webp";
import { dirFacts } from "@/content/direction-facts";

const B = dirFacts("borovoe");

export const transferAstanaBorovoe: Post = {
  slug: "transfer-astana-borovoe",
  date: "2026-06-10",
  updated: "2026-12-11",
  image: cover,
  imageWidth: 1536,
  imageHeight: 1024,
  minutes: 6,
  related: [
    "transfer-v-oteli-borovoe",
    "indriver-astana-borovoe",
    "borovoe-na-odin-den-s-voditelem",
    "transfer-astana-kokshetau",
  ],
  service: "services",
  orderSlugs: ["transfer-astana-borovoe", "transfer-astana-shchuchinsk"],
  t: {
    ru: {
      title: "Астана — Боровое: расстояние 240 км, сколько ехать и как доехать",
      tldr: "Трансфер Астана — Боровое (Бурабай): ~240 км, около 3 часов в пути. Поездка с водителем на Hyundai Staria LUXE — от 500 ₸/км; точную сумму туда-обратно фиксируем в WhatsApp заранее. В цену входят остановки, помощь с багажом и вода в салоне.",
      description: `Расстояние Астана — Боровое (Бурабай) ~240 км, ${B.duration} на машине. Электричка, автобус или трансфер с водителем от ${B.oneWay} ₸ за машину.`,
      body: [
        {
          type: "table",
          head: ["Коротко о дороге", "Астана — Боровое (Бурабай)"],
          rows: [
            ["Расстояние по трассе", `~${B.km} км`],
            ["Время в пути на машине", B.duration],
            ["Маршрут", "трасса А-1 в сторону Кокшетау, через Щучинск"],
            ["Платные участки", "есть на трассе А-1; в нашем трансфере оплата уже в цене"],
            ["Трансфер в одну сторону", `от ${B.oneWay} ₸ за машину до 6 человек`],
          ],
        },
        {
          type: "p",
          text: "Дорога из Астаны в Боровое (Бурабай) занимает около 3 часов и 240 км. Поездка на Hyundai Staria LUXE с водителем стоит от 500 ₸/км; точную сумму туда-обратно мы называем сразу при бронировании в WhatsApp — без сюрпризов в пути.",
        },
        { type: "h2", text: "Астана — Бурабай: расстояние и время в пути" },
        {
          type: "table",
          head: ["Направление", "Расстояние", "Время в пути", "Цена"],
          rows: [
            ["Боровое (Бурабай)", "~240 км", "~3 ч", "от 500 ₸/км"],
            ["Караганда", "~220 км", "2,5–3 ч", "от 500 ₸/км"],
            ["Кокшетау", "~270 км", "3–3,5 ч", "от 500 ₸/км"],
          ],
        },
        {
          type: "p",
          text: "Астана и Боровое разделяют примерно 240 километров по трассе А-1 в сторону Кокшетау. В обычных условиях дорога занимает 3–3,5 часа в одну сторону. Зимой или при плотном трафике на выезде из города закладывайте лишние 30–40 минут.",
        },
        { type: "h2", text: "Что входит в трансфер?" },
        {
          type: "ul",
          items: [
            "Подача Hyundai Staria LUXE к вашему адресу в Астане в назначенное время",
            "Опытный водитель, знающий трассу и точки отдыха",
            "Топливо и оплата платной трассы А-1 — уже в цене",
            "Бутылка воды, Wi-Fi и зарядка USB-C / Type-A в салоне",
            "Остановки в пути по запросу — кафе, заправка, фото",
            "Помощь с багажом и встреча/проводы у входа в отель",
          ],
        },
        { type: "h2", text: "Сколько стоит трансфер?" },
        {
          type: "p",
          text: "Базовый расчёт — от 500 ₸ за километр. Для поездки в Боровое чаще берут один из двух форматов: трансфер «туда-обратно» в один день либо аренду на полный день (12 часов) от 150 000 ₸, если планируется несколько точек и свободный график на месте.",
        },
        {
          type: "ol",
          items: [
            "Трансфер в одну сторону — оплачиваете фактический километраж.",
            "Туда-обратно в один день — фиксируем сумму заранее.",
            "Полный день с ожиданием — удобно для съёмок, мероприятий и экскурсий.",
          ],
        },
        { type: "h2", text: "Электричка Астана — Боровое или трансфер" },
        {
          type: "p",
          text: "Из Астаны в сторону Борового ходят поезда и экспресс-электричка «Бурабай». По сообщениям КТЖ, экспресс отправляется с вокзала «Нурлы Жол» и идёт около 2,5 часа; обычные поезда в пути дольше — до 3,5 часа и больше, в зависимости от рейса. Поезда прибывают на станцию «Курорт-Боровое», откуда до отелей и санаториев ещё нужно доехать на такси. Расписание и цены меняются по сезонам — проверяйте их на [официальном сайте продажи билетов КТЖ](https://bilet.railways.kz).",
        },
        {
          type: "p",
          text: `Трансфер на Hyundai Staria LUXE едет столько же — ${B.duration}, но без вокзалов и пересадок: от подъезда в Астане до входа в отель. Подробности и заказ — на странице [трансфер Астана — Боровое](/transfer-astana-borovoe).`,
        },
        { type: "h2", text: "Поезд, автобус или VIP-трансфер: что выбрать" },
        {
          type: "p",
          text: "В Боровое можно добраться тремя способами. Поезд из Астаны идёт до станции «Курорт Боровое» — оттуда до отелей ещё нужно доехать на такси. Автобусы ходят с автовокзала, часто с пересадкой в Щучинске. На машине дорога идёт по платной трассе А-1 (в нашем трансфере оплата трассы уже входит в цену), а на въезде в национальный парк «Бурабай» взимается плата за посещение — суммы уточняйте на месте, они меняются.",
        },
        {
          type: "table",
          head: ["", "Поезд", "Автобус", "VIP-трансфер"],
          rows: [
            ["От двери до двери", "нет, до станции", "нет, до автовокзала", "да, до входа в отель"],
            ["Расписание", "по графику поездов", "по графику рейсов", "когда удобно вам, 24/7"],
            [
              "Багаж и дети",
              "несёте сами",
              "несёте сами",
              "водитель помогает, детское кресло бесплатно",
            ],
            ["Остановки в пути", "нет", "нет", "по вашему запросу"],
            ["Комфорт", "вагон", "общий салон", "капитанские кресла, Wi-Fi, шторки"],
          ],
        },
        {
          type: "p",
          text: "Поезд и автобус дешевле, если вы путешествуете один и налегке. Для семьи, компании из 4–6 человек, деловых гостей или поездки сразу из аэропорта VIP-трансфер удобнее: водитель забирает вас у двери или в зале прилёта и привозит прямо к отелю — без вокзалов, пересадок и поиска такси в посёлке.",
        },
        { type: "h2", text: "Как забронировать?" },
        {
          type: "p",
          text: "Напишите нам в WhatsApp дату, время и адрес подачи — мы подтвердим машину и назовём итоговую стоимость за 10 минут. Бронировать поездку в Боровое лучше за 1–2 дня, особенно на выходные и в высокий сезон. Если сравниваете с приложениями такси — читайте [Индрайвер или трансфер в Боровое](/blog/indriver-astana-borovoe); для поездки одним днём — [Боровое на один день с водителем](/blog/borovoe-na-odin-den-s-voditelem), про подачу к отелям — [трансфер в отели Борового](/blog/transfer-v-oteli-borovoe).",
        },
      ],
      faq: [
        {
          q: "Сколько стоит трансфер из Астаны в Боровое?",
          a: "От 500 ₸ за километр. При расстоянии ~240 км в одну сторону итоговую сумму туда-обратно мы фиксируем заранее при бронировании в WhatsApp.",
        },
        {
          q: "Какое расстояние от Астаны до Бурабая?",
          a: "Около 240 км по трассе А-1 через Щучинск. На машине — около 3 часов, на экспресс-электричке «Бурабай» — около 2,5 часа, но от станции до отеля ещё нужно доехать.",
        },
        {
          q: "Сколько времени занимает дорога?",
          a: "Около 3–3,5 часов в одну сторону (240 км по трассе А-1). Зимой или при пробках на выезде из Астаны — на 30–40 минут дольше.",
        },
        {
          q: "Можно ли делать остановки в пути?",
          a: "Да. Остановки на кафе, заправку или для фото включены — просто скажите водителю.",
        },
      ],
    },
    kz: {
      title: "Астана — Бурабай трансфері: бағасы, жол уақыты және маршрут",
      tldr: "Астана — Бурабай трансфері: ~240 км, жолда шамамен 3 сағат. Жүргізушімен Hyundai Staria LUXE сапары — 500 ₸/км бастап; нақты барып-қайту соманы WhatsApp-та алдын ала бекітеміз. Бағаға аялдамалар, багажға көмек және салондағы су кіреді.",
      description:
        "Астанадан Бурабайға (Боровое) трансфер қанша тұрады, жол қанша уақыт алады және сапарға не кіреді. Қашықтық, км бағасы, брондау.",
      body: [
        {
          type: "p",
          text: "Астанадан Бурабайға дейінгі жол шамамен 3 сағат және 240 км. Жүргізушімен Hyundai Staria LUXE сапары 500 ₸/км бастап; нақты соманы брондау кезінде WhatsApp-та бірден айтамыз — жолда тосын сый болмайды.",
        },
        { type: "h2", text: "Жол уақыты мен қашықтық" },
        {
          type: "table",
          head: ["Бағыт", "Қашықтық", "Жол уақыты", "Баға"],
          rows: [
            ["Бурабай (Боровое)", "~240 км", "~3 сағ", "500 ₸/км бастап"],
            ["Қарағанды", "~220 км", "2,5–3 сағ", "500 ₸/км бастап"],
            ["Көкшетау", "~270 км", "3–3,5 сағ", "500 ₸/км бастап"],
          ],
        },
        {
          type: "p",
          text: "Астана мен Бурабайды Көкшетау бағытындағы А-1 тас жолымен шамамен 240 шақырым бөліп тұр. Қалыпты жағдайда жол бір жаққа 3–3,5 сағат алады. Қыста немесе кептелісте 30–40 минут қосыңыз.",
        },
        { type: "h2", text: "Трансферге не кіреді?" },
        {
          type: "ul",
          items: [
            "Hyundai Staria LUXE-ті Астанадағы мекенжайыңызға белгіленген уақытта жеткізу",
            "Трассаны және демалыс нүктелерін білетін тәжірибелі жүргізуші",
            "Салонда су, Wi-Fi және USB-C / Type-A қуаттандыру",
            "Сұраныс бойынша жолда аялдамалар — кафе, жанармай, фото",
            "Багажға көмек және қонақүй кіреберісінде қарсы алу/шығарып салу",
          ],
        },
        { type: "h2", text: "Бағасы неден құралады?" },
        {
          type: "p",
          text: "Негізгі есеп — шақырымына 500 ₸ бастап. Бурабайға сапарға көбіне екі форматтың бірін таңдайды: бір күнде «барып-қайту» трансфері немесе бірнеше нүкте жоспарланса, толық күнге жалдау (12 сағат) 150 000 ₸ бастап.",
        },
        {
          type: "ol",
          items: [
            "Бір жаққа трансфер — нақты шақырымды төлейсіз.",
            "Бір күнде барып-қайту — соманы алдын ала бекітеміз.",
            "Күтумен толық күн — түсірілім, іс-шара және экскурсияға ыңғайлы.",
          ],
        },
        { type: "h2", text: "Пойыз, автобус немесе VIP трансфер" },
        {
          type: "p",
          text: "Пойыз Астанадан «Курорт Боровое» бекетіне дейін барады — одан қонақүйге таксимен жету керек. Автобустар автовокзалдан жүреді, жиі Щучинскіде ауысумен. Көлікпен жол ақылы А-1 трассасымен өтеді (біздің трансферде жол ақысы бағаға кіреді), «Бурабай» ұлттық паркіне кіру ақылы — сомасын орнында нақтылаңыз. VIP трансфер есіктен есікке дейін жеткізеді: жүргізуші сізді үйден немесе әуежайдан алып, тікелей қонақүйге апарады, жолда сіз қалаған жерде тоқтайды.",
        },
        { type: "h2", text: "Қалай брондау керек?" },
        {
          type: "p",
          text: "WhatsApp-қа күнді, уақытты және жеткізу мекенжайын жазыңыз — біз 10 минут ішінде көлікті растап, түпкі бағаны айтамыз. Бурабайға сапарды 1–2 күн бұрын, әсіресе демалыс күндері брондаған жөн.",
        },
      ],
      faq: [
        {
          q: "Астанадан Бурабайға трансфер қанша тұрады?",
          a: "Шақырымына 500 ₸ бастап. Бір жаққа ~240 км болғанда барып-қайту сомасын WhatsApp-та брондау кезінде алдын ала бекітеміз.",
        },
        {
          q: "Жол қанша уақыт алады?",
          a: "Бір жаққа шамамен 3–3,5 сағат (А-1 тас жолымен 240 км). Қыста немесе кептелісте 30–40 минут ұзағырақ.",
        },
        {
          q: "Жолда аялдауға бола ма?",
          a: "Иә. Кафе, жанармай немесе фотоға аялдамалар кіреді — жүргізушіге айтсаңыз болды.",
        },
      ],
    },
    en: {
      title: "Astana to Burabay (Borovoe) Distance: 240 km, Time & Transfer",
      tldr: "Astana–Borovoe (Burabay) transfer: ~240 km, about 3 hours one way. A chauffeured Hyundai Staria LUXE trip is from 500 ₸/km; we fix the round-trip total on WhatsApp in advance. The price includes stops, luggage help and water on board.",
      description: `Astana to Burabay (Borovoe) is ~240 km, about 3 hours by car. Train or private transfer — the transfer is from ${B.oneWay} ₸ per car for up to 6.`,
      body: [
        {
          type: "p",
          text: "The drive from Astana to Borovoe (Burabay) takes about 3 hours and 240 km. A chauffeured Hyundai Staria LUXE trip starts at 500 ₸/km; we confirm the exact round-trip price upfront on WhatsApp — no surprises on the road.",
        },
        { type: "h2", text: "Astana to Burabay distance and travel time" },
        {
          type: "table",
          head: ["Destination", "Distance", "Travel time", "Price"],
          rows: [
            ["Borovoe (Burabay)", "~240 km", "~3 h", "from 500 ₸/km"],
            ["Karaganda", "~220 km", "2.5–3 h", "from 500 ₸/km"],
            ["Kokshetau", "~270 km", "3–3.5 h", "from 500 ₸/km"],
          ],
        },
        {
          type: "p",
          text: "Astana and Borovoe are roughly 240 kilometres apart along the A-1 highway toward Kokshetau. Under normal conditions the drive takes 3–3.5 hours one way. In winter or with heavy traffic leaving the city, add 30–40 minutes.",
        },
        { type: "h2", text: "What's included?" },
        {
          type: "ul",
          items: [
            "Hyundai Staria LUXE picked up at your Astana address at the set time",
            "An experienced driver who knows the highway and rest stops",
            "Bottled water, Wi-Fi and USB-C / Type-A charging on board",
            "Stops along the way on request — café, fuel, photos",
            "Luggage help and meet/drop-off at the hotel entrance",
          ],
        },
        { type: "h2", text: "How is the price calculated?" },
        {
          type: "p",
          text: "The base rate is from 500 ₸ per kilometre. For Borovoe most clients pick one of two formats: a same-day round-trip transfer, or a full-day hire (12 hours) from 150,000 ₸ if several stops and a flexible schedule on site are planned.",
        },
        {
          type: "ol",
          items: [
            "One-way transfer — you pay the actual mileage.",
            "Same-day round trip — we fix the amount in advance.",
            "Full day with waiting — ideal for shoots, events and tours.",
          ],
        },
        { type: "h2", text: "Train, bus or VIP transfer" },
        {
          type: "p",
          text: "The train from Astana runs to Kurort Borovoe station — from there you still need a taxi to your hotel. Buses leave from the bus station, often with a change in Shchuchinsk. By car, the route follows the A-1 toll road (with our transfer the toll is included in the price), and there is an entry fee for Burabay National Park — check the current amounts locally. A VIP transfer is door to door: your driver picks you up at home or at the airport and takes you straight to your hotel, with stops wherever you like.",
        },
        { type: "h2", text: "How to book?" },
        {
          type: "p",
          text: "Message us on WhatsApp with the date, time and pickup address — we confirm the car and quote the final price within 10 minutes. Book a Borovoe trip 1–2 days ahead, especially on weekends and in high season. Prices and booking: [Astana to Borovoe transfer](/en/transfer-astana-borovoe).",
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Astana to Borovoe?",
          a: "From 500 ₸ per kilometre. With ~240 km one way, we fix the round-trip total in advance when you book on WhatsApp.",
        },
        {
          q: "How long is the drive?",
          a: "About 3–3.5 hours one way (240 km on the A-1 highway). Add 30–40 minutes in winter or with traffic leaving Astana.",
        },
        {
          q: "Can we make stops along the way?",
          a: "Yes. Stops for a café, fuel or photos are included — just tell the driver.",
        },
      ],
    },
  },
};
