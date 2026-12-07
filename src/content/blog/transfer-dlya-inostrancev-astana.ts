import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-airport-meet.webp";

export const transferDlyaInostrancevAstana: Post = {
  slug: "transfer-dlya-inostrancev-astana",
  date: "2026-12-07",
  updated: "2026-12-07",
  image: cover,
  imageWidth: 1536,
  imageHeight: 1024,
  minutes: 5,
  related: [
    "vstrecha-v-aeroportu-nqz",
    "iz-aeroporta-astany-v-centr",
    "vstrecha-delegaciy-korporativnyy-transfer",
  ],
  service: "airport",
  orderSlugs: ["miniven-s-voditelem", "vstrecha-delegaciy"],
  t: {
    ru: {
      title:
        "Трансфер для иностранных гостей в Астане: как заказать, оплатить и общаться с водителем",
      tldr: "Иностранного гостя водитель встречает в зале прилёта аэропорта Астаны с табличкой, помогает с багажом и везёт в отель на Hyundai Staria LUXE. Заказ — в WhatsApp, можно на английском. Оплата переводом на карту Visa to Visa, через PayPal или наличными в ₸, $, € или ₽. Водители говорят на базовом английском, для сложных вопросов используют переводчик в смартфоне.",
      description:
        "VIP-трансфер для иностранцев в Астане: встреча в аэропорту с табличкой, оплата PayPal, картой или наличными в долларах и евро, общение с водителем на английском. Как заказать.",
      body: [
        {
          type: "p",
          text: "Когда в Астану прилетает иностранный партнёр, артист или турист, первое впечатление о городе складывается по дороге из аэропорта. Гостю важно, чтобы его встретили, поняли и довезли без лишних вопросов. Рассказываем, как мы организуем такие поездки — эту статью удобно переслать ассистенту или самому гостю.",
        },
        { type: "h2", text: "Как проходит встреча" },
        {
          type: "ol",
          items: [
            "Вы или гость присылаете в WhatsApp номер рейса, имя для таблички, адрес отеля и число пассажиров.",
            "Мы подтверждаем машину и сумму и присылаем контакт водителя.",
            "Водитель отслеживает рейс и ждёт в зале прилёта с табличкой, на которой имя гостя латиницей.",
            "Помогает с багажом и провожает к машине у выхода.",
            "Высаживает у входа в отель, офис или на площадку мероприятия.",
          ],
        },
        { type: "h2", text: "На каком языке общаться с водителем" },
        {
          type: "p",
          text: "У наших водителей есть базовые навыки разговорного английского — поздороваться, уточнить маршрут, договориться об остановке. Если нужно обсудить что-то подробнее, водитель использует мобильное приложение-переводчик на смартфоне. Современные технологии позволяют легко решать языковые вопросы, поэтому отсутствие свободного английского не мешает комфортной поездке.",
        },
        {
          type: "p",
          text: "Совет: пришлите адрес отеля или встречи текстом заранее — так водитель заложит маршрут, и в дороге ничего не придётся объяснять.",
        },
        { type: "h2", text: "Как оплатить" },
        {
          type: "ul",
          items: [
            "💳 Перевод на карту Visa to Visa",
            "🌐 PayPal — удобно для гостей и компаний из-за рубежа",
            "💵 Наличными — ₸ / $ / € / ₽",
          ],
        },
        {
          type: "p",
          text: "Сумму фиксируем при бронировании, и в дороге она не меняется. Оплатить может как сам гость, так и принимающая сторона.",
        },
        { type: "h2", text: "Сколько стоит" },
        {
          type: "table",
          head: ["Услуга", "Цена за машину"],
          rows: [
            ["Аэропорт — отель в Астане", "от 25 000 ₸"],
            ["Почасовая аренда с водителем", "от 15 000 ₸/час, минимум 3 часа"],
            ["Полный день (12 часов)", "150 000 ₸"],
            ["Поездка в другой город в одну сторону", "500 ₸/км"],
          ],
        },
        {
          type: "p",
          text: "В машине до 6 пассажиров с багажом. Вода, Wi-Fi, зарядка и детское кресло — бесплатно. Работаем 24/7, ночью без доплаты.",
        },
        { type: "h2", text: "Когда это особенно удобно" },
        {
          type: "ul",
          items: [
            "Деловой визит: встреча в аэропорту, переезды между встречами, обратно на рейс",
            "Делегация или группа гостей — несколько одинаковых машин с единым таймингом",
            "Поздний или ночной прилёт, когда гость впервые в городе",
            "Поездка в Боровое или другой город сразу из аэропорта",
          ],
        },
      ],
      faq: [
        {
          q: "Водитель говорит по-английски?",
          a: "У водителей есть базовые навыки разговорного английского. Для подробного общения используется переводчик на смартфоне — этого достаточно для комфортной поездки.",
        },
        {
          q: "Можно оплатить в долларах или евро?",
          a: "Да, наличными в ₸, $, € или ₽. Также можно оплатить через PayPal или переводом на карту Visa to Visa.",
        },
        {
          q: "Как водитель найдёт гостя в аэропорту?",
          a: "Водитель ждёт в зале прилёта с табличкой, на которой имя гостя латиницей, и отслеживает рейс, если он задерживается.",
        },
        {
          q: "Может ли заказ оформить компания, а не сам гость?",
          a: "Да. Принимающая сторона присылает данные гостя и рейс, оплачивает поездку и получает подтверждение в WhatsApp.",
        },
      ],
    },
    kz: {
      title: "Астанада шетелдік қонақтарға трансфер: тапсырыс, төлем және жүргізушімен сөйлесу",
      tldr: "Шетелдік қонақты жүргізуші Астана әуежайының келу залында тақтайшамен қарсы алып, Hyundai Staria LUXE-пен қонақүйге жеткізеді. Төлем: Visa to Visa картаға аударым, PayPal немесе қолма-қол ₸, $, € не ₽. Жүргізушілер негізгі ағылшын тілінде сөйлейді, күрделі сұрақтарға смартфондағы аудармашыны қолданады.",
      description:
        "Астанада шетелдіктерге VIP трансфер: әуежайда тақтайшамен қарсы алу, PayPal, картамен немесе долларда, еуромен қолма-қол төлеу, жүргізушімен ағылшынша сөйлесу.",
      body: [
        {
          type: "p",
          text: "Жүргізуші рейсті бақылап, келу залында қонақтың аты латынша жазылған тақтайшамен күтеді, багажға көмектесіп, қонақүйдің кіреберісіне дейін жеткізеді.",
        },
        { type: "h2", text: "Қай тілде сөйлесуге болады" },
        {
          type: "p",
          text: "Біздің жүргізушілердің ағылшын тілінде негізгі сөйлесу дағдылары бар. Толығырақ сөйлесу қажет болса, смартфондағы аудармашы-қосымша қолданылады. Бұл шетелдік қонақтарға жайлы қызмет көрсетуге кедергі емес.",
        },
        { type: "h2", text: "Төлем тәсілдері" },
        {
          type: "ul",
          items: ["💳 Visa to Visa картаға аударым", "🌐 PayPal", "💵 Қолма-қол — ₸ / $ / € / ₽"],
        },
        {
          type: "table",
          head: ["Қызмет", "Көлікке баға"],
          rows: [
            ["Әуежай — Астанадағы қонақүй", "25 000 ₸-ден"],
            ["Сағаттық жалға алу", "15 000 ₸/сағ-тан, кемінде 3 сағат"],
            ["Толық күн (12 сағат)", "150 000 ₸"],
            ["Басқа қалаға бір бағытқа", "500 ₸/км"],
          ],
        },
      ],
      faq: [
        {
          q: "Жүргізуші ағылшынша сөйлей ме?",
          a: "Жүргізушілердің негізгі сөйлесу дағдылары бар, қажет болса смартфондағы аудармашы қолданылады.",
        },
        {
          q: "Долларда немесе еуромен төлеуге бола ма?",
          a: "Иә, қолма-қол ₸, $, € немесе ₽. Сондай-ақ PayPal немесе Visa to Visa аударымы.",
        },
      ],
    },
    en: {
      title: "Private Driver in Astana for Foreign Visitors: How to Book, Pay and Communicate",
      tldr: "Your driver meets you in the arrivals hall at Astana airport with a name sign, helps with luggage and takes you to your hotel in a Hyundai Staria LUXE. Book on WhatsApp in English. Pay by card transfer (Visa to Visa), PayPal or cash in ₸, $, € or ₽. Drivers speak basic conversational English and use a translation app for anything more detailed.",
      description:
        "Private driver and VIP airport transfer in Astana for foreigners: meet & greet with a name sign, pay by PayPal, card or cash in USD/EUR, English-speaking booking on WhatsApp.",
      body: [
        {
          type: "p",
          text: "Arriving in Astana for business, an event or a holiday? Here is how a private transfer with us works — from booking to drop-off — so you know exactly what to expect.",
        },
        { type: "h2", text: "How the airport pickup works" },
        {
          type: "ol",
          items: [
            "Send us your flight number, the name for the sign, your hotel and the number of passengers on WhatsApp — English is fine.",
            "We confirm the car and the price and send you the driver's contact.",
            "The driver tracks your flight and waits in the arrivals hall with your name in Latin letters.",
            "He helps with your luggage and walks you to the car.",
            "You are dropped off at the entrance of your hotel, office or venue.",
          ],
        },
        { type: "h2", text: "Does the driver speak English?" },
        {
          type: "p",
          text: "Our drivers have basic conversational English — enough for greetings, the route and stops. For anything more detailed they use a translation app on their smartphone. In practice, language is not a barrier to a comfortable ride.",
        },
        {
          type: "p",
          text: "Tip: send your hotel or meeting address in writing before the trip, so the route is set and nothing needs explaining on the way.",
        },
        { type: "h2", text: "How to pay" },
        {
          type: "ul",
          items: [
            "💳 Card transfer (Visa to Visa)",
            "🌐 PayPal — convenient for guests and companies abroad",
            "💵 Cash — ₸ / $ / € / ₽",
          ],
        },
        {
          type: "p",
          text: "The price is fixed when you book and does not change on the road. It can be paid by the guest or by the host company.",
        },
        { type: "h2", text: "Prices" },
        {
          type: "table",
          head: ["Service", "Price per car"],
          rows: [
            ["Airport — hotel in Astana", "from 25 000 ₸"],
            ["Hourly with driver", "from 15 000 ₸/hour, 3 hours minimum"],
            ["Full day (12 hours)", "150 000 ₸"],
            ["One way to another city", "500 ₸/km"],
          ],
        },
        {
          type: "p",
          text: "Up to 6 passengers with luggage. Water, Wi-Fi, charging and child seats are free. We work 24/7 with no night surcharge.",
        },
      ],
      faq: [
        {
          q: "Does the driver speak English?",
          a: "Drivers speak basic conversational English and use a translation app for detailed conversations.",
        },
        {
          q: "Can I pay in US dollars or euros?",
          a: "Yes, cash in ₸, $, € or ₽. You can also pay via PayPal or by card transfer (Visa to Visa).",
        },
        {
          q: "How will the driver find me at the airport?",
          a: "The driver waits in the arrivals hall with a sign showing your name in Latin letters and tracks your flight in case of delays.",
        },
      ],
    },
  },
};
