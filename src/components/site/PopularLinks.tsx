import { Link } from "@tanstack/react-router";
import { useLocale } from "@/i18n/context";
import { DIRECTION_LINKS, LINKS_TITLE, SERVICE_LINKS } from "@/content/nav-links";

/** Блок внутренних ссылок на главной: услуги и направления на языке страницы. */
export function PopularLinks() {
  const { locale } = useLocale();
  const groups = [
    { title: LINKS_TITLE[locale].services, links: SERVICE_LINKS[locale] },
    { title: LINKS_TITLE[locale].directions, links: DIRECTION_LINKS[locale] },
  ];
  return (
    <section className="py-16 md:py-20 bg-background border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid md:grid-cols-2 gap-10">
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="font-display text-3xl md:text-4xl mb-6">{g.title}</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {g.links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="block rounded-xl border border-gold/15 bg-[var(--surface)] px-4 py-3 text-sm text-foreground/85 hover:border-gold/40 hover:text-gold transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
