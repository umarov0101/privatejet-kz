import type { Locale } from "@/i18n/dictionaries";
import { ADDRESS_RU } from "@/i18n/dictionaries";
import { KM_RATE } from "@/content/rate";

/**
 * Текстовые блоки для страниц «Автопарк» и «Контакты». Раньше на этих страницах
 * было 60–170 слов, и Google относил их к «обнаружена/просканирована, но не
 * проиндексирована». Факты и цены — только те, что уже есть на сайте.
 */

export type ExtraBlock = { h2: string; paragraphs?: string[]; list?: string[] };
export type PageExtra = {
  sections: ExtraBlock[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  linksTitle: string;
  links: { to: string; label: string }[];
};

export const FLEET_EXTRA: Record<Locale, PageExtra> = {
  ru: {
    sections: [
      {
        h2: "Единый автопарк Hyundai Staria LUXE",
        paragraphs: [
          "Организуем перевозки на любом количестве идентичных Hyundai Staria — от индивидуальных поездок до масштабных мероприятий. Единый модельный ряд, одинаковый уровень комфорта и возможность оперативно увеличить количество автомобилей под ваш запрос. На любой заказ приезжает чёрная Staria LUXE в той же комплектации, что на фото, а для делегации или свадьбы мы подаём колонну из одинаковых машин.",
          "Перед каждым выездом машину моют и проверяют. В салоне нет посторонних запахов, есть вода для пассажиров, зарядка для телефонов и Wi-Fi.",
        ],
      },
      {
        h2: "Что в салоне",
        list: [
          "Капитанские кожаные кресла второго ряда с подогревом и выдвижными оттоманками",
          "Свободный проход между креслами и запас по высоте — можно встать и пересесть",
          "Многозонный климат-контроль и панорамный люк",
          "Тонировка со шторками — приватность для звонков и переговоров",
          "Wi-Fi и зарядка USB-C / Type-A для каждого пассажира",
          "До 6 пассажиров с багажом в одной машине",
          "Детское кресло или бустер — бесплатно, по возрасту ребёнка",
        ],
      },
      {
        h2: "Для каких поездок подходит",
        paragraphs: [
          "Staria LUXE — представительский минивэн для VIP-трансфера: встреча в аэропорту NQZ с табличкой, деловые поездки по Астане, встреча делегаций, свадебный кортеж, поездки в Боровое, Караганду, Кокшетау и другие города. В отличие от седана, в нём свободно едут 4–6 человек с чемоданами, и каждый сидит в отдельном кресле.",
          `Цены: трансфер по Астане и из аэропорта — от 25 000 ₸, почасовая аренда — от 15 000 ₸/час (минимум 3 часа), полный день — 150 000 ₸ за 12 часов, межгород — от ${KM_RATE} ₸/км, топливо и платные трассы уже включены. Машину также можно арендовать без водителя.`,
        ],
      },
    ],
    faqTitle: "Вопросы об автопарке",
    faq: [
      {
        q: "Сколько машин в автопарке?",
        a: "Основной автомобиль — Hyundai Staria LUXE: подаём столько одинаковых машин, сколько нужно, от одной до кортежа. Кроме того, для заказа доступны VIP-седаны Mercedes, внедорожники, микроавтобус Mercedes-Benz Sprinter и автобусы до 50 мест — напишите в WhatsApp дату и количество гостей.",
      },
      {
        q: "Сколько пассажиров помещается в Staria LUXE?",
        a: "До 6 пассажиров с багажом. Во втором ряду — отдельные капитанские кресла с оттоманками.",
      },
      {
        q: "Приедет именно та машина, что на фото?",
        a: "Да. Модель подтверждаем при бронировании, и приедет именно она. Если заказываете несколько Staria LUXE, все машины будут одной комплектации.",
      },
    ],
    linksTitle: "Заказать машину",
    links: [
      { to: "/miniven-s-voditelem", label: "Минивэн с водителем" },
      { to: "/airport", label: "Трансфер из аэропорта" },
      { to: "/vstrecha-delegaciy", label: "Встреча делегаций" },
      { to: "/svadebnyy-kortezh", label: "Свадебный кортеж" },
      { to: "/arenda-hyundai-staria", label: "Аренда Hyundai Staria" },
      { to: "/directions", label: "Трансфер по направлениям" },
    ],
  },
  kz: {
    sections: [
      {
        h2: "Hyundai Staria LUXE бірыңғай автопаркі",
        paragraphs: [
          "Кез келген санды бірдей Hyundai Staria көліктерімен тасымал ұйымдастырамыз — жеке сапарлардан ауқымды іс-шараларға дейін. Бірыңғай модельдік қатар, бірдей жайлылық деңгейі және сұранысыңызға қарай көлік санын жедел көбейту мүмкіндігі. Кез келген тапсырысқа суреттегідей комплектациядағы қара Staria LUXE келеді, ал делегацияға немесе тойға бірдей көліктер колоннасын береміз.",
          "Әр шығар алдында көлік жуылып, тексеріледі. Салонда жолаушыларға су, телефон қуаттағыш және Wi-Fi бар.",
        ],
      },
      {
        h2: "Салонда не бар",
        list: [
          "Жылытуы мен оттоманкасы бар екінші қатардағы былғары капитан креслолары",
          "Көп аймақты климат-бақылау және панорамалық люк",
          "Перделі тонировка — қоңыраулар мен келіссөздерге оңашалық",
          "Әр жолаушыға Wi-Fi және USB-C / Type-A қуаттандыру",
          "Бір көлікте багажымен 6 жолаушыға дейін",
          "Балалар креслосы немесе бустер — тегін",
        ],
      },
      {
        h2: "Қандай сапарларға лайық",
        paragraphs: [
          `Staria LUXE — VIP трансферге арналған өкілдік минивэн: NQZ әуежайында тақтайшамен қарсы алу, Астана бойынша іскерлік сапарлар, делегацияларды қарсы алу, той кортежі, Бурабайға, Қарағандыға, Көкшетауға сапарлар. Бағалар: Астана бойынша және әуежайдан 25 000 ₸-ден, сағаттық 15 000 ₸/сағ-тан, толық күн 12 сағатқа 150 000 ₸, қалааралық ${KM_RATE} ₸/км-ден, жанармай мен ақылы жолдар бағаға кіреді.`,
        ],
      },
    ],
    faqTitle: "Автопарк туралы сұрақтар",
    faq: [
      {
        q: "Автопаркте қанша көлік бар?",
        a: "Негізгі көлік — Hyundai Staria LUXE: бірдей көліктерді қажетінше береміз, біреуден кортежге дейін. Сонымен қатар VIP-седандар Mercedes, жол талғамайтын көліктер, Mercedes-Benz Sprinter шағын автобусы және 50 орынға дейінгі автобустар бар.",
      },
      {
        q: "Staria LUXE-ке қанша жолаушы сыяды?",
        a: "Багажымен 6 жолаушыға дейін, екінші қатарда жеке капитан креслолары.",
      },
    ],
    linksTitle: "Көлікке тапсырыс беру",
    links: [
      { to: "/kz/airport", label: "Әуежайдан трансфер" },
      { to: "/kz/directions", label: "Бағыттар бойынша трансфер" },
      { to: "/kz/services", label: "Қызметтер мен бағалар" },
    ],
  },
  en: {
    sections: [
      {
        h2: "A unified fleet of Hyundai Staria LUXE",
        paragraphs: [
          "We provide transport on any number of identical Hyundai Staria vans — from individual rides to large-scale events. One model line, the same level of comfort and the ability to add more cars quickly to match your request. The car that arrives is a black Staria LUXE in the same trim you see in the photos, and for delegations or weddings we send a matching convoy.",
          "Every car is washed and checked before each trip. Water, phone charging and Wi-Fi are on board.",
        ],
      },
      {
        h2: "Inside the cabin",
        list: [
          "Second-row leather captain's seats with heating and ottomans",
          "Multi-zone climate control and a panoramic sunroof",
          "Tinted windows with curtains for private calls and meetings",
          "Wi-Fi and USB-C / Type-A charging for every passenger",
          "Up to 6 passengers with luggage",
          "Child seats and boosters free of charge",
        ],
      },
      {
        h2: "What it is used for",
        paragraphs: [
          `The Staria LUXE is an executive minivan for VIP transfers: meet & greet at NQZ airport, business days in Astana, delegations, wedding convoys and trips to Borovoe (Burabay) and other cities. Prices: city and airport transfers from 25 000 ₸, hourly from 15 000 ₸/hour (3 hours minimum), full day 150 000 ₸ for 12 hours, intercity from ${KM_RATE} ₸/km with fuel and tolls included.`,
        ],
      },
    ],
    faqTitle: "Fleet FAQ",
    faq: [
      {
        q: "How many cars do you have?",
        a: "Our main vehicle is the Hyundai Staria LUXE: we send as many identical vans as you need, from one to a motorcade. We also provide Mercedes VIP sedans, SUVs, a Mercedes-Benz Sprinter minibus and coaches for up to 50 passengers.",
      },
      {
        q: "How many passengers fit in a Staria LUXE?",
        a: "Up to 6 passengers with luggage, in individual captain's seats in the second row.",
      },
    ],
    linksTitle: "Book a car",
    links: [
      { to: "/en/airport", label: "Airport transfer" },
      { to: "/en/transfer-astana-borovoe", label: "Transfer to Borovoe" },
      { to: "/en/services", label: "Services & prices" },
    ],
  },
};

export const CONTACT_EXTRA: Record<Locale, PageExtra> = {
  ru: {
    sections: [
      {
        h2: "Как заказать VIP-трансфер",
        list: [
          "Напишите в WhatsApp или позвоните: дата, время, адрес подачи и куда ехать",
          "Для встречи в аэропорту добавьте номер рейса и имя пассажира для таблички",
          "Укажите число пассажиров, багаж и возраст детей — подготовим детские кресла бесплатно",
          "Мы подтверждаем машину и фиксируем цену — обычно за несколько минут",
          "В день поездки пришлём контакт водителя; он приедет за 5 минут до назначенного времени",
        ],
      },
      {
        h2: "Когда мы на связи",
        paragraphs: [
          "Принимаем заказы и выполняем поездки круглосуточно, без выходных и без доплаты за ночное время. Срочный трансфер можно заказать день в день, если есть свободная машина; на выходные, праздники и поездки в Боровое лучше бронировать за 1–2 дня.",
          `Офис: ${ADDRESS_RU}. Машину подаём к любому адресу в Астане, в аэропорт NQZ и на вокзал Нурлы Жол.`,
        ],
      },
    ],
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Как быстро вы отвечаете?",
        a: "Обычно в течение нескольких минут в WhatsApp, в любое время суток.",
      },
      {
        q: "Можно ли заказать трансфер для другого человека?",
        a: "Да. Пришлите имя гостя и номер рейса — водитель встретит его с табличкой, а мы сообщим вам, когда гость сядет в машину.",
      },
      {
        q: "Как оплатить?",
        a: "Способ оплаты согласуем при бронировании в WhatsApp.",
      },
    ],
    linksTitle: "Услуги и цены",
    links: [
      { to: "/airport", label: "Трансфер из аэропорта" },
      { to: "/services", label: "Все услуги и цены" },
      { to: "/directions", label: "Трансфер в другие города" },
      { to: "/fleet", label: "Автопарк" },
    ],
  },
  kz: {
    sections: [
      {
        h2: "VIP трансферге қалай тапсырыс беруге болады",
        list: [
          "WhatsApp-қа жазыңыз немесе қоңырау шалыңыз: күні, уақыты, мекенжайы және баратын жер",
          "Әуежайда қарсы алу үшін рейс нөмірін және тақтайшаға жолаушының атын қосыңыз",
          "Жолаушылар санын, багажды және балалардың жасын көрсетіңіз — балалар креслосы тегін",
          "Көлікті растап, бағаны бекітеміз — әдетте бірнеше минутта",
          "Сапар күні жүргізушінің байланысын жібереміз",
        ],
      },
      {
        h2: "Біз қашан байланыстамыз",
        paragraphs: [
          "Тапсырыстарды тәулік бойы, демалыссыз және түнгі қосымша ақысыз қабылдаймыз. Демалыс күндері, мерекелерде және Бурабайға сапарларға 1–2 күн бұрын брондаған дұрыс.",
        ],
      },
    ],
    faqTitle: "Жиі қойылатын сұрақтар",
    faq: [
      {
        q: "Басқа адамға трансферге тапсырыс беруге бола ма?",
        a: "Иә. Қонақтың аты мен рейс нөмірін жіберіңіз — жүргізуші тақтайшамен қарсы алады.",
      },
    ],
    linksTitle: "Қызметтер мен бағалар",
    links: [
      { to: "/kz/airport", label: "Әуежайдан трансфер" },
      { to: "/kz/services", label: "Барлық қызметтер" },
      { to: "/kz/directions", label: "Басқа қалаларға трансфер" },
    ],
  },
  en: {
    sections: [
      {
        h2: "How to book a VIP transfer",
        list: [
          "Message us on WhatsApp or call: date, time, pickup address and destination",
          "For an airport pickup, add the flight number and the name for the sign",
          "Tell us the number of passengers, luggage and children's ages — child seats are free",
          "We confirm the car and fix the price, usually within minutes",
          "On the day, we send you the driver's contact",
        ],
      },
      {
        h2: "When we are available",
        paragraphs: [
          "We take bookings and drive 24/7, with no night surcharge. For weekends, holidays and trips to Borovoe, book 1–2 days ahead.",
        ],
      },
    ],
    faqTitle: "FAQ",
    faq: [
      {
        q: "Can I book a transfer for someone else?",
        a: "Yes. Send the guest's name and flight number — the driver meets them with a name sign and we let you know when they are in the car.",
      },
    ],
    linksTitle: "Services & prices",
    links: [
      { to: "/en/airport", label: "Airport transfer" },
      { to: "/en/services", label: "All services" },
      { to: "/en/fleet", label: "Our fleet" },
    ],
  },
};
