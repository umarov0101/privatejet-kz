import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-airport-meet.webp";

export const izAeroportaAstanyVCentr: Post = {
  slug: "iz-aeroporta-astany-v-centr",
  date: "2026-12-06",
  updated: "2026-12-06",
  image: cover,
  imageWidth: 1536,
  imageHeight: 1024,
  minutes: 6,
  related: ["vstrecha-v-aeroportu-nqz", "cena-transfera-aeroport-nqz", "nochnoy-transfer-v-astane"],
  service: "airport",
  orderSlugs: ["miniven-s-voditelem", "transfer-vokzal-nurly-zhol"],
  t: {
    ru: {
      title: "Как добраться из аэропорта Астаны в центр: LRT, такси или VIP-трансфер",
      tldr: "Из аэропорта Астаны в город можно доехать на LRT (с 06:00 до 23:00, 200 ₸), городском автобусе, такси по приложению или на VIP-трансфере. Для деловых поездок, семей с багажом, ночных рейсов и встречи гостей удобнее VIP-трансфер: водитель с табличкой в зале прилёта, помощь с багажом, фиксированная цена от 25 000 ₸.",
      description:
        "Все способы добраться из аэропорта Астаны в центр: LRT, автобус, такси и VIP-трансфер на Hyundai Staria LUXE. Сравнение по цене, времени, багажу и комфорту.",
      body: [
        {
          type: "p",
          text: "Из международного аэропорта Астаны в город ведут четыре пути: лёгкое метро LRT, городской автобус, такси по приложению и заранее заказанный трансфер с водителем. Первые три подходят, если вы летите налегке и никуда не спешите. Если же это деловая поездка, вы встречаете партнёра, летите с семьёй и чемоданами или прилетаете ночью, — разница между вариантами становится заметной. Разберём каждый честно.",
        },
        { type: "h2", text: "LRT: быстро и дёшево, если вы налегке" },
        {
          type: "p",
          text: "С мая 2026 года в Астане работает лёгкое метро LRT. Линия начинается у международного аэропорта, проходит по левому берегу и заканчивается у вокзала Нурлы Жол. По данным городских СМИ, поезда ходят с 06:00 до 23:00, проезд — 200 ₸. Это хороший вариант для одного пассажира с рюкзаком, которому нужно на левый берег или к вокзалу. Минусы: после 23:00 LRT не работает, от станции до отеля всё равно придётся добираться, а с крупными чемоданами и детьми пересадки неудобны.",
        },
        { type: "h2", text: "Городской автобус" },
        {
          type: "p",
          text: "От аэропорта ходят городские автобусы. Номера маршрутов и расписание меняются, поэтому перед поездкой проверьте их в 2ГИС или в приложении Avtobys. Автобус — самый бюджетный вариант, но и самый долгий: остановки, пересадки и багаж в общем салоне.",
        },
        { type: "h2", text: "Такси по приложению" },
        {
          type: "p",
          text: "Такси можно вызвать через приложение прямо из зоны прилёта. Цена зависит от спроса и времени суток, машина — любая, какая окажется рядом. Водитель не встречает вас в зале и не ждёт, если рейс задержался: заказ создаётся, когда вы уже вышли с багажом. Для одного человека без спешки это нормально. Для деловой встречи или семьи с тремя чемоданами — лотерея.",
        },
        { type: "h2", text: "VIP-трансфер: встреча, а не поиск машины" },
        {
          type: "p",
          text: "VIP-трансфер заказывают заранее. Мы следим за рейсом по номеру, водитель в деловом стиле ждёт вас в зале прилёта с табличкой, на которой написано ваше имя или название компании. Он помогает с чемоданами и провожает к Hyundai Staria LUXE: капитанские кожаные кресла, климат-контроль, тонировка со шторками, вода и Wi-Fi в салоне. Вы садитесь и едете — без очереди, без торга и без поиска машины на парковке.",
        },
        {
          type: "table",
          head: ["", "LRT", "Такси", "VIP-трансфер"],
          rows: [
            ["Цена", "200 ₸", "по тарифу приложения", "от 25 000 ₸, фиксированная"],
            ["Встреча в зале прилёта", "нет", "нет", "водитель с табличкой"],
            ["Багаж", "несёте сами", "сами до машины", "водитель помогает"],
            [
              "Задержка рейса",
              "—",
              "заказ после прилёта",
              "отслеживаем рейс, 60 минут ожидания бесплатно",
            ],
            ["Ночью", "не работает после 23:00", "да", "24/7 без доплаты за ночь"],
            ["До двери отеля или офиса", "нет, до станции", "да", "да"],
            ["Машина", "общий вагон", "любая", "Hyundai Staria LUXE"],
          ],
        },
        { type: "h2", text: "Когда стоит выбрать VIP-трансфер" },
        {
          type: "ul",
          items: [
            "Деловая поездка: из аэропорта сразу на встречу, без опозданий и в хорошей форме",
            "Встреча партнёра или гостя: водитель встречает его от вашего имени, вы получаете сообщение, когда гость в машине",
            "Семья с детьми и багажом: детское кресло бесплатно, до 6 пассажиров в одной машине",
            "Ночной или ранний рейс: работаем круглосуточно, LRT в это время уже не ходит",
            "Первый раз в Астане: не нужно разбираться с приложениями, картами и адресами",
            "Группа или делегация: несколько одинаковых машин с единым таймингом",
          ],
        },
        { type: "h2", text: "Как проходит VIP-встреча в аэропорту" },
        {
          type: "ol",
          items: [
            "Присылаете в WhatsApp номер рейса, дату, имя пассажира и адрес назначения.",
            "Подтверждаем машину и фиксируем цену — она не изменится, даже если рейс задержат.",
            "Следим за рейсом и подстраиваем подачу под фактическое время посадки.",
            "Водитель ждёт в зале прилёта с именной табличкой и помогает с багажом.",
            "Довозим до отеля, офиса или дома — или сразу в другой город.",
          ],
        },
        {
          type: "p",
          text: "Обратный трансфер в аэропорт на вылет заказывается так же: водитель приедет к вашему адресу за 5 минут до согласованного времени, а время подачи мы подскажем с запасом на регистрацию. Как проходит встреча и сколько стоит поездка — на странице [трансфер из аэропорта Астаны](/airport).",
        },
      ],
      faq: [
        {
          q: "Как дешевле всего добраться из аэропорта Астаны в центр?",
          a: "На LRT или городском автобусе: проезд в LRT — 200 ₸, поезда ходят с 06:00 до 23:00. Номера автобусов уточняйте в 2ГИС или Avtobys.",
        },
        {
          q: "Сколько стоит VIP-трансфер из аэропорта в центр?",
          a: "От 25 000 ₸ за машину. Цена фиксируется при бронировании и включает встречу с табличкой, помощь с багажом и ожидание до 60 минут после посадки.",
        },
        {
          q: "Можно ли уехать из аэропорта ночью?",
          a: "LRT после 23:00 не работает. Остаются такси и заранее заказанный трансфер — мы работаем 24/7 без доплаты за ночное время.",
        },
        {
          q: "Где водитель будет ждать в аэропорту?",
          a: "В зале прилёта с именной табличкой. После посадки напишите в WhatsApp — подскажем, где именно стоит водитель.",
        },
      ],
    },
    kz: {
      title: "Астана әуежайынан орталыққа қалай жетуге болады: LRT, такси немесе VIP трансфер",
      tldr: "Астана әуежайынан қалаға LRT (06:00–23:00, 200 ₸), қалалық автобус, қосымша арқылы такси немесе VIP трансфер арқылы жетуге болады. Іскерлік сапарға, багажы бар отбасыға, түнгі рейстерге және қонақтарды қарсы алуға VIP трансфер ыңғайлы: келу залында тақтайшамен жүргізуші, багажға көмек, 25 000 ₸-ден тіркелген баға.",
      description:
        "Астана әуежайынан орталыққа жетудің барлық жолы: LRT, автобус, такси және Hyundai Staria LUXE-тегі VIP трансфер. Баға, уақыт, багаж және жайлылық бойынша салыстыру.",
      body: [
        {
          type: "p",
          text: "Астана халықаралық әуежайынан қалаға төрт жол бар: LRT жеңіл метросы, қалалық автобус, қосымша арқылы такси және алдын ала тапсырыс берілген жүргізушімен трансфер. Алғашқы үшеуі жүгіңіз аз болса және асықпасаңыз жарайды. Ал іскерлік сапар, серіктесті қарсы алу, балалармен және чемодандармен ұшу немесе түнгі рейс болса, айырмашылық айқын көрінеді.",
        },
        { type: "h2", text: "LRT: жүгіңіз аз болса — жылдам әрі арзан" },
        {
          type: "p",
          text: "2026 жылғы мамырдан бастап Астанада LRT жеңіл метросы жұмыс істейді. Желі халықаралық әуежайдан басталып, сол жағалау арқылы Нұрлы Жол вокзалына дейін барады. Қалалық БАҚ деректері бойынша пойыздар 06:00-ден 23:00-ге дейін жүреді, жол ақысы — 200 ₸. Кемшілігі: 23:00-ден кейін жұмыс істемейді, бекеттен қонақүйге дейін бәрібір жету керек, үлкен чемодандармен және балалармен ауысу ыңғайсыз.",
        },
        { type: "h2", text: "Қалалық автобус және такси" },
        {
          type: "p",
          text: "Әуежайдан қалалық автобустар жүреді — бағыт нөмірлерін 2ГИС немесе Avtobys қосымшасынан тексеріңіз. Такси қосымша арқылы келу аймағынан шақырылады: баға сұранысқа байланысты, көлік — жақын жердегі кез келгені. Жүргізуші залда қарсы алмайды және рейс кешіксе күтпейді.",
        },
        { type: "h2", text: "VIP трансфер: көлік іздеу емес, қарсы алу" },
        {
          type: "p",
          text: "VIP трансферге алдын ала тапсырыс беріледі. Рейсті нөмірі бойынша бақылаймыз, іскерлік киінген жүргізуші келу залында атыңыз жазылған тақтайшамен күтеді, чемодандарға көмектесіп, Hyundai Staria LUXE-ке дейін шығарып салады: былғары капитан креслолары, климат-бақылау, перделі тонировка, су мен Wi-Fi.",
        },
        {
          type: "table",
          head: ["", "LRT", "Такси", "VIP трансфер"],
          rows: [
            ["Баға", "200 ₸", "қосымша тарифі бойынша", "25 000 ₸-ден, тіркелген"],
            ["Келу залында қарсы алу", "жоқ", "жоқ", "тақтайшамен жүргізуші"],
            ["Багаж", "өзіңіз", "көлікке дейін өзіңіз", "жүргізуші көмектеседі"],
            [
              "Рейс кешіксе",
              "—",
              "тапсырыс қонғаннан кейін",
              "рейсті бақылаймыз, 60 минут тегін күту",
            ],
            ["Түнде", "23:00-ден кейін жоқ", "иә", "24/7, түнгі қосымша ақысыз"],
          ],
        },
        { type: "h2", text: "VIP трансферді қашан таңдаған дұрыс" },
        {
          type: "ul",
          items: [
            "Іскерлік сапар: әуежайдан бірден кездесуге, кешікпей",
            "Серіктесті немесе қонақты қарсы алу: ол көлікке отырғанда сізге хабарлаймыз",
            "Балалар мен багажы бар отбасы: балалар креслосы тегін, бір көлікте 6 жолаушыға дейін",
            "Түнгі немесе ерте рейс: тәулік бойы жұмыс істейміз",
            "Топ немесе делегация: бірдей бірнеше көлік, бірыңғай кесте",
          ],
        },
      ],
      faq: [
        {
          q: "Әуежайдан орталыққа ең арзан қалай жетуге болады?",
          a: "LRT немесе қалалық автобуспен: LRT — 200 ₸, 06:00-ден 23:00-ге дейін. Автобус нөмірлерін 2ГИС немесе Avtobys-тан нақтылаңыз.",
        },
        {
          q: "Әуежайдан орталыққа VIP трансфер қанша тұрады?",
          a: "Көлікке 25 000 ₸-ден. Баға брондау кезінде бекітіледі; тақтайшамен қарсы алу, багажға көмек және қонғаннан кейін 60 минут күту кіреді.",
        },
        {
          q: "Түнде әуежайдан қалай кетуге болады?",
          a: "23:00-ден кейін LRT жұмыс істемейді. Такси немесе алдын ала тапсырыс берілген трансфер қалады — біз 24/7 жұмыс істейміз.",
        },
      ],
    },
    en: {
      title: "Astana Airport to the City Centre: LRT, Taxi or VIP Transfer",
      tldr: "From Astana airport you can reach the city by LRT (06:00–23:00, 200 ₸), city bus, app taxi or a VIP transfer. For business trips, families with luggage, night flights and meeting guests, a VIP transfer is the easiest option: a driver with a name sign in arrivals, help with luggage and a fixed price from 25 000 ₸.",
      description:
        "All the ways to get from Astana airport to the city centre: LRT, bus, taxi and a VIP transfer in a Hyundai Staria LUXE. Compared by price, time, luggage and comfort.",
      body: [
        {
          type: "p",
          text: "There are four ways into Astana from the international airport: the LRT light rail, a city bus, an app taxi and a pre-booked transfer with a driver. The first three work if you travel light and are not in a hurry. On a business trip, when meeting a partner, travelling with family and suitcases, or landing at night, the difference becomes obvious.",
        },
        { type: "h2", text: "LRT: fast and cheap if you travel light" },
        {
          type: "p",
          text: "Since May 2026 Astana has an LRT light-rail line from the international airport across the left bank to Nurly Zhol railway station. According to local media, trains run from 06:00 to 23:00 and a ride costs 200 ₸. The downsides: no service after 23:00, you still need to get from the station to your hotel, and transfers with big suitcases or children are awkward.",
        },
        { type: "h2", text: "City bus and app taxi" },
        {
          type: "p",
          text: "City buses run from the airport — check route numbers in 2GIS or the Avtobys app, as they change. App taxis can be ordered from arrivals; the price depends on demand and the car is whatever is nearby. The driver does not meet you inside and does not wait if your flight is late.",
        },
        { type: "h2", text: "VIP transfer: a meet & greet, not a car hunt" },
        {
          type: "p",
          text: "A VIP transfer is booked in advance. We track your flight, and a smartly dressed driver waits in the arrivals hall with a sign bearing your name or company. The driver helps with your luggage and walks you to a Hyundai Staria LUXE with leather captain's seats, climate control, privacy curtains, water and Wi-Fi.",
        },
        {
          type: "table",
          head: ["", "LRT", "Taxi", "VIP transfer"],
          rows: [
            ["Price", "200 ₸", "app fare", "from 25 000 ₸, fixed"],
            ["Meet in arrivals", "no", "no", "driver with a name sign"],
            ["Luggage", "you carry it", "to the car yourself", "driver helps"],
            ["Flight delay", "—", "ordered after landing", "flight tracked, 60 min free waiting"],
            ["At night", "not after 23:00", "yes", "24/7, no night surcharge"],
          ],
        },
        { type: "h2", text: "When a VIP transfer makes sense" },
        {
          type: "ul",
          items: [
            "Business trips: straight from the plane to a meeting, on time",
            "Meeting a partner or guest: we message you once they are in the car",
            "Families with luggage: free child seats, up to 6 passengers per car",
            "Late-night or early flights: we work around the clock",
            "First time in Astana: no apps, maps or addresses to figure out",
            "Groups and delegations: several identical cars on one schedule",
          ],
        },
      ],
      faq: [
        {
          q: "What is the cheapest way from Astana airport to the city?",
          a: "The LRT (200 ₸, 06:00–23:00) or a city bus. Check bus numbers in 2GIS or Avtobys.",
        },
        {
          q: "How much is a VIP transfer from the airport to the centre?",
          a: "From 25 000 ₸ per car. The price is fixed at booking and includes a name-sign meet & greet, luggage help and up to 60 minutes of free waiting.",
        },
        {
          q: "How do I get from the airport at night?",
          a: "The LRT stops at 23:00. Your options are a taxi or a pre-booked transfer — we operate 24/7 with no night surcharge.",
        },
      ],
    },
  },
};
