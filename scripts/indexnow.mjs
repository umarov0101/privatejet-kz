#!/usr/bin/env node
/**
 * IndexNow: сообщить Яндексу (и через протокол IndexNow — Bing и др.) об URL,
 * изменённых с прошлой отправки. Не весь сайт — только изменившиеся страницы.
 *
 *   npm run indexnow                  — отправить изменения с прошлой отправки
 *   npm run indexnow -- --dry-run     — только показать список, ничего не отправлять
 *   npm run indexnow -- --since <ref> — считать изменения от коммита/ветки <ref>
 *
 * Запускать после того, как деплой main в Cloudflare завершился (Workers Builds
 * не умеет выполнять шаг после деплоя), из актуальной ветки main.
 *
 * Как выбираются URL:
 *  1. Сравниваются даты src/content/lastmod.generated.ts в HEAD и в базовом коммите
 *     (база: --since, иначе коммит прошлой отправки из .indexnow-last, иначе HEAD~1).
 *     Страница попала в список, если её дата изменилась или она новая.
 *  2. Берётся живой sitemap.xml, и из него — все языковые версии (RU/KZ/EN) этих страниц.
 *     Так отправляются только реально опубликованные адреса.
 * Перед отправкой проверяется, что ключ-файл доступен на сайте. Ключ в лог не выводится.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";

const SITE = "https://privatejet.kz";
const HOST = "privatejet.kz";
const ENDPOINT = "https://yandex.com/indexnow";
const LASTMOD_FILE = "src/content/lastmod.generated.ts";
const STATE = ".indexnow-last";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const sitemapUrl = opt("--sitemap") ?? `${SITE}/sitemap.xml`;

const git = (a) =>
  execFileSync("git", a, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
const fail = (msg) => {
  console.error(`indexnow: ${msg}`);
  process.exit(1);
};

// Ключ — из имени файла public/<ключ>.txt
const keyFiles = readdirSync("public").filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (keyFiles.length !== 1) fail("в public/ должен быть ровно один ключ-файл <ключ>.txt");
const key = keyFiles[0].slice(0, -4);
const keyLocation = `${SITE}/${keyFiles[0]}`;

// База для сравнения
let base = opt("--since");
if (!base && existsSync(STATE)) base = readFileSync(STATE, "utf8").trim();
if (!base) base = "HEAD~1";
const baseSha = git(["rev-parse", "--verify", `${base}^{commit}`]);
const headSha = git(["rev-parse", "HEAD"]);

const parse = (src) => {
  const m = /=\s*(\{[\s\S]*\});/.exec(src);
  return m ? JSON.parse(m[1].replace(/,(\s*\})/, "$1")) : null;
};
const now = parse(readFileSync(LASTMOD_FILE, "utf8"));
if (!now) fail(`не удалось прочитать ${LASTMOD_FILE}`);
let before = null;
try {
  before = parse(git(["show", `${baseSha}:${LASTMOD_FILE}`]));
} catch {
  // в базовом коммите файла ещё нет
}

let changed;
if (before) {
  changed = Object.keys(now).filter((p) => now[p] !== before[p]);
} else {
  // Нет файла в базе — всё, что изменено в день базового коммита или позже (время Астаны).
  const ts = Number(git(["log", "-1", "--format=%ct", baseSha]));
  const baseDay = new Date((ts + 5 * 3600) * 1000).toISOString().slice(0, 10);
  changed = Object.keys(now).filter((p) => now[p] >= baseDay);
}

console.log(
  `База: ${baseSha.slice(0, 7)} → HEAD ${headSha.slice(0, 7)}; изменённых страниц: ${changed.length}`,
);
if (!changed.length) {
  console.log("Отправлять нечего.");
  process.exit(0);
}

// Все языковые версии изменённых страниц — из живого sitemap
const res = await fetch(sitemapUrl);
if (!res.ok) fail(`sitemap ${sitemapUrl} ответил ${res.status}`);
const locs = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const basePath = (loc) => {
  const p = new URL(loc).pathname.replace(/^\/(kz|en)(?=\/|$)/, "");
  return p === "" ? "/" : p;
};
const set = new Set(changed);
const urlList = locs
  .filter((loc) => set.has(basePath(loc)))
  .map((loc) => SITE + new URL(loc).pathname); // всегда боевой домен
const missing = changed.filter((p) => !locs.some((l) => basePath(l) === p));
if (missing.length) console.log(`Нет в sitemap (пропущены): ${missing.join(", ")}`);

console.log(`URL к отправке: ${urlList.length}`);
for (const u of urlList) console.log(`  ${u}`);
if (dryRun) {
  console.log("--dry-run: ничего не отправлено.");
  process.exit(0);
}
if (!urlList.length) process.exit(0);

// Ключ-файл должен открываться на сайте
const k = await fetch(keyLocation);
if (!k.ok || (await k.text()).trim() !== key)
  fail(`ключ-файл не доступен на сайте (${k.status}). Деплой завершён?`);

const r = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
});
const text = (await r.text()).replaceAll(key, "***");
console.log(`IndexNow ответ: ${r.status} ${text.slice(0, 300)}`);
if (r.status !== 200 && r.status !== 202) fail("отправка не принята");

writeFileSync(STATE, headSha + "\n");
console.log(`Готово. Следующая отправка начнёт с ${headSha.slice(0, 7)} (${STATE}).`);
