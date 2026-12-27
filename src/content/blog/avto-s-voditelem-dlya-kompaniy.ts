import type { Post } from "@/lib/blog";
import cover from "@/assets/staria-restaurant-business.webp";

export const avtoSVoditelemDlyaKompaniy: Post = {
  slug: "avto-s-voditelem-dlya-kompaniy",
  date: "2026-12-27",
  updated: "2026-12-27",
  image: cover,
  imageWidth: 750,
  imageHeight: 1000,
  minutes: 4,
  related: [
    "razvozka-sotrudnikov-mikroavtobus",
    "komandirovka-v-astanu-transport",
    "kortezh-dlya-delegacii-maybach-v-class-sprinter",
  ],
  service: "fleet",
  orderSlugs: ["arenda-avto-s-voditelem", "vstrecha-delegaciy", "fleet"],
  t: {
    ru: {
      title: "Авто с водителем для компаний в Астане: договор и документы",
      description:
        "Аренда авто с водителем для компаний в Астане: договор, оплата по счёту, закрывающие документы. Седаны, минивэны, микроавтобусы для сотрудников, гостей и мероприятий.",
      tldr: "Компании в Астане заказывают авто с водителем по договору: оплата по счёту, закрывающие документы, один менеджер на все заявки. Доступен весь автопарк — от Toyota Camry (7 000 ₸ в час) и минивэна Hyundai Staria LUXE (от 15 000 ₸ в час) до Mercedes-Maybach, микроавтобусов и автобусов.",
      body: [
        {
          type: "p",
          text: "Для бизнеса важно не только качество поездки, но и порядок в документах. Мы работаем с компаниями по договору — бухгалтерии не нужно разбираться с чеками такси.",
        },
        {
          type: "h2",
          text: "Что получает компания",
        },
        {
          type: "ul",
          items: [
            "Договор на транспортное обслуживание",
            "Оплата по счёту безналичным расчётом",
            "Закрывающие документы по каждой поездке или за период",
            "Один менеджер, который знает ваши задачи и гостей",
            "Машины любого класса под разные задачи",
          ],
        },
        {
          type: "h2",
          text: "Для каких задач",
        },
        {
          type: "table",
          head: ["Задача", "Транспорт", "Цена за час"],
          rows: [
            ["Командировки сотрудников", "Toyota Camry", "от 7 000 ₸"],
            [
              "Встреча партнёров в аэропорту",
              "Hyundai Staria LUXE, Mercedes S-Class",
              "от 15 000 ₸",
            ],
            ["VIP-гости и первые лица", "Mercedes-Maybach", "от 25 000 ₸"],
            ["Делегации", "Mercedes V-Class, Sprinter VIP", "от 20 000 ₸"],
            ["Развозка и корпоративы", "Toyota Hiace, Sprinter, автобусы", "от 10 000 ₸"],
          ],
        },
        {
          type: "h2",
          text: "Как начать работу",
        },
        {
          type: "ol",
          items: [
            "Напишите менеджеру в WhatsApp и пришлите реквизиты компании.",
            "Согласуем договор и порядок заявок.",
            "Ваши сотрудники отправляют заявки — мы подтверждаем машину и водителя.",
            "По итогу периода — счёт и закрывающие документы.",
          ],
        },
        {
          type: "p",
          text: "Подробнее о встрече делегаций — на странице [встреча делегаций](/vstrecha-delegaciy), весь автопарк — [аренда авто с водителем](/arenda-avto-s-voditelem).",
        },
      ],
      faq: [
        {
          q: "Работаете ли вы с юридическими лицами по договору?",
          a: "Да, оформляем договор, выставляем счёт и предоставляем закрывающие документы.",
        },
        {
          q: "Можно ли оплатить по безналичному расчёту?",
          a: "Да, компании оплачивают поездки по счёту.",
        },
        {
          q: "Какие машины доступны для компаний?",
          a: "Весь автопарк: седаны, внедорожники, минивэны, микроавтобусы и автобусы — все с водителем.",
        },
      ],
    },
    kz: {
      title: "Астанада компанияларға жүргізушісі бар көлік: шарт және құжаттар",
      description:
        "Астанада компанияларға жүргізушісі бар көлік жалдау: шарт, шот бойынша төлем, жабу құжаттары. Қызметкерлер, қонақтар мен іс-шараларға седандар, минивэндер, шағын автобустар.",
      tldr: "Астанадағы компаниялар жүргізушісі бар көлікке шарт бойынша тапсырыс береді: шот бойынша төлем, жабу құжаттары, барлық өтінімге бір менеджер. Бүкіл автопарк қолжетімді — Toyota Camry (сағатына 7 000 ₸) мен Hyundai Staria LUXE минивэнінен (сағатына 15 000 ₸-ден) бастап Mercedes-Maybach, шағын автобустар мен автобустарға дейін.",
      body: [
        {
          type: "p",
          text: "Бизнес үшін сапардың сапасы ғана емес, құжаттардағы тәртіп те маңызды. Біз компаниялармен шарт бойынша жұмыс істейміз — бухгалтерияға такси чектерін реттеудің қажеті жоқ.",
        },
        {
          type: "h2",
          text: "Компания не алады",
        },
        {
          type: "ul",
          items: [
            "Көлікпен қызмет көрсету шарты",
            "Қолма-қолсыз есеппен шот бойынша төлем",
            "Әр сапар немесе кезең бойынша жабу құжаттары",
            "Сіздің міндеттеріңіз бен қонақтарыңызды білетін бір менеджер",
            "Әртүрлі міндеттерге кез келген кластағы көліктер",
          ],
        },
        {
          type: "h2",
          text: "Қандай міндеттерге",
        },
        {
          type: "table",
          head: ["Міндет", "Көлік", "Сағаттық баға"],
          rows: [
            ["Қызметкерлердің іссапарлары", "Toyota Camry", "7 000 ₸-ден"],
            [
              "Серіктестерді әуежайдан қарсы алу",
              "Hyundai Staria LUXE, Mercedes S-Class",
              "15 000 ₸-ден",
            ],
            ["VIP-қонақтар мен бірінші тұлғалар", "Mercedes-Maybach", "25 000 ₸-ден"],
            ["Делегациялар", "Mercedes V-Class, Sprinter VIP", "20 000 ₸-ден"],
            ["Тасымалдау және корпоративтер", "Toyota Hiace, Sprinter, автобустар", "10 000 ₸-ден"],
          ],
        },
        {
          type: "h2",
          text: "Жұмысты қалай бастау керек",
        },
        {
          type: "ol",
          items: [
            "WhatsApp арқылы менеджерге жазып, компания деректемелерін жіберіңіз.",
            "Шарт пен өтінімдер тәртібін келісеміз.",
            "Қызметкерлеріңіз өтінім жібереді — біз көлік пен жүргізушіні растаймыз.",
            "Кезең соңында — шот және жабу құжаттары.",
          ],
        },
        {
          type: "p",
          text: "Барлық көліктер — [автопарк](/kz/fleet) бетінде.",
        },
      ],
      faq: [
        {
          q: "Заңды тұлғалармен шарт бойынша жұмыс істейсіздер ме?",
          a: "Иә, шарт жасаймыз, шот шығарамыз және жабу құжаттарын береміз.",
        },
        {
          q: "Қолма-қолсыз есеппен төлеуге бола ма?",
          a: "Иә, компаниялар сапарларды шот бойынша төлейді.",
        },
        {
          q: "Компанияларға қандай көліктер қолжетімді?",
          a: "Бүкіл автопарк: седандар, жол талғамайтын көліктер, минивэндер, шағын автобустар және автобустар — бәрі жүргізушімен.",
        },
      ],
    },
    en: {
      title: "Car with a driver for companies in Astana: contract and invoices",
      description:
        "Car with a driver for companies in Astana: contract, payment by invoice, closing documents. Sedans, minivans and minibuses for staff, guests and corporate events.",
      tldr: "Companies in Astana book cars with a driver under contract: payment by invoice, closing documents and one manager for all requests. The whole fleet is available — from a Toyota Camry (7,000 ₸ per hour) and the Hyundai Staria LUXE minivan (from 15,000 ₸ per hour) to the Mercedes-Maybach, minibuses and coaches.",
      body: [
        {
          type: "p",
          text: "For a business, paperwork matters as much as the ride itself. We work with companies under contract, so your accounting team doesn't have to deal with taxi receipts.",
        },
        {
          type: "h2",
          text: "What a company gets",
        },
        {
          type: "ul",
          items: [
            "A transport services contract",
            "Payment by invoice via bank transfer",
            "Closing documents per trip or per period",
            "One manager who knows your tasks and guests",
            "Vehicles of any class for different needs",
          ],
        },
        {
          type: "h2",
          text: "What it's used for",
        },
        {
          type: "table",
          head: ["Task", "Vehicle", "Hourly price"],
          rows: [
            ["Staff business trips", "Toyota Camry", "from 7,000 ₸"],
            [
              "Meeting partners at the airport",
              "Hyundai Staria LUXE, Mercedes S-Class",
              "from 15,000 ₸",
            ],
            ["VIP guests and top officials", "Mercedes-Maybach", "from 25,000 ₸"],
            ["Delegations", "Mercedes V-Class, Sprinter VIP", "from 20,000 ₸"],
            ["Shuttles and corporate events", "Toyota Hiace, Sprinter, coaches", "from 10,000 ₸"],
          ],
        },
        {
          type: "h2",
          text: "How to get started",
        },
        {
          type: "ol",
          items: [
            "Message our manager on WhatsApp and send your company details.",
            "We agree on the contract and how requests are made.",
            "Your staff send requests — we confirm the vehicle and driver.",
            "At the end of the period — an invoice and closing documents.",
          ],
        },
        {
          type: "p",
          text: "All vehicles are on the [fleet](/en/fleet) page.",
        },
      ],
      faq: [
        {
          q: "Do you work with companies under contract?",
          a: "Yes, we sign a contract, issue invoices and provide closing documents.",
        },
        {
          q: "Can we pay by bank transfer?",
          a: "Yes, companies pay for trips by invoice.",
        },
        {
          q: "Which vehicles are available to companies?",
          a: "The whole fleet: sedans, SUVs, minivans, minibuses and coaches — all with a driver.",
        },
      ],
    },
  },
};
