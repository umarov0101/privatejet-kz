import type { Locale } from "@/i18n/dictionaries";
import { KM_RATE } from "@/content/rate";

/**
 * Дополнительный контент страницы аэропорта (/airport, /kz/airport, /en/airport):
 * таблица цен, разделы и ссылки на маршруты. Цены — только из тарифов сайта.
 */

type Block = { h2: string; paragraphs: string[] };

export type AirportExtra = {
  priceTitle: string;
  priceHead: [string, string];
  priceRows: [string, string][];
  priceNote: string;
  sections: Block[];
  routesTitle: string;
  routes: { to: string; label: string }[];
};

export const AIRPORT_EXTRA: Record<Locale, AirportExtra> = {
  ru: {
    priceTitle: "Цены на трансфер из аэропорта и в аэропорт",
    priceHead: ["Маршрут или услуга", "Цена"],
    priceRows: [
      ["Аэропорт NQZ — адрес в Астане", "от 25 000 ₸"],
      ["Адрес в Астане — аэропорт NQZ (на вылет)", "от 25 000 ₸"],
      ["Аэропорт NQZ — вокзал Нурлы Жол", "от 25 000 ₸"],
      ["Аэропорт NQZ — другой город", `от ${KM_RATE} ₸/км`],
      ["Встреча + поездки по городу (почасовая, минимум 3 часа)", "от 15 000 ₸/час"],
      ["Ожидание после посадки", "до 60 минут бесплатно"],
      ["Несколько машин для группы или делегации", "уточняйте в WhatsApp"],
    ],
    priceNote:
      "Точная цена зависит от района назначения — назовите адрес в WhatsApp, и мы зафиксируем сумму. Ночью и рано утром — без доплаты.",
    sections: [
      {
        h2: "Такси из аэропорта Астаны или трансфер",
        paragraphs: [
          "Такси из аэропорта Астаны заказывают в приложении после прилёта: цена зависит от спроса и времени суток, машина — любая из доступных, ждать водителя приходится уже с багажом. Трансфер бронируется заранее: цена от 25 000 ₸ фиксируется при заказе, водитель встречает в зале прилёта с табличкой, а Hyundai Staria LUXE вмещает до 6 пассажиров с багажом.",
          "Трансфер удобнее, когда важны время и спокойствие: деловая встреча сразу после рейса, семья с детьми и чемоданами, гость, который впервые в Астане, или поздний ночной прилёт. Ночью цена та же — без доплаты.",
        ],
      },
      {
        h2: "Сколько ехать из аэропорта до центра",
        paragraphs: [
          "Аэропорт Нурсултан Назарбаев (NQZ) находится примерно в 16–17 км от центра Астаны. На машине дорога обычно занимает около 30 минут, в часы пик и в непогоду — дольше.",
        ],
      },
      {
        h2: "Где вас встретит водитель",
        paragraphs: [
          "Водитель ждёт в зале прилёта аэропорта Астаны с табличкой, на которой написано ваше имя или название компании. После посадки напишите нам в WhatsApp — подскажем, где именно стоит водитель, и пришлём его контакт. Он поможет с чемоданами и проводит до машины на парковке.",
          "Встречаем пассажиров регулярных рейсов и бизнес-авиации. Если встречаете гостя, пришлите его имя и номер рейса — табличку подготовим заранее, а вам сообщим, когда гость сядет в машину.",
        ],
      },
      {
        h2: "Если рейс задержали или прилетел раньше",
        paragraphs: [
          "Мы следим за рейсом по номеру и подстраиваем подачу под фактическое время посадки, а не под расписание. Перезванивать и переносить заказ не нужно. Ожидание до 60 минут после фактической посадки бесплатно — этого обычно хватает на паспортный контроль и получение багажа.",
        ],
      },
      {
        h2: "Трансфер в аэропорт на вылет",
        paragraphs: [
          "Подаём машину к дому, отелю или офису к согласованному времени — за 5 минут до него водитель уже на месте. Время подачи подскажем с запасом, чтобы вы спокойно успели на регистрацию. Стоимость поездки в аэропорт такая же, как из аэропорта, — от 25 000 ₸.",
        ],
      },
      {
        h2: "Для семей, групп и делегаций",
        paragraphs: [
          "В Hyundai Staria LUXE до 6 пассажиров с багажом, капитанские кресла и климат-контроль — после перелёта можно спокойно отдохнуть. Детское кресло или бустер предоставляем бесплатно: укажите возраст ребёнка при заказе.",
          "Для группы больше шести человек подаём несколько одинаковых машин. Для делегаций координируем встречу нескольких рейсов и подачу машин — подробнее на странице о встрече делегаций.",
        ],
      },
      {
        h2: "Из аэропорта сразу в другой город",
        paragraphs: [
          `Если после прилёта вам нужно в Боровое, Щучинск, Караганду или другой город, водитель встретит в аэропорту и отвезёт сразу туда — без заезда в Астану и пересадок. Междугородние поездки считаем по тарифу от ${KM_RATE} ₸/км; ориентиры по сумме есть на страницах направлений.`,
        ],
      },
    ],
    routesTitle: "Популярные маршруты из аэропорта",
    routes: [
      { to: "/transfer-vokzal-nurly-zhol", label: "Аэропорт — вокзал Нурлы Жол" },
      { to: "/transfer-astana-borovoe", label: "Аэропорт — Боровое" },
      { to: "/transfer-astana-shchuchinsk", label: "Аэропорт — Щучинск" },
      { to: "/transfer-astana-karaganda", label: "Аэропорт — Караганда" },
      { to: "/vstrecha-delegaciy", label: "Встреча делегаций" },
      { to: "/miniven-s-voditelem", label: "Минивэн с водителем" },
    ],
  },
  kz: {
    priceTitle: "Әуежайдан және әуежайға трансфер бағасы",
    priceHead: ["Бағыт немесе қызмет", "Баға"],
    priceRows: [
      ["NQZ әуежайы — Астанадағы мекенжай", "25 000 ₸-ден"],
      ["Астанадағы мекенжай — NQZ әуежайы (ұшуға)", "25 000 ₸-ден"],
      ["NQZ әуежайы — Нұрлы Жол вокзалы", "25 000 ₸-ден"],
      ["NQZ әуежайы — басқа қала", `${KM_RATE} ₸/км-ден`],
      ["Қарсы алу + қала бойынша сапарлар (сағаттық, кемінде 3 сағат)", "15 000 ₸/сағ-тан"],
      ["Қонғаннан кейін күту", "60 минутқа дейін тегін"],
      ["Топқа немесе делегацияға бірнеше көлік", "WhatsApp-та нақтылаңыз"],
    ],
    priceNote:
      "Нақты баға баратын ауданға байланысты — мекенжайды WhatsApp-қа жазыңыз, соманы бекітеміз. Түнде және таңертең ерте — қосымша ақысыз.",
    sections: [
      {
        h2: "Жүргізуші сізді қай жерде қарсы алады",
        paragraphs: [
          "Жүргізуші Астана әуежайының келу залында атыңыз немесе компания атауы жазылған тақтайшамен күтеді. Ұшақ қонғаннан кейін WhatsApp-қа жазыңыз — жүргізушінің қай жерде тұрғанын айтып, байланысын жібереміз. Ол чемодандарға көмектесіп, тұрақтағы көлікке дейін шығарып салады.",
          "Тұрақты рейстер мен бизнес-авиация жолаушыларын қарсы аламыз. Қонақты қарсы алсаңыз, оның аты мен рейс нөмірін жіберіңіз — тақтайшаны алдын ала дайындаймыз, ал қонақ көлікке отырғанда сізге хабарлаймыз.",
        ],
      },
      {
        h2: "Рейс кешіксе немесе ерте келсе",
        paragraphs: [
          "Рейсті нөмірі бойынша бақылап, көлікті кесте бойынша емес, нақты қону уақытына қарай береміз. Қайта қоңырау шалудың немесе тапсырысты ауыстырудың қажеті жоқ. Нақты қонғаннан кейін 60 минутқа дейін күту тегін — әдетте бұл төлқұжат бақылауы мен багаж алуға жетеді.",
        ],
      },
      {
        h2: "Ұшуға әуежайға трансфер",
        paragraphs: [
          "Көлікті үйге, қонақүйге немесе кеңсеге келісілген уақытқа береміз — жүргізуші 5 минут бұрын орнында болады. Тіркеуге асықпай үлгеру үшін беру уақытын қормен ұсынамыз. Әуежайға сапардың құны әуежайдан сапармен бірдей — 25 000 ₸-ден.",
        ],
      },
      {
        h2: "Отбасыларға, топтарға және делегацияларға",
        paragraphs: [
          "Hyundai Staria LUXE-те багажымен 6 жолаушыға дейін, капитан креслолары мен климат-бақылау бар — ұшудан кейін тынығуға болады. Балалар креслосы немесе бустер тегін: тапсырыс бергенде баланың жасын көрсетіңіз.",
          "Алты адамнан көп топқа бірнеше бірдей көлік береміз. Делегациялар үшін бірнеше рейсті қарсы алуды және көліктерді беруді үйлестіреміз.",
        ],
      },
      {
        h2: "Әуежайдан бірден басқа қалаға",
        paragraphs: [
          `Қонғаннан кейін Бурабайға, Щучинскіге, Қарағандыға немесе басқа қалаға бару керек болса, жүргізуші әуежайда қарсы алып, бірден сонда апарады — Астанаға соқпай, ауыстырусыз. Қалааралық сапарлар ${KM_RATE} ₸/км-ден есептеледі; сома бойынша бағдар бағыттар беттерінде бар.`,
        ],
      },
    ],
    routesTitle: "Әуежайдан танымал бағыттар",
    routes: [
      { to: "/kz/transfer-astana-borovoe", label: "Әуежай — Бурабай" },
      { to: "/kz/transfer-astana-shchuchinsk", label: "Әуежай — Щучинск" },
      { to: "/kz/transfer-astana-karaganda", label: "Әуежай — Қарағанды" },
      { to: "/kz/transfer-astana-kokshetau", label: "Әуежай — Көкшетау" },
      { to: "/kz/directions", label: "Барлық бағыттар" },
      { to: "/kz/services", label: "Барлық қызметтер мен бағалар" },
    ],
  },
  en: {
    priceTitle: "Airport transfer prices",
    priceHead: ["Route or service", "Price"],
    priceRows: [
      ["NQZ airport — address in Astana", "from 25 000 ₸"],
      ["Address in Astana — NQZ airport (departure)", "from 25 000 ₸"],
      ["NQZ airport — Nurly Zhol railway station", "from 25 000 ₸"],
      ["NQZ airport — another city", `from ${KM_RATE} ₸/km`],
      ["Meet & greet + city driving (hourly, 3 hours minimum)", "from 15 000 ₸/hour"],
      ["Waiting after landing", "up to 60 minutes free"],
      ["Several cars for a group or delegation", "ask on WhatsApp"],
    ],
    priceNote:
      "The exact price depends on your destination — send the address on WhatsApp and we will fix the total. No night surcharge.",
    sections: [
      {
        h2: "Where your driver meets you",
        paragraphs: [
          "Your driver waits in the arrivals hall of Astana airport holding a sign with your name or company name. After landing, message us on WhatsApp — we will tell you exactly where the driver is standing and share their contact. The driver helps with your luggage and walks you to the car.",
          "We meet passengers of scheduled flights and business aviation. If you are booking for a guest, send their name and flight number — we prepare the sign in advance and let you know when the guest is in the car.",
        ],
      },
      {
        h2: "If your flight is delayed or early",
        paragraphs: [
          "We track your flight by its number and adjust the pickup to the actual landing time, not the schedule. No need to call or rebook. Waiting up to 60 minutes after the actual landing is free — usually enough for passport control and baggage claim.",
        ],
      },
      {
        h2: "Transfer to the airport for departure",
        paragraphs: [
          "We pick you up at your home, hotel or office at the agreed time — the driver arrives 5 minutes early. We suggest a pickup time with a buffer so you reach check-in without rushing. A ride to the airport costs the same as from the airport — from 25 000 ₸.",
        ],
      },
      {
        h2: "Families, groups and delegations",
        paragraphs: [
          "The Hyundai Staria LUXE seats up to 6 passengers with luggage in captain's chairs with climate control — a comfortable ride after a long flight. Child seats and boosters are free: tell us the child's age when booking.",
          "For groups larger than six we send several identical cars, and for delegations we coordinate pickups across several flights.",
        ],
      },
      {
        h2: "From the airport straight to another city",
        paragraphs: [
          `If you are heading to Borovoe (Burabay), Shchuchinsk, Karaganda or another city, your driver meets you at the airport and takes you straight there — no stop in Astana and no change of car. Intercity trips are charged from ${KM_RATE} ₸/km.`,
        ],
      },
    ],
    routesTitle: "Popular routes from the airport",
    routes: [
      { to: "/en/transfer-astana-borovoe", label: "Airport — Borovoe (Burabay)" },
      { to: "/en/transfer-astana-karaganda", label: "Airport — Karaganda" },
      { to: "/en/transfer-astana-kokshetau", label: "Airport — Kokshetau" },
      { to: "/en/directions", label: "All intercity routes" },
      { to: "/en/services", label: "All services & prices" },
      { to: "/en/fleet", label: "Our Hyundai Staria LUXE fleet" },
    ],
  },
};
