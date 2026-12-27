import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-steppe-wide.webp";

export const avtobusAstanaBorovoeGruppa: Post = {
  slug: "avtobus-astana-borovoe-gruppa",
  date: "2026-12-27",
  updated: "2026-12-27",
  image: cover,
  imageWidth: 750,
  imageHeight: 1333,
  minutes: 4,
  related: [
    "arenda-avtobusa-astana-ceny",
    "borovoe-na-odin-den-s-voditelem",
    "transfer-v-oteli-borovoe",
  ],
  service: "fleet",
  orderSlugs: ["arenda-avtobusa", "transfer-astana-borovoe", "mikroavtobus-s-voditelem"],
  t: {
    ru: {
      title: "Автобус Астана — Боровое для группы: как организовать поездку",
      description:
        "Аренда автобуса или микроавтобуса из Астаны в Боровое для группы: какой транспорт выбрать на 10, 20 или 50 человек, сколько ехать и как рассчитывается стоимость.",
      tldr: "Для поездки группы из Астаны в Боровое (около 240 км, около 2,5–3 часов в пути) подходят микроавтобусы Sprinter и Hiace до 20 человек и автобусы Yutong и Higer до 50 человек — с водителем. Стоимость рассчитывает менеджер под маршрут, число дней и время ожидания. Для 4–6 человек есть Hyundai Staria LUXE по фиксированной цене от 500 ₸/км.",
      body: [
        {
          type: "p",
          text: "Боровое (Бурабай) — самое популярное направление для корпоративных выездов, школьных экскурсий и отдыха компаний из Астаны. Чтобы поездка прошла спокойно, важно правильно подобрать транспорт: аренда автобуса Астана — Боровое, микроавтобус или минивэн.",
        },
        {
          type: "h2",
          text: "Какой транспорт выбрать",
        },
        {
          type: "table",
          head: ["Группа", "Транспорт"],
          rows: [
            ["4–6 человек", "минивэн Hyundai Staria LUXE"],
            ["7–14 человек", "Toyota Hiace или Sprinter VIP"],
            ["15–20 человек", "новый Mercedes Sprinter"],
            ["21–50 человек", "автобус Yutong или Higer"],
          ],
        },
        {
          type: "h2",
          text: "Сколько ехать и что посмотреть",
        },
        {
          type: "p",
          text: "Дорога из Астаны в Боровое занимает около 2,5–3 часов. На месте группы обычно едут к озёрам Боровое и Щучье, скале Окжетпес и Голубому заливу, а вечером — в отели и зоны отдыха.",
        },
        {
          type: "h2",
          text: "Как рассчитывается стоимость",
        },
        {
          type: "ul",
          items: [
            "Для минивэна Hyundai Staria LUXE — фиксированный тариф от 500 ₸/км: в одну сторону около 120 000 ₸.",
            "Для микроавтобусов и автобусов цену рассчитывает менеджер под маршрут.",
            "Если транспорт остаётся с группой на месте, учитывается время ожидания или дни.",
          ],
        },
        {
          type: "h2",
          text: "Как подготовиться",
        },
        {
          type: "ol",
          items: [
            "Составьте список участников и время выезда.",
            "Определите точки сбора в Астане.",
            "Сообщите, остаётся ли транспорт с вами или нужен обратный трансфер в другой день.",
          ],
        },
        {
          type: "p",
          text: "Подробнее о маршруте — на странице [трансфер Астана — Боровое](/transfer-astana-borovoe), автобусы — на странице [аренда автобуса](/arenda-avtobusa).",
        },
      ],
      faq: [
        {
          q: "Сколько ехать из Астаны в Боровое на автобусе?",
          a: "Около 2,5–3 часов в зависимости от погоды и остановок.",
        },
        {
          q: "Сколько стоит автобус в Боровое?",
          a: "Стоимость рассчитывает менеджер под маршрут и время ожидания. Для 4–6 человек есть Hyundai Staria LUXE — около 120 000 ₸ в одну сторону.",
        },
        {
          q: "Может ли транспорт остаться с группой в Боровом?",
          a: "Да, водитель может ждать группу на месте весь день или несколько дней.",
        },
      ],
    },
    kz: {
      title: "Астана — Бурабай автобусы топқа: сапарды қалай ұйымдастыру",
      description:
        "Астанадан Бурабайға топқа автобус немесе шағын автобус жалдау: 10, 20 немесе 50 адамға қай көлікті таңдау, қанша жүру керек және құны қалай есептеледі.",
      tldr: "Астанадан Бурабайға топтық сапарға (шамамен 240 км, жолда шамамен 2,5–3 сағат) 20 адамға дейін Sprinter және Hiace шағын автобустары және 50 адамға дейін Yutong және Higer автобустары жүргізушімен жарайды. Құнын менеджер маршрутқа, күн санына және күту уақытына қарай есептейді. 4–6 адамға 500 ₸/км-ден тіркелген бағамен Hyundai Staria LUXE бар.",
      body: [
        {
          type: "p",
          text: "Бурабай — Астанадан корпоративтік сапарлар, мектеп экскурсиялары және компаниялардың демалысы үшін ең танымал бағыт. Сапар тыныш өтуі үшін көлікті дұрыс таңдау маңызды.",
        },
        {
          type: "h2",
          text: "Қай көлікті таңдау керек",
        },
        {
          type: "table",
          head: ["Топ", "Көлік"],
          rows: [
            ["4–6 адам", "Hyundai Staria LUXE минивэні"],
            ["7–14 адам", "Toyota Hiace немесе Sprinter VIP"],
            ["15–20 адам", "жаңа Mercedes Sprinter"],
            ["21–50 адам", "Yutong немесе Higer автобусы"],
          ],
        },
        {
          type: "h2",
          text: "Қанша жүру керек және не көруге болады",
        },
        {
          type: "p",
          text: "Астанадан Бурабайға жол шамамен 2,5–3 сағат алады. Онда топтар әдетте Бурабай және Щучье көлдеріне, Оқжетпес жартасына және Көгілдір шығанаққа, ал кешке қонақүйлер мен демалыс аймақтарына барады.",
        },
        {
          type: "h2",
          text: "Құны қалай есептеледі",
        },
        {
          type: "ul",
          items: [
            "Hyundai Staria LUXE минивэні үшін — 500 ₸/км-ден тіркелген тариф: бір жаққа шамамен 120 000 ₸.",
            "Шағын автобустар мен автобустар үшін бағаны менеджер маршрутқа қарай есептейді.",
            "Көлік топпен бірге сол жерде қалса, күту уақыты немесе күн саны ескеріледі.",
          ],
        },
        {
          type: "h2",
          text: "Қалай дайындалу керек",
        },
        {
          type: "ol",
          items: [
            "Қатысушылар тізімін және шығу уақытын жасаңыз.",
            "Астанадағы жиналу нүктелерін анықтаңыз.",
            "Көлік сізбен бірге қала ма, әлде басқа күні кері трансфер керек пе — айтыңыз.",
          ],
        },
        {
          type: "p",
          text: "Маршрут туралы толығырақ — [Астана — Бурабай трансфері](/kz/transfer-astana-borovoe) бетінде.",
        },
      ],
      faq: [
        {
          q: "Астанадан Бурабайға автобуспен қанша жүреді?",
          a: "Ауа райы мен аялдамаларға қарай шамамен 2,5–3 сағат.",
        },
        {
          q: "Бурабайға автобус қанша тұрады?",
          a: "Құнын менеджер маршрут пен күту уақытына қарай есептейді. 4–6 адамға Hyundai Staria LUXE бар — бір жаққа шамамен 120 000 ₸.",
        },
        {
          q: "Көлік Бурабайда топпен бірге қала ала ма?",
          a: "Иә, жүргізуші топты сол жерде күні бойы немесе бірнеше күн күте алады.",
        },
      ],
    },
    en: {
      title: "Bus from Astana to Burabay for a group: how to plan the trip",
      description:
        "Renting a bus or minibus from Astana to Burabay for a group: which vehicle to choose for 10, 20 or 50 people, how long the drive takes and how the price is calculated.",
      tldr: "For a group trip from Astana to Burabay (about 240 km, about 2.5–3 hours on the road), Sprinter and Hiace minibuses carry up to 20 people and Yutong and Higer coaches up to 50 — all with a driver. Our manager quotes the price based on the route, number of days and waiting time. For 4–6 people there is the Hyundai Staria LUXE at a fixed rate from 500 ₸/km.",
      body: [
        {
          type: "p",
          text: "Burabay (Borovoe) is the most popular destination for corporate outings, school trips and company retreats from Astana. Choosing the right vehicle makes the trip run smoothly.",
        },
        {
          type: "h2",
          text: "Which vehicle to choose",
        },
        {
          type: "table",
          head: ["Group", "Vehicle"],
          rows: [
            ["4–6 people", "Hyundai Staria LUXE minivan"],
            ["7–14 people", "Toyota Hiace or Sprinter VIP"],
            ["15–20 people", "new Mercedes Sprinter"],
            ["21–50 people", "Yutong or Higer coach"],
          ],
        },
        {
          type: "h2",
          text: "Travel time and what to see",
        },
        {
          type: "p",
          text: "The drive from Astana to Burabay takes about 2.5–3 hours. Groups usually visit Lake Burabay and Lake Shchuchye, Okzhetpes Rock and Blue Bay, then head to hotels and resorts in the evening.",
        },
        {
          type: "h2",
          text: "How the price is calculated",
        },
        {
          type: "ul",
          items: [
            "For the Hyundai Staria LUXE minivan — a fixed rate from 500 ₸/km: about 120,000 ₸ one way.",
            "For minibuses and coaches, our manager quotes the price for your route.",
            "If the vehicle stays with the group, waiting time or extra days are included.",
          ],
        },
        {
          type: "h2",
          text: "How to prepare",
        },
        {
          type: "ol",
          items: [
            "Make a list of participants and the departure time.",
            "Choose pickup points in Astana.",
            "Tell us whether the vehicle stays with you or you need a return transfer on another day.",
          ],
        },
        {
          type: "p",
          text: "More about the route is on the [Astana — Burabay transfer](/en/transfer-astana-borovoe) page.",
        },
      ],
      faq: [
        {
          q: "How long is the bus ride from Astana to Burabay?",
          a: "About 2.5–3 hours depending on the weather and stops.",
        },
        {
          q: "How much is a bus to Burabay?",
          a: "Our manager quotes the price based on the route and waiting time. For 4–6 people there is the Hyundai Staria LUXE — about 120,000 ₸ one way.",
        },
        {
          q: "Can the vehicle stay with the group in Burabay?",
          a: "Yes, the driver can wait for the group on site for a day or several days.",
        },
      ],
    },
  },
};
