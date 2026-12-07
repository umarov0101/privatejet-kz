import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { FinalCTA } from "@/components/site/FinalCTA";
import { allDirections } from "@/content/directions";
import { getDirectionText } from "@/content/directions-i18n";
import { DAY_TRIP_KM_RATE, KM_RATE } from "@/content/rate";
import { PHOTOS } from "@/content/images";
import { withLocale } from "@/i18n/path";
import type { Locale } from "@/i18n/dictionaries";

const L = {
  ru: {
    eyebrow: "Межгород",
    h1: "Междугородние и международные поездки из Астаны",
    lead: "Hyundai Staria LUXE с водителем для поездок по Казахстану и за его пределы.",
    cards: [
      {
        title: "Поездка в одну сторону",
        price: `от ${KM_RATE} ₸/км`,
        text: "Трансфер из Астаны в Боровое, Павлодар, другие города Казахстана и международные направления. Стоимость рассчитывается по километражу маршрута.",
      },
      {
        title: "Аренда на день с выездом за город",
        price: "от 150 000 ₸",
        text: `Аренда автомобиля с водителем на 12 часов — 150 000 ₸. При выезде за пределы Астаны дополнительно оплачивается междугородний пробег — ${DAY_TRIP_KM_RATE} ₸/км в обе стороны.`,
      },
    ],
    note: "При многодневных поездках аренда оплачивается за каждый день.",
    choose:
      "Выберите направление, чтобы узнать стоимость поездки, время в пути и оформить заказ в WhatsApp.",
    rate: `от ${KM_RATE} ₸/км`,
    more: "Подробнее и заказ",
    km: "км",
  },
  kz: {
    eyebrow: "Қалааралық",
    h1: "Астанадан қалааралық және халықаралық сапарлар",
    lead: "Қазақстан бойынша және одан тыс сапарларға жүргізушісі бар Hyundai Staria LUXE.",
    cards: [
      {
        title: "Бір бағытқа сапар",
        price: `${KM_RATE} ₸/км-ден`,
        text: "Астанадан Бурабайға, Павлодарға, Қазақстанның басқа қалаларына және халықаралық бағыттарға трансфер. Құны маршруттың шақырымы бойынша есептеледі.",
      },
      {
        title: "Қала сыртына шығумен бір күнге жалға алу",
        price: "150 000 ₸-ден",
        text: `Жүргізушісі бар көлікті 12 сағатқа жалға алу — 150 000 ₸. Астанадан тыс шыққанда қалааралық жүріс қосымша төленеді — екі бағытта ${DAY_TRIP_KM_RATE} ₸/км.`,
      },
    ],
    note: "Көп күндік сапарларда жалға алу әр күн үшін төленеді.",
    choose:
      "Сапар құнын, жол уақытын білу және WhatsApp арқылы тапсырыс беру үшін бағытты таңдаңыз.",
    rate: `${KM_RATE} ₸/км-ден`,
    more: "Толығырақ және тапсырыс",
    km: "км",
  },
  en: {
    eyebrow: "Intercity",
    h1: "Intercity and International Trips from Astana",
    lead: "A Hyundai Staria LUXE with a driver for trips across Kazakhstan and beyond.",
    cards: [
      {
        title: "One-way transfer",
        price: `from ${KM_RATE} ₸/km`,
        text: "Transfers from Astana to Borovoe (Burabay), Pavlodar, other cities of Kazakhstan and international destinations. The price is based on the route distance.",
      },
      {
        title: "Day hire with an out-of-town trip",
        price: "from 150 000 ₸",
        text: `A car with a driver for 12 hours costs 150 000 ₸. When you leave Astana, intercity mileage is added at ${DAY_TRIP_KM_RATE} ₸/km both ways.`,
      },
    ],
    note: "For multi-day trips, the hire is paid for each day.",
    choose: "Choose a destination to see the price, travel time and book on WhatsApp.",
    rate: `from ${KM_RATE} ₸/km`,
    more: "Details and booking",
    km: "km",
  },
} as const;

export function DirectionsHubPage({ locale = "ru" }: { locale?: Locale }) {
  const directions = allDirections();
  const l = L[locale];

  return (
    <>
      <section className="pt-32 md:pt-44 pb-12 bg-background">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <Reveal>
            <div className="text-[10px] uppercase tracking-[0.35em] text-gold mb-4">
              {l.eyebrow}
            </div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.02]">{l.h1}</h1>
            <p className="mt-6 max-w-2xl text-foreground/70 text-lg">{l.lead}</p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 grid md:grid-cols-2 gap-5">
              {l.cards.map((c) => (
                <div
                  key={c.title}
                  className="rounded-2xl border border-gold/25 bg-[var(--surface)]/60 p-6 md:p-7"
                >
                  <h2 className="font-display text-2xl leading-tight">{c.title}</h2>
                  <div className="mt-2 font-display text-3xl gradient-gold-text">{c.price}</div>
                  <p className="mt-4 text-foreground/75 leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-foreground/60">{l.note}</p>
            <p className="mt-8 text-foreground/80">{l.choose}</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 bg-background">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {directions.map((d, i) => {
              const tx = getDirectionText(d, locale);
              const photo = PHOTOS[d.photo];
              return (
                <Reveal key={d.slug} delay={(i % 6) * 80}>
                  <Link
                    to={withLocale(locale, `/${d.slug}`)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/15 bg-[var(--surface)] hover:border-gold/40 transition-colors"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={photo.alt[locale]}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-display text-2xl leading-tight group-hover:text-gold transition-colors">
                        {locale === "en" ? "Astana" : "Астана"} — {tx.city}
                      </h2>
                      <div className="mt-3 text-sm text-foreground/60">
                        ~{d.km} {l.km} · {tx.duration} · {l.rate}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm text-gold border-b border-gold/40 group-hover:border-gold pb-1 self-start transition-colors">
                        {l.more}
                        <span className="transition-transform group-hover:translate-x-1">→</span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

export function DirectionsHubRu() {
  return <DirectionsHubPage locale="ru" />;
}

export function DirectionsHubKz() {
  return <DirectionsHubPage locale="kz" />;
}

export function DirectionsHubEn() {
  return <DirectionsHubPage locale="en" />;
}
