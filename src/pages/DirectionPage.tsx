import { Link, useLoaderData } from "@tanstack/react-router";
import type { DirectionData } from "@/lib/route-data";
import { Reveal } from "@/components/site/Reveal";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PHONE, wa, type Locale } from "@/i18n/dictionaries";
import { withLocale } from "@/i18n/path";
import type { Direction } from "@/content/directions";
import { fmtKzt, getDirectionText, KM_RATE } from "@/content/directions-i18n";
import { PHOTOS } from "@/content/images";

const L = {
  ru: {
    back: "← Трансфер по направлениям",
    distance: "Расстояние",
    duration: "В пути",
    price: "Цена",
    rate: `от ${KM_RATE} ₸/км`,
    km: "км",
    priceTitle: (city: string) => `Сколько стоит такси и трансфер Астана — ${city}`,
    distLine: (city: string, km: number, dur: string) =>
      `Расстояние Астана — ${city} — ~${km} км, в пути ${dur}.`,
    book: "Заказать в WhatsApp",
    head: ["Вариант", "Расстояние", "Стоимость"],
    oneWay: "В одну сторону",
    roundTrip: "Туда-обратно",
    withWait: "Туда-обратно с ожиданием на месте",
    waitExtra: "+ ожидание — уточняйте в WhatsApp",
    from: "от ~",
    priceNote: `Расчёт по тарифу ${KM_RATE} ₸/км и примерному расстоянию по трассе. Топливо и платные трассы уже включены. Точную сумму фиксируем при бронировании и не меняем в пути.`,
    faq: "Частые вопросы",
    blog: "Подробнее о дороге:",
    blogCta: "маршрут, остановки и советы →",
    cta: (city: string) =>
      `Нужен трансфер Астана — ${city}? Напишите в WhatsApp — рассчитаем и подтвердим за пару минут.`,
    wa: (city: string) => `Здравствуйте! Хочу заказать трансфер Астана — ${city}.`,
  },
  kz: {
    back: "← Бағыттар бойынша трансфер",
    distance: "Қашықтық",
    duration: "Жолда",
    price: "Баға",
    rate: `${KM_RATE} ₸/км-ден`,
    km: "км",
    priceTitle: (city: string) => `Астана — ${city}: такси мен трансфер қанша тұрады`,
    distLine: (city: string, km: number, dur: string) =>
      `Астана — ${city} арақашықтығы — ~${km} км, жолда ${dur}.`,
    book: "WhatsApp арқылы тапсырыс беру",
    head: ["Нұсқа", "Қашықтық", "Құны"],
    oneWay: "Бір бағытқа",
    roundTrip: "Барып-қайту",
    withWait: "Орнында күтумен барып-қайту",
    waitExtra: "+ күту — WhatsApp-та нақтылаңыз",
    from: "~",
    priceNote: `Есеп ${KM_RATE} ₸/км тарифі және трасса бойынша шамамен алынған қашықтық негізінде. Жанармай мен ақылы жолдар бағаға кіреді. Нақты соманы брондау кезінде бекітеміз, жолда өзгермейді.`,
    faq: "Жиі қойылатын сұрақтар",
    blog: "Жол туралы толығырақ:",
    blogCta: "бағыт, аялдамалар және кеңестер →",
    cta: (city: string) =>
      `Астана — ${city} трансфері керек пе? WhatsApp-қа жазыңыз — бірнеше минутта есептеп, растаймыз.`,
    wa: (city: string) => `Сәлеметсіз бе! Астана — ${city} трансферіне тапсырыс бергім келеді.`,
  },
  en: {
    back: "← All destinations",
    distance: "Distance",
    duration: "Travel time",
    price: "Price",
    rate: `from ${KM_RATE} ₸/km`,
    km: "km",
    priceTitle: (city: string) => `Taxi or transfer from Astana to ${city}: price`,
    distLine: (city: string, km: number, dur: string) =>
      `Distance from Astana to ${city}: ~${km} km, ${dur} on the road.`,
    book: "Book on WhatsApp",
    head: ["Option", "Distance", "Price"],
    oneWay: "One way",
    roundTrip: "Return",
    withWait: "Return with waiting on site",
    waitExtra: "+ waiting — ask on WhatsApp",
    from: "from ~",
    priceNote: `Based on the ${KM_RATE} ₸/km rate and the approximate road distance. Fuel and tolls are included. We fix the exact total when you book; it does not change on the road.`,
    faq: "FAQ",
    blog: "More about the road:",
    blogCta: "route, stops and tips →",
    cta: (city: string) =>
      `Need a transfer from Astana to ${city}? Message us on WhatsApp — we will quote and confirm in minutes.`,
    wa: (city: string) => `Hello! I'd like to book a transfer from Astana to ${city}.`,
  },
} as const;

/** Сумма «от ~N ₸» (kz: «~N ₸-ден»). */
function priceLabel(locale: Locale, sum: number): string {
  return locale === "kz" ? `~${fmtKzt(sum)} ₸-ден` : `${L[locale].from}${fmtKzt(sum)} ₸`;
}

export function DirectionPage({ dir, locale = "ru" }: { dir: Direction; locale?: Locale }) {
  const l = L[locale];
  const tx = getDirectionText(dir, locale);
  const photo = PHOTOS[dir.photo];
  const oneWay = dir.km * KM_RATE;
  const hubPath = withLocale(locale, "/directions");

  return (
    <>
      <article className="pt-32 md:pt-40 pb-8 bg-background">
        <div className="max-w-3xl mx-auto px-5 md:px-10">
          <Reveal>
            <Link
              to={hubPath}
              className="inline-block py-2 text-[11px] uppercase tracking-[0.25em] text-gold hover:text-gold-bright transition-colors"
            >
              {l.back}
            </Link>
            <h1 className="mt-5 font-display text-4xl md:text-5xl leading-[1.05]">{tx.h1}</h1>
            <p className="mt-5 text-foreground/90 font-medium leading-relaxed">
              {l.distLine(tx.city, dir.km, tx.duration)}
            </p>
            <p className="mt-3 text-foreground/80 leading-relaxed">{tx.intro}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-7 grid grid-cols-3 gap-3">
              {[
                { k: l.distance, v: `~${dir.km} ${l.km}` },
                { k: l.duration, v: tx.duration },
                { k: l.oneWay, v: priceLabel(locale, oneWay) },
              ].map((f) => (
                <div
                  key={f.k}
                  className="rounded-xl border border-gold/20 bg-[var(--surface)]/60 p-4 text-center"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">
                    {f.k}
                  </div>
                  <div className="mt-1 font-display text-lg gradient-gold-text">{f.v}</div>
                </div>
              ))}
            </div>
            <a
              href={wa(l.wa(tx.city))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-background bg-gradient-to-br from-[var(--gold-bright)] to-[var(--gold)] hover:scale-[1.02] transition-transform"
            >
              {l.book}
            </a>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-8 relative aspect-[16/9] rounded-2xl overflow-hidden border border-gold/20 shadow-luxe">
              <img
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt[locale]}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </article>

      <section className="pb-12 bg-background">
        <div className="max-w-3xl mx-auto px-5 md:px-10 text-[15px] md:text-base">
          {tx.sections.map((s) => (
            <div key={s.h2}>
              <h2 className="font-display text-2xl md:text-3xl mt-10 mb-4 leading-tight">{s.h2}</h2>
              {s.text && <p className="text-foreground/80 leading-relaxed mb-5">{s.text}</p>}
              {s.list && (
                <ul className="mb-6 space-y-2">
                  {s.list.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-foreground/80">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      <span className="leading-relaxed">{it}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <h2 className="font-display text-2xl md:text-3xl mt-12 mb-4 leading-tight">
            {l.priceTitle(tx.city)}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gold/15">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--surface)]">
                  {l.head.map((h) => (
                    <th
                      key={h}
                      className="text-left font-display text-gold px-4 py-3 border-b border-gold/15"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  [l.oneWay, `~${dir.km} ${l.km}`, priceLabel(locale, oneWay)],
                  [l.roundTrip, `~${fmtKzt(dir.km * 2)} ${l.km}`, priceLabel(locale, oneWay * 2)],
                  [
                    l.withWait,
                    `~${fmtKzt(dir.km * 2)} ${l.km}`,
                    `${priceLabel(locale, oneWay * 2)} ${l.waitExtra}`,
                  ],
                ].map((r) => (
                  <tr key={r[0]} className="border-b border-gold/10 last:border-0">
                    {r.map((cell, ci) => (
                      <td key={ci} className="px-4 py-3 text-foreground/80">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-foreground/55 leading-relaxed">{l.priceNote}</p>

          {dir.blogSlug && (
            <p className="mt-8 rounded-xl border border-gold/25 bg-[var(--surface)]/60 p-5 text-foreground/85">
              {l.blog}{" "}
              <Link
                to={withLocale(locale, `/blog/${dir.blogSlug}`)}
                className="text-gold border-b border-gold/40 hover:border-gold transition-colors"
              >
                {l.blogCta}
              </Link>
            </p>
          )}

          <div className="mt-12">
            <h2 className="font-display text-2xl md:text-3xl mb-6">{l.faq}</h2>
            <div className="space-y-4">
              {tx.faq.map((f) => (
                <div key={f.q} className="rounded-xl border border-gold/15 bg-[var(--surface)] p-5">
                  <h3 className="font-display text-lg">{f.q}</h3>
                  <p className="mt-2 text-sm text-foreground/75 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-gold/30 bg-[var(--surface)]/60 p-6 md:p-8 text-center">
            <p className="text-foreground/85">{l.cta(tx.city)}</p>
            <a
              href={wa(l.wa(tx.city))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium text-background bg-gradient-to-br from-[var(--gold-bright)] to-[var(--gold)] shadow-[var(--shadow-gold)] hover:scale-[1.02] transition-transform"
            >
              WhatsApp {PHONE}
            </a>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

/** Компонент маршрута: данные приходят из loader'а (см. lib/direction-route). */
export function DirectionRouted() {
  const data = useLoaderData({ strict: false }) as DirectionData;
  return <DirectionPage dir={data.dir} locale={data.locale} />;
}
