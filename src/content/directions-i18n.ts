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
    title: `Астана — ${k.city} трансфері: ${d.km} км, ${k.duration}, бағасы`,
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

// ---------- EN: Боровое, Караганда, Кокшетау (ручные тексты) ----------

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
        a: "Drivers speak basic conversational English and use a translation app for detailed conversations. Write to us on WhatsApp in English — we answer in English and brief the driver on your route and requests.",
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

// ---------- EN (остальные направления: общий шаблон) ----------

const EN_CAR: Section = {
  h2: "The car: Hyundai Staria LUXE",
  text: "You travel in a top-trim Hyundai Staria LUXE: leather captain's seats with ottomans, multi-zone climate control, a panoramic roof and tinted windows with curtains. Wi-Fi, USB charging and bottled water are on board, so you can work, take calls or rest on a long drive. Up to 6 passengers with luggage; child seats are free.",
};

const EN_ORDER: Section = {
  h2: "How to book",
  text: "Send the date, time and pick-up address on WhatsApp — we confirm the car and the final price within minutes. The price is fixed in advance and does not change on the road. For intercity trips, book 1–2 days ahead. Our drivers speak basic conversational English and use a translation app when needed.",
};

const EN_BORDER: Section = {
  h2: "Border and documents",
  text: "This is an international route across the Kazakhstan–Russia border. Citizens of Kazakhstan and Russia do not need a visa — a valid passport is enough. Travellers with other passports should check Russian entry requirements before booking. Bring documents for every passenger, including birth certificates for children. The driver knows the border procedure and will guide you through it.",
};

type EnInput = {
  city: string;
  duration: string;
  /** Короткое время для title: «9–11 h». */
  short: string;
  intro: string;
  route: string;
  extra?: Section;
  timeAnswer: string;
  extraFaq: { q: string; a: string }[];
};

function enText(d: Direction, k: EnInput): DirectionText {
  const oneWay = fmtKzt(d.km * KM_RATE);
  return {
    city: k.city,
    title:
      `Astana to ${k.city} Transfer: ${d.km} km, ${k.short}, Price`.length > 65
        ? `Astana to ${k.city} Transfer: ${d.km} km, Price`
        : `Astana to ${k.city} Transfer: ${d.km} km, ${k.short}, Price`,
    description: `Private transfer from Astana to ${k.city} in a Hyundai Staria LUXE with a driver: ~${d.km} km, ${k.duration}, from ${KM_RATE} ₸/km. Fixed price, book on WhatsApp.`,
    h1: `Astana to ${k.city} Transfer`,
    duration: k.duration,
    intro: `${k.intro} The distance is about ${d.km} km and the drive takes ${k.duration}. The rate is from ${KM_RATE} ₸ per km, and we fix the total on WhatsApp before the trip.`,
    sections: [
      { h2: "Route and travel time", text: k.route },
      ...(k.extra ? [k.extra] : []),
      {
        h2: "Price and what is included",
        text: `The base rate is from ${KM_RATE} ₸ per km. The price includes pick-up at your address in Astana or at the airport, an experienced driver, fuel, toll road fees, water and Wi-Fi on board, and stops along the way. See the table below for one-way, return and return-with-waiting estimates.`,
      },
      EN_CAR,
      ...(d.intl ? [EN_BORDER] : []),
      EN_ORDER,
    ],
    faq: [
      {
        q: `How much is a transfer from Astana to ${k.city}?`,
        a: `From ${KM_RATE} ₸ per km. At ~${d.km} km one way that is from ~${oneWay} ₸ per car for up to 6 passengers; we fix the exact total on WhatsApp when you book.`,
      },
      { q: `How long is the drive to ${k.city}?`, a: k.timeAnswer },
      ...k.extraFaq,
    ],
  };
}

const VISA_FAQ = {
  q: "Do I need a visa?",
  a: "Citizens of Kazakhstan and Russia do not need a visa — a valid passport is enough. With another passport, check Russian entry requirements before the trip.",
};

const EN_INPUT: Record<string, EnInput> = {
  "transfer-astana-omsk": {
    city: "Omsk",
    duration: "9–11 hours",
    short: "9–11 h",
    intro:
      "A private transfer from Astana to Omsk in a Hyundai Staria LUXE takes you across the border to Russia with a personal driver and no changes.",
    route:
      "The road from Astana to Omsk runs north via Petropavl (Petropavlovsk) and the Kazakhstan–Russia border crossing. The drive takes 9–11 hours one way; time at the border depends on the queue. We stop for rest, food and fuel whenever you ask.",
    timeAnswer:
      "About 9–11 hours one way, including the border crossing. The exact time depends on how busy the checkpoint is.",
    extraFaq: [
      VISA_FAQ,
      {
        q: "Can I book the return trip from Omsk to Astana?",
        a: "Yes. We arrange trips in both directions and can confirm the return transfer when you book.",
      },
    ],
  },
  "transfer-astana-chelyabinsk": {
    city: "Chelyabinsk",
    duration: "12–14 hours",
    short: "12–14 h",
    intro:
      "A private transfer from Astana to Chelyabinsk in a Hyundai Staria LUXE is a direct ride with a driver — no train stations and no changes.",
    route:
      "The road from Astana to Chelyabinsk goes via Kostanay and the Kazakhstan–Russia border crossing. The drive takes 12–14 hours one way; time at the border depends on the queue. We stop for rest, food and fuel along the way.",
    timeAnswer: "About 12–14 hours one way, including the border crossing via Kostanay.",
    extraFaq: [VISA_FAQ],
  },
  "transfer-astana-barnaul": {
    city: "Barnaul",
    duration: "13–15 hours",
    short: "13–15 h",
    intro:
      "A private transfer from Astana to Barnaul in a Hyundai Staria LUXE is a long-distance ride with a driver straight to your address, with no changes.",
    route:
      "The road from Astana to Barnaul runs via Pavlodar and the Kazakhstan–Russia border crossing. The drive takes 13–15 hours one way, so we make several stops for rest and food on the way.",
    timeAnswer: "About 13–15 hours one way via Pavlodar and the border crossing.",
    extraFaq: [VISA_FAQ],
  },
  "transfer-astana-magnitogorsk": {
    city: "Magnitogorsk",
    duration: "10–12 hours",
    short: "10–12 h",
    intro:
      "A private transfer from Astana to Magnitogorsk in a Hyundai Staria LUXE is a direct ride with a personal driver, with no changes.",
    route:
      "The road from Astana to Magnitogorsk goes via Kostanay and the Kazakhstan–Russia border crossing. The drive takes 10–12 hours one way; time at the border depends on the queue. We stop for rest and food along the way.",
    timeAnswer: "About 10–12 hours one way via Kostanay and the border crossing.",
    extraFaq: [VISA_FAQ],
  },
  "transfer-astana-pavlodar": {
    city: "Pavlodar",
    duration: "5–6 hours",
    short: "5–6 h",
    intro:
      "A private transfer from Astana to Pavlodar in a Hyundai Staria LUXE is a direct ride east with a personal driver, with no changes.",
    route:
      "The road from Astana to Pavlodar follows the national highway east and takes 5–6 hours one way. In winter or bad weather, allow extra time. We stop for rest and fuel whenever you ask.",
    extra: {
      h2: "On the way",
      text: "Ekibastuz lies on the Astana–Pavlodar highway, about 130 km before Pavlodar, so both cities fit into one trip. For business trips with several meetings in Ekibastuz and Pavlodar, book the car with waiting time — we will agree the timing when you book.",
    },
    timeAnswer: "About 5–6 hours one way (~440 km on the national highway).",
    extraFaq: [
      {
        q: "Can I go there and back on the same day?",
        a: "Yes, with a tight schedule it is possible — tell us your timing on WhatsApp when you book.",
      },
    ],
  },
  "transfer-astana-petropavlovsk": {
    city: "Petropavl (Petropavlovsk)",
    duration: "5–6 hours",
    short: "5–6 h",
    intro:
      "A private transfer from Astana to Petropavl (Petropavlovsk) in a Hyundai Staria LUXE is a comfortable ride with a driver to the north of Kazakhstan.",
    route:
      "The road from Astana to Petropavl goes north and takes 5–6 hours one way. Petropavl is on the way to Omsk, so you can continue into Russia in the same trip.",
    extra: {
      h2: "On the way",
      text: "The road follows the A-1 highway via Shchuchinsk, past Borovoe (Burabay) and through Kokshetau. You can stop for lunch in Borovoe or for a meeting in Kokshetau — just list all stops when you book. From Petropavl you can continue to Omsk, our international route.",
    },
    timeAnswer: "About 5–6 hours one way (~450 km on the northern highway).",
    extraFaq: [
      {
        q: "Can I continue to Omsk?",
        a: "Yes. Petropavl is on the way to Omsk — we can book the transfer straight to your final destination.",
      },
    ],
  },
  "transfer-astana-kostanay": {
    city: "Kostanay",
    duration: "6.5–7 hours",
    short: "6.5–7 h",
    intro:
      "A private transfer from Astana to Kostanay in a Hyundai Staria LUXE is a long-distance ride with a personal driver, with no changes.",
    route:
      "The road from Astana to Kostanay heads north-west and takes 6.5–7 hours one way. On a drive this long, one or two stops for rest and food are easy to arrange — just ask.",
    timeAnswer: "About 6.5–7 hours one way (~570 km).",
    extraFaq: [
      {
        q: "Can we stop on the way?",
        a: "Yes. Stops for rest and food are included on this route — just tell the driver.",
      },
    ],
  },
  "transfer-astana-temirtau": {
    city: "Temirtau",
    duration: "about 2.5 hours",
    short: "~2.5 h",
    intro:
      "A private transfer from Astana to Temirtau in a Hyundai Staria LUXE takes you door to door — most often for work: to the steel plant, contractors or meetings.",
    route:
      "Temirtau lies on the Astana–Karaganda highway, about 20–30 minutes before Karaganda. The road is a four-lane highway with no difficult sections, so the travel time is predictable — about 2.5 hours. Allow extra time in winter. If you need to go on to Karaganda, the route is easy to extend.",
    extra: {
      h2: "Popular ways to book",
      list: [
        "Business trip to industrial sites and back on the same day",
        "Guests or contractors met at Astana airport (NQZ) and driven straight to Temirtau",
        "Trip with waiting: the driver waits while your meetings run",
        "Temirtau and Karaganda in one trip",
      ],
    },
    timeAnswer: "About 2.5 hours on the Astana–Karaganda highway in normal conditions.",
    extraFaq: [
      {
        q: "Can I go and come back on the same day?",
        a: "Yes. The driver can wait for you and drive you back — we agree the waiting price on WhatsApp in advance.",
      },
      {
        q: "Can we also stop in Karaganda?",
        a: "Yes, Temirtau is on the way to Karaganda. List all stops when you book and we will price the full route.",
      },
    ],
  },
  "transfer-astana-ekibastuz": {
    city: "Ekibastuz",
    duration: "about 5 hours",
    short: "~5 h",
    intro:
      "A private transfer from Astana to Ekibastuz in a Hyundai Staria LUXE is a direct ride with a driver to the energy centre of the Pavlodar region.",
    route:
      "Ekibastuz lies east of Astana on the Astana–Pavlodar highway, about 130 km before Pavlodar. The drive takes about 5 hours, with one convenient stop for coffee and fuel. If you need to go on to Pavlodar, the trip can be extended without changing cars.",
    extra: {
      h2: "Who it suits",
      list: [
        "Engineers and specialists travelling to coal mines and power stations",
        "Teams of several people: the Staria seats up to 6 passengers with luggage",
        "Travellers who land in Astana and want to go straight to Ekibastuz",
        "Families who find the train inconvenient with children and luggage",
      ],
    },
    timeAnswer: "About 5 hours one way (~400 km on the highway towards Pavlodar).",
    extraFaq: [
      {
        q: "Can the trip continue to Pavlodar?",
        a: "Yes, Ekibastuz is on the way to Pavlodar. Tell us your final destination when you book and we will price the whole route.",
      },
    ],
  },
  "transfer-astana-shchuchinsk": {
    city: "Shchuchinsk",
    duration: "2.5–3 hours",
    short: "2.5–3 h",
    intro:
      "A private transfer from Astana to Shchuchinsk in a Hyundai Staria LUXE takes you to Lake Shchuchye and the Burabay resort area — to sanatoriums, hotels and holiday homes.",
    route:
      "The road follows the A-1 highway towards Kokshetau. Shchuchinsk is the first large town of the resort area, about 20 km from the village of Burabay (Borovoe). The drive takes 2.5–3 hours; on summer Fridays and holidays traffic leaving Astana can be heavy.",
    extra: {
      h2: "Where we drive",
      list: [
        "Sanatoriums and holiday resorts on Lake Shchuchye",
        "Hotels and holiday homes around Shchuchinsk",
        "On to Burabay (Borovoe) or Kokshetau",
        "Back to Astana or straight to Astana airport (NQZ)",
      ],
    },
    timeAnswer: "About 2.5–3 hours on the A-1 highway towards Kokshetau.",
    extraFaq: [
      {
        q: "Can you drive me right to the sanatorium?",
        a: "Yes. Give us the address or the name of the sanatorium — we drop you at the entrance and help with luggage.",
      },
      {
        q: "Can I book the return trip for another date?",
        a: "Yes. Book the return transfer now or later — just send the date and time on WhatsApp.",
      },
    ],
  },
  "transfer-astana-stepnogorsk": {
    city: "Stepnogorsk",
    duration: "2.5–3 hours",
    short: "2.5–3 h",
    intro:
      "A private transfer from Astana to Stepnogorsk in a Hyundai Staria LUXE takes you with a driver to the north-east of the Akmola region.",
    route:
      "Stepnogorsk lies north-east of Astana. There is no direct motorway and part of the route runs on regional roads, so allow 2.5–3 hours one way, and more in winter. The driver checks the road and weather conditions in advance.",
    extra: {
      h2: "When a transfer is convenient",
      list: [
        "Business trips to Stepnogorsk industrial sites",
        "Pick-up at Astana airport (NQZ) and straight on to Stepnogorsk",
        "Visiting relatives with luggage and children",
        "There and back in one day, with the driver waiting",
      ],
    },
    timeAnswer: "About 2.5–3 hours one way; in winter it may take longer.",
    extraFaq: [
      {
        q: "Can I return to Astana on the same day?",
        a: "Yes. The driver waits and drives you back — we agree the waiting terms when you book.",
      },
    ],
  },
};

for (const d of DIRECTIONS) {
  if (!EN_TEXT[d.slug] && EN_INPUT[d.slug]) EN_TEXT[d.slug] = enText(d, EN_INPUT[d.slug]);
}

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
