import type { Post } from "@/lib/blog";
import cover from "@/assets/fleet/sprinter.webp";

export const razvozkaSotrudnikovMikroavtobus: Post = {
  slug: "razvozka-sotrudnikov-mikroavtobus",
  date: "2026-12-27",
  updated: "2026-12-27",
  image: cover,
  imageWidth: 1280,
  imageHeight: 1024,
  minutes: 4,
  related: [
    "transport-korporativnoe-meropriyatie",
    "avto-s-voditelem-dlya-kompaniy",
    "arenda-mikroavtobusa-astana-cena",
  ],
  service: "fleet",
  orderSlugs: ["mikroavtobus-s-voditelem", "arenda-avtobusa", "vstrecha-delegaciy"],
  t: {
    ru: {
      title: "Развозка сотрудников и корпоративов на микроавтобусе в Астане",
      description:
        "Развозка сотрудников, трансфер на корпоратив и тимбилдинг на микроавтобусе или автобусе с водителем в Астане. Hiace от 10 000 ₸/час, Sprinter от 15 000 ₸/час.",
      tldr: "Для развозки сотрудников и корпоративных мероприятий в Астане удобны микроавтобусы с водителем: Toyota Hiace на 14 мест от 10 000 ₸ в час, Mercedes Sprinter до 20 мест от 15 000 ₸ в час, а для больших коллективов — автобусы Yutong и Higer до 50 мест от 16 000 ₸ в час. Для компаний работаем по договору.",
      body: [
        {
          type: "p",
          text: "Корпоратив, выездное совещание, тимбилдинг или поздняя смена — во всех этих случаях компании нужно, чтобы сотрудники приехали вовремя и вернулись домой без такси.",
        },
        {
          type: "h2",
          text: "Транспорт для компаний",
        },
        {
          type: "table",
          head: ["Транспорт", "Мест", "1 час"],
          rows: [
            ["Toyota Hiace", "14", "10 000 ₸"],
            ["Mercedes Sprinter (новый)", "до 20", "15 000 ₸"],
            ["Mercedes Sprinter VIP", "14", "20 000 ₸"],
            ["Автобус Yutong", "до 50", "16 000 ₸"],
            ["Автобус Higer", "до 50", "18 000 ₸"],
          ],
        },
        {
          type: "h2",
          text: "Когда заказывают",
        },
        {
          type: "ul",
          items: [
            "Корпоративный вечер: привезти в ресторан и развезти по домам",
            "Выездное совещание или тимбилдинг за городом",
            "Трансфер участников конференции между отелем и площадкой",
            "Встреча новой команды или делегации в аэропорту",
          ],
        },
        {
          type: "h2",
          text: "Как организовать развозку",
        },
        {
          type: "ol",
          items: [
            "Соберите адреса сотрудников и сгруппируйте их по районам.",
            "Определите время подачи и маршрут — менеджер поможет оптимизировать.",
            "Для больших коллективов закажите несколько машин по районам.",
            "Для регулярных поездок оформите договор — счёт и закрывающие документы на компанию.",
          ],
        },
        {
          type: "p",
          text: "Микроавтобусы — на странице [микроавтобус с водителем](/mikroavtobus-s-voditelem), автобусы — [аренда автобуса](/arenda-avtobusa).",
        },
      ],
      faq: [
        {
          q: "Сколько стоит развозка сотрудников на микроавтобусе?",
          a: "Toyota Hiace — от 10 000 ₸ в час, Mercedes Sprinter — от 15 000 ₸ в час, автобус — от 16 000 ₸ в час.",
        },
        {
          q: "Работаете ли вы с юридическими лицами?",
          a: "Да, для компаний оформляем договор, счёт и закрывающие документы.",
        },
        {
          q: "Можно развезти сотрудников по домам после корпоратива?",
          a: "Да, водитель развезёт по согласованным адресам — сгруппируйте их по районам.",
        },
      ],
    },
    kz: {
      title: "Астанада қызметкерлер мен корпоративтерді шағын автобуспен тасымалдау",
      description:
        "Астанада жүргізушісі бар шағын автобуспен немесе автобуспен қызметкерлерді тасымалдау, корпоративке және тимбилдингке трансфер. Hiace сағатына 10 000 ₸-ден, Sprinter 15 000 ₸-ден.",
      tldr: "Астанада қызметкерлерді тасымалдау мен корпоративтік іс-шараларға жүргізушісі бар шағын автобустар ыңғайлы: 14 орындық Toyota Hiace сағатына 10 000 ₸-ден, 20 орынға дейінгі Mercedes Sprinter сағатына 15 000 ₸-ден, ал үлкен ұжымдарға 50 орынға дейінгі Yutong және Higer автобустары сағатына 16 000 ₸-ден. Компаниялармен шарт бойынша жұмыс істейміз.",
      body: [
        {
          type: "p",
          text: "Корпоратив, көшпелі жиналыс, тимбилдинг немесе кешкі ауысым — осының бәрінде компанияға қызметкерлер уақытында келіп, үйге таксисіз қайтуы маңызды.",
        },
        {
          type: "h2",
          text: "Компанияларға арналған көлік",
        },
        {
          type: "table",
          head: ["Көлік", "Орын", "1 сағат"],
          rows: [
            ["Toyota Hiace", "14", "10 000 ₸"],
            ["Mercedes Sprinter (жаңа)", "20-ға дейін", "15 000 ₸"],
            ["Mercedes Sprinter VIP", "14", "20 000 ₸"],
            ["Yutong автобусы", "50-ге дейін", "16 000 ₸"],
            ["Higer автобусы", "50-ге дейін", "18 000 ₸"],
          ],
        },
        {
          type: "h2",
          text: "Қашан тапсырыс береді",
        },
        {
          type: "ul",
          items: [
            "Корпоративтік кеш: мейрамханаға апарып, үйлерге жеткізу",
            "Қала сыртындағы көшпелі жиналыс немесе тимбилдинг",
            "Конференция қатысушыларын қонақүй мен алаң арасында тасымалдау",
            "Жаңа команданы немесе делегацияны әуежайдан қарсы алу",
          ],
        },
        {
          type: "h2",
          text: "Тасымалдауды қалай ұйымдастыру",
        },
        {
          type: "ol",
          items: [
            "Қызметкерлердің мекенжайларын жинап, аудандар бойынша топтастырыңыз.",
            "Беру уақыты мен маршрутты анықтаңыз — менеджер оңтайландыруға көмектеседі.",
            "Үлкен ұжымдарға аудандар бойынша бірнеше көлік тапсырыс беріңіз.",
            "Тұрақты сапарларға шарт жасаңыз — шот және жабу құжаттары компания атына.",
          ],
        },
        {
          type: "p",
          text: "Барлық көліктер — [автопарк](/kz/fleet) бетінде.",
        },
      ],
      faq: [
        {
          q: "Қызметкерлерді шағын автобуспен тасымалдау қанша тұрады?",
          a: "Toyota Hiace — сағатына 10 000 ₸-ден, Mercedes Sprinter — 15 000 ₸-ден, автобус — 16 000 ₸-ден.",
        },
        {
          q: "Заңды тұлғалармен жұмыс істейсіздер ме?",
          a: "Иә, компанияларға шарт, шот және жабу құжаттарын рәсімдейміз.",
        },
        {
          q: "Корпоративтен кейін қызметкерлерді үйлеріне жеткізуге бола ма?",
          a: "Иә, жүргізуші келісілген мекенжайларға жеткізеді — оларды аудандар бойынша топтастырыңыз.",
        },
      ],
    },
    en: {
      title: "Staff shuttles and corporate events by minibus in Astana",
      description:
        "Staff shuttles, corporate party and team-building transfers by minibus or bus with a driver in Astana. Hiace from 10,000 ₸/hour, Sprinter from 15,000 ₸/hour.",
      tldr: "For staff shuttles and corporate events in Astana, minibuses with a driver work best: a 14-seat Toyota Hiace from 10,000 ₸ per hour, a Mercedes Sprinter with up to 20 seats from 15,000 ₸ per hour, and for large teams Yutong and Higer coaches with up to 50 seats from 16,000 ₸ per hour. We work with companies under contract.",
      body: [
        {
          type: "p",
          text: "A corporate party, an off-site meeting, team building or a late shift — in each case a company needs its people to arrive on time and get home without taxis.",
        },
        {
          type: "h2",
          text: "Transport for companies",
        },
        {
          type: "table",
          head: ["Vehicle", "Seats", "1 hour"],
          rows: [
            ["Toyota Hiace", "14", "10,000 ₸"],
            ["Mercedes Sprinter (new)", "up to 20", "15,000 ₸"],
            ["Mercedes Sprinter VIP", "14", "20,000 ₸"],
            ["Yutong coach", "up to 50", "16,000 ₸"],
            ["Higer coach", "up to 50", "18,000 ₸"],
          ],
        },
        {
          type: "h2",
          text: "When companies book",
        },
        {
          type: "ul",
          items: [
            "A corporate evening: drive staff to the restaurant and take them home",
            "An off-site meeting or team building out of town",
            "Conference transfers between the hotel and the venue",
            "Meeting a new team or delegation at the airport",
          ],
        },
        {
          type: "h2",
          text: "How to organise a shuttle",
        },
        {
          type: "ol",
          items: [
            "Collect staff addresses and group them by district.",
            "Set pickup times and the route — our manager will help optimise it.",
            "For large teams, book several vehicles by district.",
            "For regular trips, sign a contract — invoices and closing documents in the company's name.",
          ],
        },
        {
          type: "p",
          text: "All vehicles are on the [fleet](/en/fleet) page.",
        },
      ],
      faq: [
        {
          q: "How much does a staff shuttle by minibus cost?",
          a: "Toyota Hiace — from 10,000 ₸ per hour, Mercedes Sprinter — from 15,000 ₸ per hour, coach — from 16,000 ₸ per hour.",
        },
        {
          q: "Do you work with companies?",
          a: "Yes, we provide a contract, invoices and closing documents for companies.",
        },
        {
          q: "Can you drive staff home after a corporate party?",
          a: "Yes, the driver takes everyone to the agreed addresses — group them by district.",
        },
      ],
    },
  },
};
