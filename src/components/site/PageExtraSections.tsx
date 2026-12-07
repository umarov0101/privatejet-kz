import { Link } from "@tanstack/react-router";
import type { PageExtra } from "@/content/page-extra";

/** Текстовые разделы, FAQ и ссылки внизу служебных страниц (автопарк, контакты). */
export function PageExtraSections({ data }: { data: PageExtra }) {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-3xl mx-auto px-5 md:px-10 text-[15px] md:text-base">
        {data.sections.map((s) => (
          <div key={s.h2}>
            <h2 className="font-display text-2xl md:text-3xl mt-10 first:mt-0 mb-4 leading-tight">
              {s.h2}
            </h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="text-foreground/80 leading-relaxed mb-4">
                {p}
              </p>
            ))}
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

        <h2 className="font-display text-2xl md:text-3xl mt-12 mb-6">{data.faqTitle}</h2>
        <div className="space-y-4">
          {data.faq.map((f) => (
            <div key={f.q} className="rounded-xl border border-gold/15 bg-[var(--surface)] p-5">
              <h3 className="font-display text-lg">{f.q}</h3>
              <p className="mt-2 text-sm text-foreground/75 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2 className="font-display text-2xl md:text-3xl mt-12 mb-5">{data.linksTitle}</h2>
        <div className="flex flex-wrap gap-2">
          {data.links.map((l) => (
            <Link
              key={l.to}
              to={l.to as string}
              className="px-4 py-2 rounded-full border border-gold/25 text-sm text-foreground/80 hover:text-gold hover:border-gold/60 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
