#!/usr/bin/env node
/**
 * Даты lastmod для sitemap из истории git — по фактическому изменению контента
 * каждой страницы, а не по дате сборки.
 *
 *   npm run lastmod      — пересчитать и записать src/content/lastmod.generated.ts
 *
 * Запускать локально перед коммитом/деплоем (в полной копии репозитория).
 * В Cloudflare Workers Builds репозиторий может быть клонирован не целиком,
 * поэтому сборка использует уже закоммиченный файл и git не вызывает.
 *
 * Как считается дата страницы — самый поздний коммит среди её источников:
 *  - статья блога: её файл src/content/blog/<файл>.ts;
 *  - направление /transfer-astana-*: его блок в directions.ts (git blame),
 *    шаблон DirectionPage.tsx, тексты KZ/EN directions-i18n.ts, файлы маршрута;
 *  - посадочная услуги: её блок в landings.ts (git blame), LandingPage.tsx, маршрут;
 *  - остальные страницы: их компоненты, маршруты и словарь.
 * Даты — по времени Астаны (UTC+5).
 */
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";

const OUT = "src/content/lastmod.generated.ts";

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

if (git(["rev-parse", "--is-shallow-repository"]) === "true") {
  console.error(
    "Репозиторий клонирован не целиком (shallow) — даты были бы неверны. Выполните git fetch --unshallow.",
  );
  process.exit(1);
}

/** Unix-время последнего коммита, затронувшего файлы (только существующие). */
function lastCommit(files) {
  const ex = files.filter((f) => existsSync(f));
  if (!ex.length) return 0;
  const out = git(["log", "-1", "--format=%ct", "--", ...ex]);
  return out ? Number(out) : 0;
}

/** Unix-время самой поздней правки строк [from, to] файла (git blame). */
function blameMax(file, from, to) {
  const out = git(["blame", "--line-porcelain", "-L", `${from},${to}`, "--", file]);
  let max = 0;
  for (const m of out.matchAll(/^committer-time (\d+)$/gm)) max = Math.max(max, Number(m[1]));
  return max;
}

/** Диапазоны строк блоков массива по строкам `slug: "..."`. */
function blocks(file, slugRe) {
  const lines = readFileSync(file, "utf8").split("\n");
  const starts = [];
  lines.forEach((l, i) => {
    const m = slugRe.exec(l);
    if (m) starts.push({ slug: m[1], line: i + 1 });
  });
  return starts.map((s, i) => ({
    slug: s.slug,
    from: Math.max(1, s.line - 1),
    to: i + 1 < starts.length ? starts[i + 1].line - 2 : lines.length,
  }));
}

function day(ts) {
  // Астана, UTC+5
  return new Date((ts + 5 * 3600) * 1000).toISOString().slice(0, 10);
}

const routeFiles = (p) => [`src/routes${p}.tsx`, `src/routes/kz${p}.tsx`, `src/routes/en${p}.tsx`];
const DICT = "src/i18n/dictionaries.ts";
const result = {};

// Статичные страницы
const STATIC = {
  "/": [
    ...routeFiles("/index"),
    "src/pages/HomePage.tsx",
    ...[
      "Hero",
      "FAQ",
      "AirportSection",
      "Tariffs",
      "Perks",
      "WhoWeAre",
      "PopularLinks",
      "Reviews",
      "Booking",
    ].map((c) => `src/components/site/${c}.tsx`),
    DICT,
  ],
  "/airport": [
    ...routeFiles("/airport"),
    "src/pages/AirportPage.tsx",
    "src/content/airport-extra.ts",
    DICT,
  ],
  "/services": [...routeFiles("/services"), "src/pages/ServicesPage.tsx", DICT],
  "/fleet": [...routeFiles("/fleet"), "src/pages/FleetPage.tsx", "src/components/site/FleetCatalog.tsx", "src/content/fleet-catalog.ts", DICT],
  "/contact": [...routeFiles("/contact"), "src/pages/ContactPage.tsx", DICT],
  "/blog": [...routeFiles("/blog/index"), "src/pages/BlogIndexPage.tsx", "src/lib/blog.ts"],
  "/directions": [
    ...routeFiles("/directions"),
    "src/pages/DirectionsHubPage.tsx",
    "src/lib/direction-route.tsx",
    "src/content/directions.ts",
  ],
};
for (const [p, files] of Object.entries(STATIC)) result[p] = day(lastCommit(files));

// Статьи блога
const BLOG = "src/content/blog";
for (const f of readdirSync(BLOG).filter((x) => x.endsWith(".ts"))) {
  const src = readFileSync(`${BLOG}/${f}`, "utf8");
  const slug = /slug: "([^"]+)"/.exec(src)?.[1];
  if (slug) result[`/blog/${slug}`] = day(lastCommit([`${BLOG}/${f}`]));
}

// Направления
const dirShared = lastCommit(["src/pages/DirectionPage.tsx", "src/content/directions-i18n.ts"]);
for (const b of blocks("src/content/directions.ts", /^\s{4}slug: "(transfer-astana-[^"]+)"/)) {
  const ts = Math.max(
    blameMax("src/content/directions.ts", b.from, b.to),
    dirShared,
    lastCommit(routeFiles(`/${b.slug}`)),
  );
  result[`/${b.slug}`] = day(ts);
}

// Посадочные услуг
const landShared = lastCommit(["src/pages/LandingPage.tsx"]);
for (const b of blocks("src/content/landings.ts", /^\s{4}slug: "([^"]+)"/)) {
  const ts = Math.max(
    blameMax("src/content/landings.ts", b.from, b.to),
    landShared,
    lastCommit(routeFiles(`/${b.slug}`)),
  );
  result[`/${b.slug}`] = day(ts);
}

const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
const body = `// Сгенерировано scripts/lastmod.mjs из истории git — не редактировать вручную.
// Ключ — путь страницы без языкового префикса; дата одна для RU/KZ/EN.
export const LASTMOD: Record<string, string> = ${JSON.stringify(sorted, null, 2).replace(/\n}$/, ",\n}")};
`;
writeFileSync(OUT, body);
console.log(`lastmod: ${Object.keys(sorted).length} страниц → ${OUT}`);
