import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useLocale } from "@/i18n/context";
import { wa } from "@/i18n/dictionaries";
import { Reveal } from "./Reveal";
import {
  FLEET_CATEGORIES,
  FLEET_UI,
  MORE_I18N,
  MORE_NOTE,
  type FleetModel,
} from "@/content/fleet-catalog";

export function ModelCard({ m }: { m: FleetModel }) {
  const { locale } = useLocale();
  const ui = FLEET_UI[locale];
  const [i, setI] = useState(0);
  const p = m.photos[i];
  return (
    <article
      className={`group h-full flex flex-col rounded-2xl overflow-hidden border bg-[var(--surface)] ${
        m.featured ? "border-gold/60 shadow-[var(--shadow-gold)]" : "border-gold/15"
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={p.src}
          alt={p.alt[locale]}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          style={p.pos ? { objectPosition: p.pos } : undefined}
        />
        {m.featured && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] text-background bg-gradient-to-br from-[var(--gold-bright)] to-[var(--gold)]">
            {ui.main}
          </span>
        )}
      </div>
      {m.photos.length > 1 && (
        <div className="flex gap-2 px-4 pt-3">
          {m.photos.map((ph, k) => (
            <button
              key={k}
              type="button"
              onClick={() => setI(k)}
              aria-label={ph.alt[locale]}
              className={`w-14 h-10 rounded-md overflow-hidden border transition-colors ${
                k === i ? "border-gold" : "border-gold/15 opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={ph.src}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover"
                style={ph.pos ? { objectPosition: ph.pos } : undefined}
              />
            </button>
          ))}
        </div>
      )}
      <div className="p-5 flex flex-col flex-1">
        <div className="text-[10px] uppercase tracking-[0.25em] text-gold/80">{m.cls[locale]}</div>
        <h3 className="mt-2 font-display text-2xl leading-tight">{m.name}</h3>
        <div className="mt-2 text-sm text-foreground/65">
          {m.seats ? `${ui.seats(m.seats)} · ` : ""}
          <span className="text-gold-bright">{m.featured ? ui.stariaPrice : ui.price}</span>
        </div>
        <div className="mt-auto pt-5">
          <a
            href={wa(ui.wa(m.name))}
            target="_blank"
            rel="noopener noreferrer"
            data-model={m.id}
            className={`inline-flex w-full justify-center px-6 py-3 rounded-full text-sm font-medium ${
              m.featured
                ? "text-background bg-gradient-to-br from-[var(--gold-bright)] to-[var(--gold)]"
                : "border border-gold/40 hover:border-gold hover:bg-gold/5"
            }`}
          >
            {m.featured ? ui.order : ui.ask}
          </a>
        </div>
      </div>
    </article>
  );
}

export function FleetCatalog() {
  const { locale } = useLocale();
  const ui = FLEET_UI[locale];
  const moreLabel = (s: string) => (locale === "ru" ? s : (MORE_I18N[s]?.[locale] ?? s));
  return (
    <section id="catalog" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <Reveal>
          <div className="text-[10px] uppercase tracking-[0.35em] text-gold mb-4">{ui.eyebrow}</div>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.05] max-w-4xl">{ui.h2}</h2>
          <p className="mt-5 max-w-2xl text-foreground/70">{ui.sub}</p>
        </Reveal>
        <nav className="mt-8 flex flex-wrap gap-2" aria-label={ui.eyebrow}>
          {FLEET_CATEGORIES.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="px-4 py-2 rounded-full text-sm border border-gold/25 hover:border-gold hover:bg-gold/5"
            >
              {c.title[locale]}
            </a>
          ))}
        </nav>

        {FLEET_CATEGORIES.map((c) => (
          <div key={c.id} id={c.id} className="mt-16 scroll-mt-28">
            <h2 className="font-display text-3xl md:text-4xl">{c.title[locale]}</h2>
            <p className="mt-2 max-w-2xl text-foreground/65">{c.intro[locale]}</p>
            {c.page && locale === "ru" && (
              <Link
                to={c.page}
                className="mt-2 inline-block text-sm text-gold underline underline-offset-4 decoration-gold/40 hover:text-gold-bright"
              >
                {c.pageLabel} — подробнее →
              </Link>
            )}
            {c.models.length > 0 && (
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {c.models.map((m, k) => (
                  <Reveal key={m.id} delay={k * 60}>
                    <ModelCard m={m} />
                  </Reveal>
                ))}
              </div>
            )}
            {c.more && c.more.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                <span className="text-foreground/55">{ui.more}</span>
                {c.more.map((s) => (
                  <a
                    key={s}
                    href={wa(ui.wa(moreLabel(s)))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full border border-gold/20 hover:border-gold text-foreground/80"
                  >
                    {moreLabel(s)}
                    {MORE_NOTE[s] && (
                      <span className="text-foreground/55"> ({MORE_NOTE[s][locale]})</span>
                    )}{" "}
                    · <span className="text-gold-bright">{ui.ask}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
