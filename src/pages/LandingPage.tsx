import { Link, useLoaderData } from "@tanstack/react-router";
import type { LandingData, PostLink } from "@/lib/route-data";
import { Reveal } from "@/components/site/Reveal";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PHONE, wa } from "@/i18n/dictionaries";
import type { Landing, LandingSection } from "@/content/landings";
import { PHOTOS } from "@/content/images";
import { rich } from "@/components/site/rich";
import { ModelCard, MoreChips } from "@/components/site/FleetCatalog";
import { FLEET_CATEGORIES, FLEET_UI, fleetModel } from "@/content/fleet-catalog";

function Section({ s }: { s: LandingSection }) {
  return (
    <div>
      <h2 className="font-display text-2xl md:text-3xl mt-10 mb-4 leading-tight">{s.h2}</h2>
      {s.paragraphs?.map((p) => (
        <p key={p} className="text-foreground/80 leading-relaxed mb-5">
          {rich(p)}
        </p>
      ))}
      {s.list && (
        <ul className="mb-6 space-y-2">
          {s.list.map((it) => (
            <li key={it} className="flex items-start gap-3 text-foreground/80">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
              <span className="leading-relaxed">{rich(it)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function WaButton({ text }: { text: string }) {
  return (
    <a
      href={wa(text)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium text-background bg-gradient-to-br from-[var(--gold-bright)] to-[var(--gold)] shadow-[var(--shadow-gold)] hover:scale-[1.02] transition-transform"
    >
      Написать в WhatsApp {PHONE}
    </a>
  );
}

function FleetCards({ id, models }: { id?: string; models?: string[] }) {
  const cat = id ? FLEET_CATEGORIES.find((c) => c.id === id) : undefined;
  const list = models
    ? models.map(fleetModel).filter((m): m is NonNullable<typeof m> => !!m)
    : (cat?.models ?? []);
  const more = models ? [] : (cat?.more ?? []);
  if (list.length === 0 && more.length === 0) return null;
  const title = cat
    ? list.length > 0
      ? `${cat.title.ru}: фото и цены`
      : `${cat.title.ru} в автопарке`
    : "Фото и цены";
  return (
    <div className="mt-10">
      <h2 className="font-display text-2xl md:text-3xl mb-4 leading-tight">{title}</h2>
      {list.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-5">
          {list.map((m) => (
            <ModelCard key={m.id} m={m} />
          ))}
        </div>
      )}
      {more.length > 0 && <MoreChips items={more} />}
      <p className="mt-4 text-sm text-foreground/55">{FLEET_UI.ru.note}</p>
    </div>
  );
}

export function LandingPage({ page, posts = [] }: { page: Landing; posts?: PostLink[] }) {
  const photo = PHOTOS[page.photo];
  return (
    <>
      <article className="pt-32 md:pt-40 pb-8 bg-background">
        <div className="max-w-3xl mx-auto px-5 md:px-10">
          <Reveal>
            <Link
              to="/services"
              className="inline-block py-2 text-[11px] uppercase tracking-[0.25em] text-gold hover:text-gold-bright transition-colors"
            >
              ← Все услуги
            </Link>
            <div className="mt-5 text-[10px] uppercase tracking-[0.35em] text-gold">
              {page.eyebrow}
            </div>
            <h1 className="mt-3 font-display text-4xl md:text-5xl leading-[1.05]">{page.h1}</h1>
            <p className="mt-5 text-foreground/80 leading-relaxed">{page.lead}</p>
            <div className="mt-6">
              <WaButton text={page.waText} />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-8 relative aspect-[16/9] rounded-2xl overflow-hidden border border-gold/20 shadow-luxe">
              <img
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt.ru}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </article>

      <section className="pb-12 bg-background">
        <div className="max-w-3xl mx-auto px-5 md:px-10 text-[15px] md:text-base">
          {page.sections.map((s) => (
            <Section key={s.h2} s={s} />
          ))}

          {(page.fleet || page.fleetModels) && (
            <FleetCards id={page.fleet} models={page.fleetModels} />
          )}

          <h2 className="font-display text-2xl md:text-3xl mt-12 mb-4 leading-tight">
            {page.priceTitle}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gold/15">
            <table className="w-full text-[13px] sm:text-sm">
              <thead>
                <tr className="bg-[var(--surface)]">
                  {page.priceHead.map((h) => (
                    <th
                      key={h}
                      className="text-left font-display text-gold px-2.5 sm:px-4 py-3 border-b border-gold/15"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.priceRows.map((r) => (
                  <tr key={r[0]} className="border-b border-gold/10 last:border-0">
                    {r.map((cell, ci) => (
                      <td key={ci} className="px-2.5 sm:px-4 py-3 text-foreground/80">
                        {/* число и ₸ не разрываем, «от» может уйти на строку выше */}
                        {cell.replace(/(\d) (?=\d|₸)/g, "$1\u00a0")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-foreground/55 leading-relaxed">{page.priceNote}</p>

          {page.after.map((s) => (
            <Section key={s.h2} s={s} />
          ))}

          <div className="mt-12">
            <h2 className="font-display text-2xl md:text-3xl mb-6">Частые вопросы</h2>
            <div className="space-y-4">
              {page.faq.map((f) => (
                <div key={f.q} className="rounded-xl border border-gold/15 bg-[var(--surface)] p-5">
                  <h3 className="font-display text-lg">{f.q}</h3>
                  <p className="mt-2 text-sm text-foreground/75 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          {page.blog && (
            <p className="mt-8 rounded-xl border border-gold/25 bg-[var(--surface)]/60 p-5 text-foreground/85">
              Подробнее:{" "}
              <Link
                to={`/blog/${page.blog.slug}` as string}
                className="text-gold border-b border-gold/40 hover:border-gold transition-colors"
              >
                {page.blog.label} →
              </Link>
            </p>
          )}

          {posts.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-xl md:text-2xl mb-4">Статьи по теме</h2>
              <ul className="space-y-2">
                {posts.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to={`/blog/${p.slug}` as string}
                      className="text-gold border-b border-gold/30 hover:border-gold transition-colors"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10">
            <h2 className="font-display text-xl md:text-2xl mb-4">Смотрите также</h2>
            <ul className="grid sm:grid-cols-3 gap-3">
              {page.related.map((r) => (
                <li key={r.to}>
                  <Link
                    to={r.to}
                    className="block h-full rounded-xl border border-gold/15 bg-[var(--surface)] p-4 text-sm hover:border-gold/40 hover:text-gold transition-colors"
                  >
                    {r.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 rounded-2xl border border-gold/30 bg-[var(--surface)]/60 p-6 md:p-8 text-center">
            <p className="text-foreground/85">{page.cta}</p>
            <div className="mt-5">
              <WaButton text={page.waText} />
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

/** Компонент маршрута: данные приходят из loader'а (см. lib/landing-route). */
export function LandingRouted() {
  const data = useLoaderData({ strict: false }) as LandingData;
  return <LandingPage page={data.page} posts={data.posts} />;
}
