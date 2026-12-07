import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-interior-detail.webp";
import { dirFacts } from "@/content/direction-facts";

const f = dirFacts("petropavlovsk");

export const transferAstanaPetropavlovskBlog: Post = {
  slug: "transfer-astana-petropavlovsk-rasstoyanie-cena",
  date: "2026-12-07",
  updated: "2026-12-07",
  image: cover,
  imageWidth: 1400,
  imageHeight: 933,
  minutes: 5,
  related: ["transfer-astana-kokshetau", "transfer-astana-omsk-granica", "taksi-astana-mezhgorod"],
  service: "services",
  orderSlugs: ["transfer-astana-petropavlovsk", "transfer-astana-omsk"],
  t: {
    ru: {
      title: `Дорога Астана — Петропавловск: маршрут через Боровое и Кокшетау, остановки и стоимость поездки`,
      tldr: `От Астаны до Петропавловска около ${f.km} км и ${f.duration} пути по трассе А-1 через Щучинск и Кокшетау. VIP-трансфер на Hyundai Staria LUXE — от ~${f.oneWay} ₸ за машину до 6 человек в одну сторону, топливо и платная трасса включены. По пути можно остановиться в Боровом.`,
      description: `Трансфер из Астаны в Петропавловск с водителем: ~${f.km} км, ${f.duration}, от ~${f.oneWay} ₸ за машину. Маршрут через Боровое и Кокшетау, остановки, цена.`,
      body: [
        {
          type: "p",
          text: "Петропавловск — областной центр на севере Казахстана и последний крупный город перед границей с Россией. Туда едут по работе, к родственникам и транзитом дальше, в Омск. На машине с водителем это одна спокойная поездка от двери до двери вместо поезда и пересадок.",
        },
        { type: "h2", text: "Маршрут и время в пути" },
        {
          type: "p",
          text: `Дорога идёт на север по трассе А-1: Щучинск, курортная зона Бурабай, Кокшетау и дальше до Петропавловска. Всего около ${f.km} км, обычно ${f.duration} в одну сторону.`,
        },
        {
          type: "table",
          head: ["Точка на маршруте", "От Астаны"],
          rows: [
            ["Щучинск", "~220 км"],
            ["Боровое", "~240 км"],
            ["Кокшетау", "~270 км"],
            ["Петропавловск", `~${f.km} км`],
          ],
        },
        {
          type: "p",
          text: "Удобная остановка — обед у озера в Боровом или деловая встреча в Кокшетау. Назовите все точки при заказе, и мы спланируем время.",
        },
        { type: "h2", text: "Сколько стоит" },
        {
          type: "table",
          head: ["Вариант", "Цена за машину"],
          rows: [
            ["В одну сторону", `от ~${f.oneWay} ₸`],
            ["Туда и обратно в разные дни", `от ~${f.roundTrip} ₸`],
            ["Дальше до Омска", "по километражу всего маршрута, 500 ₸/км"],
          ],
        },
        {
          type: "p",
          text: "Расчёт по тарифу 500 ₸/км. В цену входят подача к адресу или встреча в аэропорту, топливо, платная трасса А-1, вода, Wi-Fi и остановки. Цена за всю машину до 6 пассажиров с багажом, итог фиксируем при бронировании.",
        },
        { type: "h2", text: "Почему на машине с водителем" },
        {
          type: "ul",
          items: [
            "Выезд в удобное время, без привязки к расписанию поездов",
            "Остановки там, где нужно вам: Боровое, Кокшетау, кафе на трассе",
            "Капитанские кресла и тишина в салоне — пять-шесть часов проходят спокойно",
            "Детские кресла бесплатно, место для багажа всей семьи",
          ],
        },
        { type: "h2", text: "Как заказать" },
        {
          type: "p",
          text: "Напишите в WhatsApp дату, время, адрес в Астане и адрес в Петропавловске. Если едете дальше в Омск — сразу укажите это, посчитаем весь маршрут вместе с границей.",
        },
      ],
      faq: [
        {
          q: "Сколько стоит трансфер Астана — Петропавловск?",
          a: `От ~${f.oneWay} ₸ за машину до 6 человек в одну сторону. Топливо и платная трасса включены.`,
        },
        {
          q: "Сколько ехать до Петропавловска?",
          a: `Около ${f.km} км, обычно ${f.duration}.`,
        },
        {
          q: "Можно остановиться в Боровом или Кокшетау?",
          a: "Да, оба по пути. Скажите про остановку при бронировании.",
        },
      ],
    },
    kz: {
      title: `Астана — Петропавл жолы: Бурабай мен Көкшетау арқылы маршрут, аялдамалар және құны`,
      tldr: `Астанадан Петропавлға дейін шамамен ${f.km} км, А-1 трассасымен Щучинск пен Көкшетау арқылы жолда ${f.durationKz}. 6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден, жанармай мен ақылы жол кіреді.`,
      description: `Астанадан Петропавлға жүргізушімен трансфер: ~${f.km} км, жолда ${f.durationKz}, ~${f.oneWay} ₸-ден.`,
      body: [
        {
          type: "p",
          text: "Жол А-1 трассасымен солтүстікке Щучинск, Бурабай және Көкшетау арқылы өтеді. Жолда Бурабайда немесе Көкшетауда тоқтауға болады.",
        },
        {
          type: "table",
          head: ["Нұсқа", "Көлікке баға"],
          rows: [
            ["Бір бағытқа", `~${f.oneWay} ₸-ден`],
            ["Барып-қайту", `~${f.roundTrip} ₸-ден`],
          ],
        },
      ],
      faq: [
        {
          q: "Астана — Петропавл трансфері қанша тұрады?",
          a: `6 адамға дейінгі көлікке бір бағытқа ~${f.oneWay} ₸-ден.`,
        },
      ],
    },
    en: {
      title: `Astana to Petropavlovsk by Road: Route via Borovoe and Kokshetau, Stops and Cost`,
      tldr: `Petropavlovsk is about ${f.km} km from Astana, ${f.durationEn} north on the A-1 via Shchuchinsk and Kokshetau. From ~${f.oneWay} ₸ per car (up to 6 people) one way, fuel and tolls included.`,
      description: `Private transfer from Astana to Petropavlovsk: ~${f.km} km, ${f.durationEn}, from ~${f.oneWay} ₸ per car.`,
      body: [
        {
          type: "p",
          text: "The road runs north on the A-1 via Shchuchinsk, the Burabay resort area and Kokshetau. You can stop in Borovoe or Kokshetau on the way.",
        },
        {
          type: "table",
          head: ["Option", "Price per car"],
          rows: [
            ["One way", `from ~${f.oneWay} ₸`],
            ["Return on different days", `from ~${f.roundTrip} ₸`],
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Astana to Petropavlovsk?",
          a: `From ~${f.oneWay} ₸ per car for up to 6 people one way.`,
        },
      ],
    },
  },
};
