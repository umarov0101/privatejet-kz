import { SITE_URL } from "./site";
import { withLocale } from "../i18n/path";
import { LOCALES, type Locale } from "../i18n/dictionaries";
import { allPosts, postLocales } from "./blog";
import { allDirections } from "../content/directions";
import { directionLocales } from "../content/directions-i18n";
import { allLandings } from "../content/landings";
import { LASTMOD } from "../content/lastmod.generated";

// hreflang-коды (казахский = kk)
const HREFLANG: Record<Locale, string> = { ru: "ru", kz: "kk", en: "en" };

// Дата фактического изменения страницы — из git (scripts/lastmod.mjs → lastmod.generated.ts).
// Константы ниже — запасной вариант для страниц, которых ещё нет в файле.
const lm = (path: string, fallback: string): string => LASTMOD[path] ?? fallback;

// Дата последнего обновления статических страниц (запасная).
const SITE_UPDATED = "2026-06-16";
// Дата обновления посадочных направлений и коммерческих страниц.
const LANDINGS_UPDATED = "2026-12-07";

type PageDef = {
  path: string; // базовый путь без языкового префикса
  changefreq: string;
  /** Приоритет для основной (ru) версии; для kz/en вычитается 0.1. */
  priority: number;
  lastmod: string;
};

const STATIC_PAGES: PageDef[] = [
  { path: "/", changefreq: "weekly", priority: 1.0, lastmod: SITE_UPDATED },
  { path: "/airport", changefreq: "monthly", priority: 0.9, lastmod: LANDINGS_UPDATED },
  { path: "/services", changefreq: "monthly", priority: 0.9, lastmod: SITE_UPDATED },
  { path: "/fleet", changefreq: "monthly", priority: 0.8, lastmod: SITE_UPDATED },
  { path: "/blog", changefreq: "weekly", priority: 0.7, lastmod: SITE_UPDATED },
  { path: "/contact", changefreq: "yearly", priority: 0.7, lastmod: SITE_UPDATED },
];

function altLinks(basePath: string, locales: readonly Locale[] = LOCALES): string {
  const alts = locales.map(
    (l) =>
      `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE_URL}${withLocale(l, basePath)}"/>`,
  );
  alts.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${withLocale("ru", basePath)}"/>`,
  );
  return alts.join("\n");
}

function urlEntry(
  basePath: string,
  locale: Locale,
  lastmod: string,
  changefreq: string,
  priority: number,
  locales: readonly Locale[] = LOCALES,
): string {
  const loc = `${SITE_URL}${withLocale(locale, basePath)}`;
  const prio = (locale === "ru" ? priority : Math.max(0.1, priority - 0.1)).toFixed(1);
  return [
    "  <url>",
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${prio}</priority>`,
    altLinks(basePath, locales),
    "  </url>",
  ].join("\n");
}

// RU-only страница без hreflang-альтернатив (посадочные направлений).
function urlSimple(path: string, lastmod: string, changefreq: string, priority: string): string {
  return [
    "  <url>",
    `    <loc>${SITE_URL}${path}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}

export function buildSitemap(): string {
  const entries: string[] = [];

  for (const page of STATIC_PAGES) {
    for (const locale of LOCALES) {
      entries.push(
        urlEntry(page.path, locale, lm(page.path, page.lastmod), page.changefreq, page.priority),
      );
    }
  }

  for (const post of allPosts()) {
    const lastmod = lm(`/blog/${post.slug}`, post.updated ?? post.date);
    const locales = postLocales(post);
    for (const locale of locales) {
      entries.push(urlEntry(`/blog/${post.slug}`, locale, lastmod, "monthly", 0.6, locales));
    }
  }

  // Хаб направлений: ru + kz
  const hubLocales: Locale[] = ["ru", "kz", "en"];
  for (const locale of hubLocales) {
    entries.push(
      urlEntry(
        "/directions",
        locale,
        lm("/directions", LANDINGS_UPDATED),
        "weekly",
        0.8,
        hubLocales,
      ),
    );
  }

  // Межгородские посадочные: ru + kz + en, с hreflang-альтернативами
  for (const d of allDirections()) {
    const locales = directionLocales(d);
    for (const locale of locales) {
      entries.push(
        urlEntry(`/${d.slug}`, locale, lm(`/${d.slug}`, LANDINGS_UPDATED), "monthly", 0.8, locales),
      );
    }
  }

  // Коммерческие посадочные услуг (RU, без локалей)
  for (const l of allLandings()) {
    entries.push(urlSimple(`/${l.slug}`, lm(`/${l.slug}`, LANDINGS_UPDATED), "monthly", "0.9"));
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
}
