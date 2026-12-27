import { rich } from "@/components/site/rich";
import { formatPostDate } from "@/lib/format-date";
import { Link, useLoaderData } from "@tanstack/react-router";
import type { PostData } from "@/lib/route-data";
import { useLocale } from "@/i18n/context";
import { withLocale } from "@/i18n/path";
import { Reveal } from "@/components/site/Reveal";
import { FinalCTA } from "@/components/site/FinalCTA";
import { wa } from "@/i18n/dictionaries";
import { getPost } from "@/lib/blog";
import type { Block, Post } from "@/lib/blog";
import { orderLink } from "@/lib/order-links";
import { photoAltBySrc } from "@/content/images";

const SERVICE_LINKS: Record<
  NonNullable<Post["service"]>,
  { to: string; label: Record<string, string> }
> = {
  services: {
    to: "/services",
    label: {
      ru: "Все услуги и цены",
      kz: "Барлық қызметтер мен бағалар",
      en: "All services & prices",
    },
  },
  airport: {
    to: "/airport",
    label: {
      ru: "Трансфер из аэропорта NQZ",
      kz: "NQZ әуежайынан трансфер",
      en: "Airport transfer NQZ",
    },
  },
  fleet: {
    to: "/fleet",
    label: {
      ru: "Автопарк Hyundai Staria LUXE",
      kz: "Hyundai Staria LUXE автопаркі",
      en: "Hyundai Staria LUXE fleet",
    },
  },
};

const WA_ASK: Record<string, string> = {
  ru: "Уточнить в WhatsApp",
  kz: "WhatsApp арқылы нақтылау",
  en: "Ask on WhatsApp",
};

const TOP_ORDER: Record<string, string> = {
  ru: "Нужна поездка?",
  kz: "Сапар керек пе?",
  en: "Need a ride?",
};

const ORDER_TITLE: Record<string, string> = {
  ru: "Готовы заказать?",
  kz: "Тапсырыс беруге дайынсыз ба?",
  en: "Ready to book?",
};

function formatDate(iso: string, locale: string) {
  return formatPostDate(iso, locale);
}

/** Текст с ссылками вида [анкор](/путь) или [анкор](https://...). */
function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={i} className="font-display text-2xl md:text-3xl mt-10 mb-4 leading-tight">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={i} className="font-display text-xl md:text-2xl mt-8 mb-3 leading-tight">
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p key={i} className="text-foreground/80 leading-relaxed mb-5">
          {rich(block.text)}
        </p>
      );
    case "ul":
      return (
        <ul key={i} className="mb-6 space-y-2">
          {block.items.map((it) => (
            <li key={it} className="flex items-start gap-3 text-foreground/80">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
              <span className="leading-relaxed">{rich(it)}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} className="mb-6 space-y-2 list-none">
          {block.items.map((it, n) => (
            <li key={it} className="flex items-start gap-3 text-foreground/80">
              <span className="font-display text-gold text-sm mt-0.5 flex-shrink-0">
                {String(n + 1).padStart(2, "0")}
              </span>
              <span className="leading-relaxed">{rich(it)}</span>
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote
          key={i}
          className="my-8 border-l-2 border-gold pl-5 text-lg italic text-foreground/85"
        >
          {block.text}
        </blockquote>
      );
    case "table":
      return (
        <div key={i} className="my-6 overflow-x-auto rounded-xl border border-gold/15">
          <table className="w-full text-[13px] sm:text-sm">
            <thead>
              <tr className="bg-[var(--surface)]">
                {block.head.map((h) => (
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
              {block.rows.map((r, ri) => (
                <tr key={ri} className="border-b border-gold/10 last:border-0">
                  {r.map((cell, ci) => (
                    <td key={ci} className="px-2.5 sm:px-4 py-3 text-foreground/80">
                      {cell.replace(/(\d) (?=\d|₸)/g, "$1\u00a0")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function BlogPostPage({ post }: { post: Post }) {
  const { t, locale } = useLocale();
  const c = post.t[locale] ?? post.t.ru;
  // Взаимная перелинковка: из информационной статьи — на коммерческие страницы заказа
  const orders = (post.orderSlugs ?? [])
    .map((slug) => orderLink(slug, locale))
    .filter((x): x is NonNullable<typeof x> => x !== null);
  // Если коммерческой страницы нет на этом языке — ведём на страницу услуги,
  // чтобы блок заказа был в каждой статье.
  if (orders.length === 0 && post.service) {
    const s = SERVICE_LINKS[post.service];
    orders.push({ to: withLocale(locale, s.to), label: s.label[locale] });
  }

  return (
    <>
      <article className="pt-32 md:pt-40 pb-8 bg-background">
        <div className="max-w-3xl mx-auto px-5 md:px-10">
          <Reveal>
            <Link
              to={withLocale(locale, "/blog")}
              className="inline-block py-2 text-[11px] uppercase tracking-[0.25em] text-gold hover:text-gold-bright transition-colors"
            >
              ← {t.blog.backToBlog}
            </Link>
            <h1 className="mt-5 font-display text-4xl md:text-5xl leading-[1.05]">{c.title}</h1>
            <div className="mt-4 text-[11px] uppercase tracking-[0.2em] text-foreground/50">
              {formatDate(post.date, locale)} · {post.minutes} {t.blog.min}
              {post.updated && post.updated !== post.date && (
                <>
                  {" "}
                  · {t.blog.updated} {formatDate(post.updated, locale)}
                </>
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-8 relative aspect-[16/9] rounded-2xl overflow-hidden border border-gold/20 shadow-luxe">
              <img
                src={post.image}
                width={post.imageWidth}
                height={post.imageHeight}
                alt={photoAltBySrc(post.image, locale) ?? c.title}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </article>

      <section className="pb-12 bg-background">
        <div className="max-w-3xl mx-auto px-5 md:px-10">
          {c.tldr && (
            <div className="mb-10 rounded-2xl border border-gold/25 bg-[var(--surface)]/60 p-5 md:p-6">
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
                {t.blog.tldrTitle}
              </div>
              <p className="text-foreground/85 leading-relaxed">{c.tldr}</p>
            </div>
          )}

          {orders[0] && (
            <Link
              to={orders[0].to}
              className="mb-10 -mt-4 flex items-center justify-between gap-4 rounded-xl border border-gold/40 bg-gold/[0.06] px-5 py-4 hover:border-gold transition-colors"
            >
              <span className="text-sm md:text-[15px] text-foreground/85">
                <span className="text-foreground/60">{TOP_ORDER[locale]}</span>{" "}
                <span className="text-gold">{orders[0].label}</span>
              </span>
              <span aria-hidden className="text-gold text-lg">
                →
              </span>
            </Link>
          )}

          <div className="text-[15px] md:text-base">{c.body.map(renderBlock)}</div>

          {orders.length > 0 && (
            <div className="mt-8 rounded-xl border border-gold/25 bg-[var(--surface)]/60 p-5">
              <p className="text-foreground/85">{ORDER_TITLE[locale]}</p>
              <ul className="mt-2 space-y-1">
                {orders.map((o) => (
                  <li key={o.to}>
                    <Link
                      to={o.to}
                      className="text-gold border-b border-gold/40 hover:border-gold transition-colors"
                    >
                      {o.label} →
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href={wa(c.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-background bg-gradient-to-br from-[var(--gold-bright)] to-[var(--gold)] hover:scale-[1.02] transition-transform"
              >
                {WA_ASK[locale]}
              </a>
            </div>
          )}

          {c.faq && c.faq.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl md:text-3xl mb-6">FAQ</h2>
              <div className="space-y-4">
                {c.faq.map((f) => (
                  <div
                    key={f.q}
                    className="rounded-xl border border-gold/15 bg-[var(--surface)] p-5"
                  >
                    <div className="font-display text-lg">{f.q}</div>
                    <p className="mt-2 text-sm text-foreground/75 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {post.related && post.related.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-2xl md:text-3xl mb-6">{t.blog.relatedTitle}</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {post.related.map((slug) => {
                  const rp = getPost(slug);
                  const rc = rp?.t[locale];
                  if (!rp || !rc) return null;
                  return (
                    <Link
                      key={slug}
                      to={withLocale(locale, `/blog/${slug}`)}
                      className="group flex flex-col overflow-hidden rounded-xl border border-gold/15 bg-[var(--surface)] hover:border-gold/40 transition-colors"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={rp.image}
                          width={rp.imageWidth}
                          height={rp.imageHeight}
                          alt={photoAltBySrc(rp.image, locale) ?? rc.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <div className="font-display text-base leading-tight group-hover:text-gold transition-colors">
                          {rc.title}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
              {post.service && (
                <p className="mt-6 text-sm text-foreground/70">
                  {t.blog.serviceTitle}:{" "}
                  <Link
                    to={withLocale(locale, SERVICE_LINKS[post.service].to)}
                    className="text-gold border-b border-gold/40 hover:border-gold transition-colors"
                  >
                    {SERVICE_LINKS[post.service].label[locale]}
                  </Link>
                </p>
              )}
            </div>
          )}

          <div className="mt-12 rounded-2xl border border-gold/30 bg-[var(--surface)]/60 p-6 md:p-8 text-center">
            <p className="text-foreground/85">{t.blog.cta}</p>
            <a
              href={wa(c.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium text-background bg-gradient-to-br from-[var(--gold-bright)] to-[var(--gold)] shadow-[var(--shadow-gold)] hover:scale-[1.02] transition-transform"
            >
              WhatsApp +7 708 938 08 00
            </a>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

/** Компонент маршрута: статья приходит из loader'а (см. lib/post-route). */
export function PostRouted() {
  const data = useLoaderData({ strict: false }) as PostData;
  return <BlogPostPage post={data.post} />;
}
