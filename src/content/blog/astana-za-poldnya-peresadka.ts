import type { Post } from "@/lib/blog";
import cover from "@/assets/hero-staria-astana.webp";

export const astanaZaPoldnyaPeresadka: Post = {
  slug: "astana-za-poldnya-peresadka",
  date: "2026-12-07",
  updated: "2026-12-07",
  image: cover,
  imageWidth: 1536,
  imageHeight: 1024,
  minutes: 4,
  related: [
    "tur-po-astane-s-voditelem",
    "astana-vecherom-s-voditelem",
    "iz-aeroporta-astany-v-centr",
  ],
  service: "airport",
  orderSlugs: ["miniven-s-voditelem"],
  t: {
    ru: {
      title: "Что посмотреть в Астане за полдня, если у вас пересадка",
      tldr: "Если между рейсами 6–10 часов и правила въезда позволяют выйти в город, Астану можно увидеть с водителем: встреча в аэропорту, Байтерек, Хан Шатыр, ЭКСПО, мечеть Хазрет Султан, обед — и обратно в аэропорт с запасом до вылета. Почасовая аренда Hyundai Staria LUXE — от 15 000 ₸/час, минимум 3 часа.",
      description:
        "Пересадка в аэропорту Астаны: что посмотреть в городе за полдня с водителем — Байтерек, Хан Шатыр, ЭКСПО, мечеть Хазрет Султан. Почасовая аренда и тайминг.",
      body: [
        {
          type: "p",
          text: "Длинная пересадка в Астане — повод увидеть город, а не сидеть в зале ожидания. Главное — правильно посчитать время и ехать с водителем, который вернёт вас в аэропорт вовремя.",
        },
        { type: "h2", text: "Сначала проверьте" },
        {
          type: "ul",
          items: [
            "Можно ли вам выйти в город по правилам въезда в Казахстан для вашего гражданства",
            "Нужно ли забирать багаж или он оформлен до конечного пункта",
            "Сколько времени нужно на обратную регистрацию и досмотр — закладывайте запас",
          ],
        },
        { type: "h2", text: "Маршрут на полдня" },
        {
          type: "ol",
          items: [
            "Встреча в зале прилёта с табличкой",
            "Байтерек и бульвар Нуржол",
            "Хан Шатыр",
            "Сфера Нур Алем на ЭКСПО",
            "Мечеть Хазрет Султан",
            "Обед или кофе",
            "Обратно в аэропорт с запасом до вылета",
          ],
        },
        {
          type: "p",
          text: "Если времени меньше, оставим две-три точки. Водитель следит за временем и вовремя развернёт маршрут к аэропорту.",
        },
        { type: "h2", text: "Сколько стоит" },
        {
          type: "table",
          head: ["Формат", "Цена за машину"],
          rows: [
            ["Почасовая аренда", "от 15 000 ₸/час, минимум 3 часа"],
            ["4 часа", "от 60 000 ₸"],
            ["5 часов", "от 75 000 ₸"],
          ],
        },
        {
          type: "p",
          text: "Ожидание у достопримечательностей входит в аренду. Оплата — переводом на карту, через PayPal или наличными в ₸, $, € или ₽.",
        },
      ],
      faq: [
        {
          q: "Сколько нужно времени между рейсами, чтобы посмотреть Астану?",
          a: "Комфортно — от 6 часов: так остаётся 3–4 часа на город и запас на обратную регистрацию.",
        },
        {
          q: "Сколько стоит поездка по Астане во время пересадки?",
          a: "От 15 000 ₸/час за машину, минимум 3 часа.",
        },
      ],
    },
    kz: {
      title: "Ауысу кезінде Астанада жарты күнде не көруге болады",
      tldr: "Рейстер арасы 6–10 сағат болса және кіру ережелері қалаға шығуға рұқсат етсе, Астананы жүргізушімен көруге болады: Бәйтерек, Хан Шатыр, ЭКСПО, Хазірет Сұлтан мешіті, түскі ас — және ұшуға дейін әуежайға оралу. 15 000 ₸/сағ-тан.",
      description:
        "Астана әуежайында ауысу: жарты күнде жүргізушімен не көруге болады. Сағаттық жалға алу.",
      body: [
        {
          type: "ol",
          items: [
            "Бәйтерек",
            "Хан Шатыр",
            "ЭКСПО-дағы Нұр Әлем",
            "Хазірет Сұлтан мешіті",
            "Әуежайға оралу",
          ],
        },
        {
          type: "table",
          head: ["Формат", "Көлікке баға"],
          rows: [["Сағаттық жалға алу", "15 000 ₸/сағ-тан, кемінде 3 сағат"]],
        },
      ],
      faq: [
        {
          q: "Рейстер арасында қанша уақыт керек?",
          a: "6 сағаттан бастап ыңғайлы.",
        },
      ],
    },
    en: {
      title: "What to See in Astana in Half a Day During a Layover",
      tldr: "With 6–10 hours between flights, and if entry rules allow you to leave the airport, see Astana with a driver: Baiterek, Khan Shatyr, EXPO, Hazret Sultan Mosque and lunch, then back to the airport with time to spare. Hourly from 15 000 ₸/hour, 3 hours minimum.",
      description:
        "Astana layover tour with a private driver: what to see in half a day, timing and hourly price.",
      body: [
        {
          type: "ul",
          items: [
            "Check that you are allowed to enter Kazakhstan with your passport",
            "Check whether your luggage is checked through",
            "Leave enough time for check-in and security on the way back",
          ],
        },
        {
          type: "table",
          head: ["Format", "Price per car"],
          rows: [["Hourly", "from 15 000 ₸/hour, 3 hours minimum"]],
        },
      ],
      faq: [
        {
          q: "How long a layover do I need to see Astana?",
          a: "About 6 hours or more is comfortable.",
        },
      ],
    },
  },
};
