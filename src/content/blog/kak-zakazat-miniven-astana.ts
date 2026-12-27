import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-hotel-entrance.webp";

export const kakZakazatMinivenAstana: Post = {
  slug: "kak-zakazat-miniven-astana",
  date: "2026-12-27",
  updated: "2026-12-27",
  image: cover,
  imageWidth: 750,
  imageHeight: 1000,
  minutes: 3,
  related: ["arenda-minivena-astana-ceny", "kak-vybrat-vip-miniven", "pochasovaya-arenda-minivena"],
  service: "fleet",
  orderSlugs: ["miniven-s-voditelem", "fleet"],
  t: {
    ru: {
      title: "Как заказать минивэн с водителем в Астане за 5 минут",
      description:
        "Как заказать минивэн с водителем в Астане: что написать менеджеру, как выбрать модель и тариф, когда бронировать. Hyundai Staria LUXE от 25 000 ₸ за трансфер.",
      tldr: "Чтобы заказать минивэн с водителем в Астане, напишите в WhatsApp дату, время, адрес подачи, маршрут и число пассажиров с багажом. Менеджер предложит модель — Hyundai Staria LUXE от 25 000 ₸, Mercedes V-Class 30 000 ₸ или Viano 20 000 ₸ за трансфер — и подтвердит бронь с данными водителя.",
      body: [
        {
          type: "p",
          text: "Заказ минивэна не должен отнимать время. Если сразу прислать нужные данные, бронь подтверждается за несколько минут.",
        },
        {
          type: "h2",
          text: "Что написать менеджеру",
        },
        {
          type: "ol",
          items: [
            "Дату и время подачи.",
            "Адрес подачи и куда ехать — или план на день.",
            "Число пассажиров и сколько багажа.",
            "Номер рейса, если встречаете в аэропорту.",
            "Пожелания: детское кресло, вода, табличка с именем.",
          ],
        },
        {
          type: "h2",
          text: "Как выбрать тариф",
        },
        {
          type: "ul",
          items: [
            "Трансфер — одна поездка из точки А в точку Б, например из аэропорта в отель.",
            "Почасовая аренда — несколько адресов за день, водитель ждёт между ними.",
            "12 часов — целый день с машиной: свадьба, деловая программа, поездка в Боровое.",
            "Межгород — фиксированная цена от 500 ₸/км на Hyundai Staria LUXE.",
          ],
        },
        {
          type: "h2",
          text: "Какую модель выбрать",
        },
        {
          type: "table",
          head: ["Модель", "Трансфер", "1 час"],
          rows: [
            ["Mercedes-Benz Viano", "20 000 ₸", "15 000 ₸"],
            ["Hyundai Staria LUXE", "25 000 ₸", "15 000 ₸"],
            ["Mercedes-Benz V-Class", "30 000 ₸", "20 000 ₸"],
            ["Toyota Granvia", "50 000 ₸", "30 000 ₸"],
          ],
        },
        {
          type: "h2",
          text: "Когда бронировать",
        },
        {
          type: "p",
          text: "Обычную поездку по городу можно заказать в тот же день. На выходные, праздники и свадьбы лучше бронировать заранее — за несколько дней или недель.",
        },
        {
          type: "p",
          text: "Все модели и условия — на странице [минивэн с водителем](/miniven-s-voditelem).",
        },
      ],
      faq: [
        {
          q: "Как быстро подтверждают заказ минивэна?",
          a: "Обычно за несколько минут после того, как вы прислали дату, время, адрес и число пассажиров.",
        },
        {
          q: "Можно заказать минивэн на сегодня?",
          a: "Да, по городу — часто в тот же день. На выходные и праздники лучше бронировать заранее.",
        },
        {
          q: "Есть ли детское кресло?",
          a: "Да, детское кресло в Hyundai Staria LUXE предоставляется бесплатно — укажите возраст ребёнка при заказе.",
        },
      ],
    },
    kz: {
      title: "Астанада жүргізушісі бар минивэнді 5 минутта қалай тапсырыс беру",
      description:
        "Астанада жүргізушісі бар минивэнге қалай тапсырыс беру: менеджерге не жазу, модель мен тарифті қалай таңдау, қашан брондау. Hyundai Staria LUXE трансфері 25 000 ₸-ден.",
      tldr: "Астанада жүргізушісі бар минивэнге тапсырыс беру үшін WhatsApp-қа күнін, уақытын, беру мекенжайын, маршрутты және жүгі бар жолаушылар санын жазыңыз. Менеджер модельді ұсынады — Hyundai Staria LUXE 25 000 ₸-ден, Mercedes V-Class 30 000 ₸ немесе Viano 20 000 ₸ трансфер — және жүргізуші деректерімен броньды растайды.",
      body: [
        {
          type: "p",
          text: "Минивэнге тапсырыс беру уақыт алмауы керек. Қажетті деректерді бірден жіберсеңіз, бронь бірнеше минутта расталады.",
        },
        {
          type: "h2",
          text: "Менеджерге не жазу керек",
        },
        {
          type: "ol",
          items: [
            "Беру күні мен уақыты.",
            "Беру мекенжайы және баратын жер — немесе күн жоспары.",
            "Жолаушылар саны және жүк көлемі.",
            "Әуежайдан қарсы алсаңыз, рейс нөмірі.",
            "Тілектер: балалар креслосы, су, аты жазылған тақтайша.",
          ],
        },
        {
          type: "h2",
          text: "Тарифті қалай таңдау керек",
        },
        {
          type: "ul",
          items: [
            "Трансфер — А нүктесінен Б нүктесіне бір сапар, мысалы әуежайдан қонақүйге.",
            "Сағаттық жалдау — күн ішінде бірнеше мекенжай, жүргізуші арасында күтеді.",
            "12 сағат — көлікпен толық күн: той, іскерлік бағдарлама, Бурабайға сапар.",
            "Қалааралық — Hyundai Staria LUXE-те 500 ₸/км-ден тіркелген баға.",
          ],
        },
        {
          type: "h2",
          text: "Қай модельді таңдау керек",
        },
        {
          type: "table",
          head: ["Модель", "Трансфер", "1 сағат"],
          rows: [
            ["Mercedes-Benz Viano", "20 000 ₸", "15 000 ₸"],
            ["Hyundai Staria LUXE", "25 000 ₸", "15 000 ₸"],
            ["Mercedes-Benz V-Class", "30 000 ₸", "20 000 ₸"],
            ["Toyota Granvia", "50 000 ₸", "30 000 ₸"],
          ],
        },
        {
          type: "h2",
          text: "Қашан брондау керек",
        },
        {
          type: "p",
          text: "Қала ішіндегі қарапайым сапарға сол күні тапсырыс беруге болады. Демалыс күндері, мерекелер мен тойларға алдын ала — бірнеше күн немесе апта бұрын брондаған дұрыс.",
        },
        {
          type: "p",
          text: "Барлық модельдер мен шарттар — [автопарк](/kz/fleet) бетінде.",
        },
      ],
      faq: [
        {
          q: "Минивэн тапсырысы қаншалықты тез расталады?",
          a: "Әдетте күнін, уақытын, мекенжайын және жолаушылар санын жібергеннен кейін бірнеше минутта.",
        },
        {
          q: "Минивэнге бүгінге тапсырыс беруге бола ма?",
          a: "Иә, қала ішінде — көбіне сол күні. Демалыс пен мереке күндеріне алдын ала брондаған дұрыс.",
        },
        {
          q: "Балалар креслосы бар ма?",
          a: "Иә, Hyundai Staria LUXE-те балалар креслосы тегін беріледі — тапсырыс кезінде баланың жасын көрсетіңіз.",
        },
      ],
    },
    en: {
      title: "How to book a minivan with a driver in Astana in 5 minutes",
      description:
        "How to book a minivan with a driver in Astana: what to send the manager, how to choose the model and rate, when to book. Hyundai Staria LUXE transfers from 25,000 ₸.",
      tldr: "To book a minivan with a driver in Astana, send us on WhatsApp the date, time, pickup address, route and number of passengers with luggage. The manager will suggest a model — Hyundai Staria LUXE from 25,000 ₸, Mercedes V-Class 30,000 ₸ or Viano 20,000 ₸ per transfer — and confirm the booking with the driver's details.",
      body: [
        {
          type: "p",
          text: "Booking a minivan should not take long. If you send the key details right away, the booking is confirmed within minutes.",
        },
        {
          type: "h2",
          text: "What to send the manager",
        },
        {
          type: "ol",
          items: [
            "Pickup date and time.",
            "Pickup address and destination — or the plan for the day.",
            "Number of passengers and amount of luggage.",
            "Flight number if you are being met at the airport.",
            "Requests: child seat, water, a name sign.",
          ],
        },
        {
          type: "h2",
          text: "How to choose the rate",
        },
        {
          type: "ul",
          items: [
            "Transfer — a single ride from A to B, for example from the airport to a hotel.",
            "Hourly rental — several addresses during the day, the driver waits in between.",
            "12 hours — a full day with the car: a wedding, a business programme, a trip to Burabay.",
            "Intercity — a fixed price from 500 ₸/km in the Hyundai Staria LUXE.",
          ],
        },
        {
          type: "h2",
          text: "Which model to choose",
        },
        {
          type: "table",
          head: ["Model", "Transfer", "1 hour"],
          rows: [
            ["Mercedes-Benz Viano", "20,000 ₸", "15,000 ₸"],
            ["Hyundai Staria LUXE", "25,000 ₸", "15,000 ₸"],
            ["Mercedes-Benz V-Class", "30,000 ₸", "20,000 ₸"],
            ["Toyota Granvia", "50,000 ₸", "30,000 ₸"],
          ],
        },
        {
          type: "h2",
          text: "When to book",
        },
        {
          type: "p",
          text: "A regular city ride can often be booked the same day. For weekends, holidays and weddings, book in advance — several days or weeks ahead.",
        },
        {
          type: "p",
          text: "All models and terms are on the [fleet](/en/fleet) page.",
        },
      ],
      faq: [
        {
          q: "How quickly is a minivan booking confirmed?",
          a: "Usually within minutes after you send the date, time, address and number of passengers.",
        },
        {
          q: "Can I book a minivan for today?",
          a: "Yes, for city rides — often the same day. For weekends and holidays, book in advance.",
        },
        {
          q: "Is there a child seat?",
          a: "Yes, a child seat in the Hyundai Staria LUXE is free — just tell us the child's age when booking.",
        },
      ],
    },
  },
};
