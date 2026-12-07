import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-interior-rear.webp";

export const shopingAstanaSVoditelem: Post = {
  slug: "shoping-astana-s-voditelem",
  date: "2026-12-07",
  updated: "2026-12-07",
  image: cover,
  imageWidth: 1400,
  imageHeight: 1050,
  minutes: 4,
  related: ["pochasovaya-arenda-minivena", "astana-vecherom-s-voditelem", "arenda-na-polnyy-den"],
  service: "services",
  orderSlugs: ["miniven-s-voditelem"],
  t: {
    ru: {
      title: "Шопинг по Астане с водителем: Хан Шатыр, Mega Silk Way и другие ТРЦ",
      tldr: "Для шопинга по Астане удобна почасовая аренда машины с водителем: он возит между Хан Шатыром, Mega Silk Way, Керуеном и бутиками, ждёт у входа, а покупки остаются в машине. От 15 000 ₸/час за Hyundai Staria LUXE, минимум 3 часа, ожидание включено.",
      description:
        "Шопинг по Астане с водителем: Хан Шатыр, Mega Silk Way, Керуен, Abu Dhabi Plaza. Почасовая аренда минивэна от 15 000 ₸/час, ожидание и покупки в машине.",
      body: [
        {
          type: "p",
          text: "Торговые центры Астаны разбросаны по городу, и обойти их за один день на такси — значит каждый раз вызывать машину, ждать и грузить пакеты. С водителем всё проще: машина ждёт у входа, покупки остаются в багажнике, а вы спокойно переезжаете от одного ТРЦ к другому.",
        },
        { type: "h2", text: "Куда чаще всего едут" },
        {
          type: "ul",
          items: [
            "Хан Шатыр — один из самых узнаваемых торговых центров города",
            "Mega Silk Way — рядом с территорией ЭКСПО",
            "Керуен — в центре левого берега",
            "Abu Dhabi Plaza",
            "Бутики и шоурумы по вашему списку",
          ],
        },
        { type: "h2", text: "Как проходит день" },
        {
          type: "ol",
          items: [
            "Водитель забирает вас из отеля или от дома.",
            "Возит по вашему списку магазинов в удобном порядке.",
            "Ждёт у входа, покупки остаются в машине.",
            "Остановка на обед или кофе — где скажете.",
            "Отвозит домой или в отель и помогает донести пакеты.",
          ],
        },
        { type: "h2", text: "Сколько стоит" },
        {
          type: "table",
          head: ["Формат", "Цена за машину"],
          rows: [
            ["Почасовая аренда", "от 15 000 ₸/час, минимум 3 часа"],
            ["Полдня, 4–5 часов", "от 60 000–75 000 ₸"],
            ["Полный день, 12 часов", "150 000 ₸"],
          ],
        },
        {
          type: "p",
          text: "Ожидание и остановки входят в цену. В машине до 6 пассажиров и много места для покупок.",
        },
      ],
      faq: [
        {
          q: "Сколько стоит машина с водителем для шопинга?",
          a: "От 15 000 ₸/час, минимум 3 часа. На целый день — 150 000 ₸ за 12 часов.",
        },
        {
          q: "Можно оставить покупки в машине?",
          a: "Да, водитель ждёт у входа, покупки остаются в салоне или багажнике.",
        },
      ],
    },
    kz: {
      title: "Астанада жүргізушімен шопинг: Хан Шатыр, Mega Silk Way және басқа СОО",
      tldr: "Шопингке жүргізушісі бар көлікті сағаттап жалға алу ыңғайлы: Хан Шатыр, Mega Silk Way, Керуен арасында тасиды, кіреберісте күтеді, сатып алулар көлікте қалады. 15 000 ₸/сағ-тан, кемінде 3 сағат.",
      description:
        "Астанада жүргізушімен шопинг: Хан Шатыр, Mega Silk Way, Керуен. Сағаттық жалға алу 15 000 ₸/сағ-тан.",
      body: [
        {
          type: "table",
          head: ["Формат", "Көлікке баға"],
          rows: [
            ["Сағаттық жалға алу", "15 000 ₸/сағ-тан, кемінде 3 сағат"],
            ["Толық күн", "150 000 ₸"],
          ],
        },
      ],
      faq: [
        {
          q: "Сатып алуларды көлікте қалдыруға бола ма?",
          a: "Иә, жүргізуші кіреберісте күтеді.",
        },
      ],
    },
    en: {
      title: "Shopping in Astana with a Driver: Khan Shatyr, Mega Silk Way and More",
      tldr: "An hourly car with a driver is the easiest way to shop in Astana: he drives you between Khan Shatyr, Mega Silk Way, Keruen and boutiques, waits at the entrance and keeps your bags in the car. From 15 000 ₸/hour, 3 hours minimum.",
      description:
        "Shopping in Astana with a private driver: Khan Shatyr, Mega Silk Way, Keruen. Hourly rental from 15 000 ₸/hour.",
      body: [
        {
          type: "table",
          head: ["Format", "Price per car"],
          rows: [
            ["Hourly", "from 15 000 ₸/hour, 3 hours minimum"],
            ["Full day", "150 000 ₸"],
          ],
        },
      ],
      faq: [
        {
          q: "Can I leave my shopping in the car?",
          a: "Yes, the driver waits at the entrance with your bags in the car.",
        },
      ],
    },
  },
};
