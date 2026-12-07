import type { Locale } from "@/i18n/dictionaries";
import { DIRECTIONS, type Direction, type DirectionText, type Section } from "./directions";

export { fmtKzt, KM_RATE } from "./rate";
import { fmtKzt, KM_RATE } from "./rate";
import { directionLocalesBySlug } from "./slugs";

// ---------- KZ ----------

const KZ_CAR: Section = {
  h2: "Hyundai Staria LUXE көлігі",
  text: "Сапар топ жинақтағы Hyundai Staria LUXE-те өтеді: оттоманкасы бар былғары капитан креслолары, көп аймақты климат-бақылау, панорамалық люк, перделері бар тонировка. Салонда Wi-Fi, USB зарядтау және су бар — ұзақ жолда жұмыс істеуге немесе демалуға болады. Багажымен 6 жолаушыға дейін.",
};

const KZ_ORDER: Section = {
  h2: "Қалай тапсырыс беруге болады?",
  text: "WhatsApp-қа күнін, уақытын және мекенжайды жазыңыз — бірнеше минут ішінде көлікті растап, қорытынды бағасын айтамыз. Баға алдын ала бекітіледі және жолда өзгермейді. Қалааралық сапарларды 1–2 күн бұрын брондаған дұрыс.",
};

const KZ_BORDER: Section = {
  h2: "Шекара және құжаттар",
  text: "Бағыт халықаралық: Қазақстан мен Ресей азаматтарына виза қажет емес, жарамды төлқұжат жеткілікті. Барлық жолаушылардың құжаттарын алыңыз, балаларға — туу туралы куәлік. Жүргізуші бекеттен өту тәртібін түсіндіріп береді.",
};

type KzInput = {
  city: string;
  /** Барыс септігі: «Омбыға», «Челябіге». */
  to: string;
  duration: string;
  route: string;
  extra?: Section;
  extraFaq: { q: string; a: string };
};

function kzText(d: Direction, k: KzInput): DirectionText {
  const oneWay = fmtKzt(d.km * KM_RATE);
  const sections: Section[] = [
    { h2: "Бағыт және жол уақыты", text: k.route },
    ...(k.extra ? [k.extra] : []),
    {
      h2: "Бағасы және оған не кіреді",
      text: "Негізгі тариф — километріне 500 ₸-ден. Бағаға Астанадағы мекенжайға көлік беру, тәжірибелі жүргізуші, жанармай, ақылы жол учаскелерінің ақысы, су мен Wi-Fi, жолдағы аялдамалар кіреді. Бір бағытқа, барып-қайтуға және күтумен есеп — төмендегі кестеде.",
    },
    KZ_CAR,
    ...(d.intl ? [KZ_BORDER] : []),
    KZ_ORDER,
  ];
  return {
    city: k.city,
    title: `Астана — ${k.city} трансфері: ${d.km} км, жолда ${k.duration}, бағасы`,
    description: `Hyundai Staria LUXE-те жүргізушімен Астана — ${k.city} трансфері: ~${d.km} км, жолда ${k.duration}, 500 ₸/км-ден. Баға алдын ала бекітіледі, тапсырыс WhatsApp арқылы.`,
    h1: `Астана — ${k.city} трансфері`,
    duration: k.duration,
    intro: `Астана — ${k.city} трансфері — Hyundai Staria LUXE-те жеке жүргізушімен ауыстырусыз сапар. Қашықтығы шамамен ${d.km} км, жолда ${k.duration}. Құны — 500 ₸/км-ден, қорытынды соманы WhatsApp-та алдын ала бекітеміз.`,
    sections,
    faq: [
      {
        q: `Астана — ${k.city} трансфері қанша тұрады?`,
        a: `Километріне 500 ₸-ден. ~${d.km} км-де бір бағытқа ~${oneWay} ₸-ден; нақты соманы WhatsApp-та брондау кезінде бекітеміз.`,
      },
      {
        q: `${k.to} дейін қанша уақыт жүреміз?`,
        a: `Бір бағытқа шамамен ${k.duration}. Қыста немесе ауа райы нашар болса, қосымша уақыт қалдырыңыз.`,
      },
      k.extraFaq,
    ],
  };
}

const KZ_INPUT: Record<string, KzInput> = {
  "transfer-astana-omsk": {
    city: "Омбы",
    to: "Омбыға",
    duration: "9–11 сағат",
    route:
      "Астанадан Омбыға жол Петропавл және Қазақстан — Ресей шекара бекеті арқылы өтеді. Әдеттегі жағдайда бір бағытқа 9–11 сағат кетеді, шекарадағы уақыт кезекке байланысты. Жолда демалуға, тамақтануға және жанармай құюға аялдаймыз.",
    extraFaq: {
      q: "Омбы — Астана кері сапарына тапсырыс беруге бола ма?",
      a: "Иә, екі бағытқа да рәсімдейміз. Кері трансферді брондау кезінде бірден келісеміз.",
    },
  },
  "transfer-astana-borovoe": {
    city: "Бурабай",
    to: "Бурабайға",
    duration: "шамамен 3 сағат",
    route:
      "Астанадан Бурабайға (Боровое) жол Көкшетау бағытындағы А-1 трассасымен Щучинск арқылы өтеді. Бір бағытқа шамамен 3 сағат. Жолда кафеге немесе суретке түсу үшін аялдауға болады — жүргізушіге айтсаңыз жеткілікті.",
    extra: {
      h2: "Бурабайда не істеуге болады",
      list: [
        "Бір күнде барып-қайту: жүргізуші күтіп тұрады",
        "Демалыс күндеріне: әр бағытқа жеке трансфер",
        "Санаторий немесе қонақүйдің есігіне дейін жеткізу",
        "Көкшетауға немесе Щучинскіге жалғастыру",
      ],
    },
    extraFaq: {
      q: "Аялдамалармен және орнында күтумен бола ма?",
      a: "Иә. Жолдағы аялдамалар бағаға кіреді, ал Бурабайда демалуға күтумен немесе толық күнге көлік алу ыңғайлы.",
    },
  },
  "transfer-astana-chelyabinsk": {
    city: "Челябі",
    to: "Челябіге",
    duration: "12–14 сағат",
    route:
      "Астанадан Челябіге жол Қостанай және Қазақстан — Ресей шекара бекеті арқылы өтеді. Бір бағытқа 12–14 сағат; шекарадағы уақыт кезекке байланысты. Жолда демалуға және тамақтануға аялдаймыз.",
    extraFaq: {
      q: "Виза керек пе?",
      a: "Жоқ, Қазақстан мен Ресей азаматтарына виза қажет емес — жарамды төлқұжат жеткілікті.",
    },
  },
  "transfer-astana-karaganda": {
    city: "Қарағанды",
    to: "Қарағандыға",
    duration: "2,5–3 сағат",
    route:
      "Астанадан Қарағандыға жол төрт жолақты республикалық трассамен өтеді және бір бағытқа 2,5–3 сағат алады. Қыста немесе қарбалас уақытта шыққанда аздап қор қалдырыңыз. Жолда аялдау — сұрауыңыз бойынша.",
    extraFaq: {
      q: "Орнында күтумен бола ма?",
      a: "Иә. Қарағандыдағы кездесулер үшін күтумен немесе толық күнге көлік алу ыңғайлы — шарттарын алдын ала келісеміз.",
    },
  },
  "transfer-astana-kokshetau": {
    city: "Көкшетау",
    to: "Көкшетауға",
    duration: "3–3,5 сағат",
    route:
      "Астанадан Көкшетауға жол солтүстік бағытпен А-1 трассасы арқылы өтеді, бір бағытқа 3–3,5 сағат. Көкшетау Бурабай жағында орналасқан, сондықтан сапарды курорттағы демалыспен біріктіруге болады.",
    extraFaq: {
      q: "Бурабайға барумен біріктіруге бола ма?",
      a: "Иә. Бурабай мен Щучинск жол бойында — барлық нүктелерді айтсаңыз, бағытты толық есептейміз.",
    },
  },
  "transfer-astana-barnaul": {
    city: "Барнауыл",
    to: "Барнауылға",
    duration: "13–15 сағат",
    route:
      "Астанадан Барнауылға жол Павлодар және Қазақстан — Ресей шекара бекеті арқылы өтеді. Бір бағытқа 13–15 сағат; ұзақ жолда демалуға және тамақтануға бірнеше рет аялдаймыз.",
    extraFaq: {
      q: "Виза керек пе?",
      a: "Жоқ, Қазақстан мен Ресей азаматтарына виза қажет емес — жарамды төлқұжат жеткілікті.",
    },
  },
  "transfer-astana-magnitogorsk": {
    city: "Магнитогорск",
    to: "Магнитогорскіге",
    duration: "10–12 сағат",
    route:
      "Астанадан Магнитогорскіге жол Қостанай және Қазақстан — Ресей шекара бекеті арқылы өтеді. Бір бағытқа 10–12 сағат; шекарадағы уақыт кезекке байланысты. Жолда демалуға аялдаймыз.",
    extraFaq: {
      q: "Виза керек пе?",
      a: "Жоқ, Қазақстан мен Ресей азаматтарына виза қажет емес — жарамды төлқұжат жеткілікті.",
    },
  },
  "transfer-astana-pavlodar": {
    city: "Павлодар",
    to: "Павлодарға",
    duration: "5–6 сағат",
    route:
      "Астанадан Павлодарға жол шығысқа қарай республикалық трассамен өтеді, бір бағытқа 5–6 сағат. Жол бойында Екібастұз бар — қажет болса, сонда да тоқтаймыз. Қыста қосымша уақыт қалдырыңыз.",
    extraFaq: {
      q: "Бір күнде барып-қайтуға бола ма?",
      a: "Иә, тығыз кесте болса мүмкін — уақытын брондау кезінде WhatsApp-та нақтылаңыз.",
    },
  },
  "transfer-astana-petropavlovsk": {
    city: "Петропавл",
    to: "Петропавлға",
    duration: "5–6 сағат",
    route:
      "Астанадан Петропавлға жол солтүстік бағытпен өтеді және бір бағытқа 5–6 сағат алады. Петропавл Омбыға баратын жолда — Ресейге әрі қарай жүрсеңіз, бағытты біріктіруге болады.",
    extraFaq: {
      q: "Әрі қарай Омбыға дейін жетуге бола ма?",
      a: "Иә, Петропавл Омбыға баратын жолда — трансферді бірден соңғы нүктеге дейін рәсімдейміз.",
    },
  },
  "transfer-astana-kostanay": {
    city: "Қостанай",
    to: "Қостанайға",
    duration: "6,5–7 сағат",
    route:
      "Астанадан Қостанайға жол солтүстік-батысқа қарай өтеді, бір бағытқа 6,5–7 сағат. Мұндай қашықтықта демалуға және тамақтануға бір-екі рет аялдаған ыңғайлы.",
    extraFaq: {
      q: "Жолда аялдауға бола ма?",
      a: "Иә, демалуға және тамақтануға аялдау бағаға кіреді — жүргізушіге айтсаңыз жеткілікті.",
    },
  },
  "transfer-astana-temirtau": {
    city: "Теміртау",
    to: "Теміртауға",
    duration: "~2,5 сағат",
    route:
      "Теміртау Астана — Қарағанды трассасында, Қарағандыға жетпей 20–30 минут жерде орналасқан. Жол төрт жолақты, сондықтан уақыт болжамды — шамамен 2,5 сағат. Теміртаудан кейін Қарағандыға бару керек болса, бағытты оңай жалғастырамыз.",
    extra: {
      h2: "Қандай сапарларға ыңғайлы",
      list: [
        "Өнеркәсіп кәсіпорындарына іссапар және сол күні оралу",
        "NQZ әуежайынан қонақтарды бірден Теміртауға жеткізу",
        "Келіссөз кезінде жүргізуші күтіп тұратын сапар",
        "Бір шығуда Теміртау — Қарағанды",
      ],
    },
    extraFaq: {
      q: "Сол күні қайтып оралуға бола ма?",
      a: "Иә. Жүргізуші орнында күтіп, кері жеткізеді — күту құнын WhatsApp-та алдын ала келісеміз.",
    },
  },
  "transfer-astana-ekibastuz": {
    city: "Екібастұз",
    to: "Екібастұзға",
    duration: "~5 сағат",
    route:
      "Екібастұз шығыс бағытта, Астана — Павлодар трассасында, Павлодарға жетпей шамамен 130 км жерде орналасқан. Жол шамамен 5 сағат алады; жолда кафеге және жанармай құюға бір рет аялдаған ыңғайлы. Әрі қарай Павлодарға бару керек болса, сапарды ауыстырусыз жалғастырамыз.",
    extraFaq: {
      q: "Павлодарға дейін жалғастыруға бола ма?",
      a: "Иә, Екібастұз Павлодарға баратын жолда. Тапсырыс бергенде соңғы нүктені айтыңыз — бағытты толық есептейміз.",
    },
  },
  "transfer-astana-shchuchinsk": {
    city: "Щучинск",
    to: "Щучинскіге",
    duration: "~2,5–3 сағат",
    route:
      "Жол Көкшетау бағытындағы А-1 трассасымен өтеді. Щучинск — курорттық аймақтың алғашқы ірі қаласы, одан Бурабай кентіне дейін шамамен 20 км. Сапар 2,5–3 сағат алады; жазда жұма күндері және мерекелерде Астанадан шығатын жолда көлік көп болады.",
    extra: {
      h2: "Қайда апарамыз",
      list: [
        "Щучье көліндегі санаторийлер мен демалыс базалары",
        "Щучинск маңындағы қонақүйлер",
        "Әрі қарай Бурабайға (Боровое) немесе Көкшетауға",
        "Кері Астанаға немесе бірден NQZ әуежайына",
      ],
    },
    extraFaq: {
      q: "Санаторийдің есігіне дейін жеткізесіздер ме?",
      a: "Иә. Мекенжайды немесе санаторийдің атауын айтыңыз — кіреберіске дейін жеткізіп, багажға көмектесеміз.",
    },
  },
  "transfer-astana-stepnogorsk": {
    city: "Степногорск",
    to: "Степногорскіге",
    duration: "~2,5–3 сағат",
    route:
      "Степногорск Астанадан солтүстік-шығысқа қарай орналасқан. Жолдың бір бөлігі облыстық жолдармен өтеді, сондықтан бір бағытқа 2,5–3 сағат, қыста одан да көп уақыт қалдырыңыз. Жүргізуші жол мен ауа райын алдын ала тексереді.",
    extraFaq: {
      q: "Сол күні Астанаға оралуға бола ма?",
      a: "Иә. Жүргізуші орнында күтіп, кері жеткізеді — күту шарттарын брондау кезінде келісеміз.",
    },
  },
};

// ---------- EN (только Боровое) ----------

const EN_TEXT: Record<string, DirectionText> = {
  "transfer-astana-borovoe": {
    city: "Borovoe",
    title: "Astana to Borovoe (Burabay) Transfer: 240 km, ~3 h, Price",
    description:
      "Private transfer from Astana to Borovoe (Burabay) in a Hyundai Staria LUXE with a driver: ~240 km, about 3 hours, from 500 ₸/km. Fixed price, book on WhatsApp.",
    h1: "Astana to Borovoe (Burabay) Transfer",
    duration: "about 3 hours",
    intro:
      "A private transfer from Astana to Borovoe (Burabay) in a Hyundai Staria LUXE takes you to the lakes and resorts of Burabay National Park without changing vehicles. The distance is about 240 km and the drive takes roughly 3 hours. The rate is from 500 ₸ per km, and we fix the total on WhatsApp before the trip.",
    sections: [
      {
        h2: "Route and travel time",
        text: "The road from Astana to Borovoe follows the A-1 highway towards Kokshetau and passes Shchuchinsk. In normal conditions the drive takes about 3 hours each way. You can stop for coffee or photos on the way — just tell the driver. In winter, allow extra time for snow and ice.",
      },
      {
        h2: "Popular ways to book",
        list: [
          "Day trip: there and back on the same day, the driver waits for you",
          "Weekend stay: separate transfers there and back on different dates",
          "Door-to-door drop-off at your hotel or sanatorium",
          "Straight from Astana airport (NQZ) to Burabay after landing",
        ],
      },
      {
        h2: "Price and what is included",
        text: "The base rate is from 500 ₸ per km. The price includes pick-up at your address in Astana, an experienced driver, fuel, toll road fees, water and Wi-Fi on board, and stops along the way. See the table below for one-way, return and return-with-waiting estimates.",
      },
      {
        h2: "The car: Hyundai Staria LUXE",
        text: "You travel in a top-trim Hyundai Staria LUXE: leather captain's seats with ottomans, multi-zone climate control, a panoramic roof and tinted windows with curtains. Wi-Fi, USB charging and bottled water are on board. Up to 6 passengers with luggage.",
      },
      {
        h2: "How to book",
        text: "Send the date, time and pick-up address on WhatsApp — we confirm the car and the final price within minutes. The price is fixed in advance and does not change on the road. For intercity trips, book 1–2 days ahead.",
      },
    ],
    faq: [
      {
        q: "How much is a transfer from Astana to Borovoe?",
        a: "From 500 ₸ per km. At ~240 km one way that is from ~120 000 ₸; we fix the exact total on WhatsApp when you book.",
      },
      {
        q: "How long is the drive to Borovoe?",
        a: "About 3 hours each way (~240 km on the A-1 highway via Shchuchinsk).",
      },
      {
        q: "Can the driver wait while we are in Burabay?",
        a: "Yes. Stops on the way are included, and for a day trip you can book the car with waiting or for a full day — we agree the terms in advance.",
      },
      {
        q: "Do your drivers speak English?",
        a: "Write to us on WhatsApp in English — we answer in English and will brief the driver on your route and requests.",
      },
    ],
  },
  "transfer-astana-karaganda": {
    city: "Karaganda",
    title: "Astana to Karaganda Transfer: 220 km, 2.5–3 h, Price",
    description:
      "Private transfer from Astana to Karaganda in a Hyundai Staria LUXE with a driver: ~220 km, 2.5–3 hours, from 500 ₸/km with tolls included. Fixed price, book on WhatsApp.",
    h1: "Astana to Karaganda Transfer",
    duration: "2.5–3 hours",
    intro:
      "A private transfer from Astana to Karaganda in a Hyundai Staria LUXE is the easiest way to get to a meeting, a plant visit or a hotel without changing vehicles. The distance is about 220 km and the drive takes 2.5–3 hours on a four-lane highway. The rate is from 500 ₸ per km, fuel and tolls included, and we fix the total on WhatsApp before the trip.",
    sections: [
      {
        h2: "Route and travel time",
        text: "The highway from Astana to Karaganda is a modern four-lane road. Temirtau lies on the same route, about 20–30 minutes before Karaganda, so both cities can be covered in one trip. Allow extra time in winter and when leaving Astana at rush hour.",
      },
      {
        h2: "Popular ways to book",
        list: [
          "Business day trip: there in the morning, meetings with the car waiting, back in the evening",
          "Straight from Astana airport (NQZ) to Karaganda or Temirtau after landing — no stop in the city",
          "One-way transfer to a hotel or office in Karaganda",
          "Several identical cars for a delegation or a team",
        ],
      },
      {
        h2: "Price and what is included",
        text: "The base rate is from 500 ₸ per km, so a one-way trip is from about 110 000 ₸ per car for up to 6 passengers. The price includes pick-up at your address or at the airport, an experienced driver, fuel, toll road fees, water and Wi-Fi on board, and stops along the way.",
      },
      {
        h2: "The car: Hyundai Staria LUXE",
        text: "You travel in a top-trim Hyundai Staria LUXE: leather captain's seats with ottomans, multi-zone climate control and tinted windows with curtains — comfortable for work calls on the way. Up to 6 passengers with luggage; child seats are free.",
      },
      {
        h2: "How to book",
        text: "Send the date, time, pick-up address and destination on WhatsApp — we confirm the car and the final price within minutes. The price is fixed in advance and does not change on the road.",
      },
    ],
    faq: [
      {
        q: "How much is a transfer from Astana to Karaganda?",
        a: "From 500 ₸ per km — from about 110 000 ₸ one way per car for up to 6 passengers, with fuel and tolls included.",
      },
      {
        q: "How long is the drive?",
        a: "About 2.5–3 hours (~220 km) on the highway.",
      },
      {
        q: "Can you pick me up at Astana airport and drive me straight to Karaganda?",
        a: "Yes. The driver meets you in the arrivals hall with a name sign; we track your flight and waiting up to 60 minutes after landing is free.",
      },
      {
        q: "Can the car wait for me in Karaganda?",
        a: "Yes. For meetings and same-day returns we offer the car with waiting or for a full day — we agree the terms in advance.",
      },
    ],
  },
  "transfer-astana-kokshetau": {
    city: "Kokshetau",
    title: "Astana to Kokshetau Transfer: 270 km, 3–3.5 h, Price",
    description:
      "Private transfer from Astana to Kokshetau via Shchuchinsk and Borovoe in a Hyundai Staria LUXE: ~270 km, 3–3.5 hours, from 500 ₸/km with tolls included. Book on WhatsApp.",
    h1: "Astana to Kokshetau Transfer",
    duration: "3–3.5 hours",
    intro:
      "A private transfer from Astana to Kokshetau in a Hyundai Staria LUXE takes you door to door without changing vehicles. The distance is about 270 km and the drive takes 3–3.5 hours on the A-1 highway through Shchuchinsk and past Borovoe (Burabay). The rate is from 500 ₸ per km, fuel and tolls included.",
    sections: [
      {
        h2: "Route and travel time",
        text: "The A-1 highway runs north from Astana to Kokshetau and passes Shchuchinsk and the Burabay resort area on the way. The drive takes 3–3.5 hours each way. You can stop in Borovoe for lunch or a walk by the lake — just tell us when booking.",
      },
      {
        h2: "Popular ways to book",
        list: [
          "One-way transfer to a hotel, office or home in Kokshetau",
          "Kokshetau plus a stop in Borovoe (Burabay) on the way",
          "From Astana airport (NQZ) straight to Kokshetau after landing",
          "Return trip with the car waiting for you",
        ],
      },
      {
        h2: "Price and what is included",
        text: "The base rate is from 500 ₸ per km, so a one-way trip is from about 135 000 ₸ per car for up to 6 passengers. The price includes pick-up, an experienced driver, fuel, toll road fees, water and Wi-Fi on board, and stops along the way.",
      },
      {
        h2: "The car: Hyundai Staria LUXE",
        text: "Leather captain's seats with ottomans, multi-zone climate control, a panoramic roof and privacy curtains make three hours on the road feel short. Up to 6 passengers with luggage; child seats are free.",
      },
      {
        h2: "How to book",
        text: "Send the date, time and addresses on WhatsApp — we confirm the car and fix the price within minutes. For weekend trips, book 1–2 days ahead.",
      },
    ],
    faq: [
      {
        q: "How much is a transfer from Astana to Kokshetau?",
        a: "From 500 ₸ per km — from about 135 000 ₸ one way per car for up to 6 passengers, with fuel and tolls included.",
      },
      {
        q: "How long is the drive to Kokshetau?",
        a: "About 3–3.5 hours (~270 km) on the A-1 highway.",
      },
      {
        q: "Can we stop in Borovoe on the way?",
        a: "Yes. Borovoe (Burabay) and Shchuchinsk are on the way — tell us all stops when booking and we will price the full route.",
      },
    ],
  },
};

const KZ_TEXT: Record<string, DirectionText> = Object.fromEntries(
  DIRECTIONS.map((d) => [d.slug, kzText(d, KZ_INPUT[d.slug])]),
);

/** Языки, на которых есть страница направления. */
export function directionLocales(d: Direction): Locale[] {
  return directionLocalesBySlug(d.slug) ?? ["ru", "kz"];
}

export function getDirectionText(d: Direction, locale: Locale): DirectionText {
  if (locale === "kz") return KZ_TEXT[d.slug];
  if (locale === "en" && EN_TEXT[d.slug]) return EN_TEXT[d.slug];
  return d;
}
