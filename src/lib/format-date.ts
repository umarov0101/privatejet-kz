/**
 * Дата статьи без Intl: ICU в Cloudflare Workers и в браузере даёт разный
 * текст для kk-KZ, из-за чего на казахских страницах ломалась гидратация.
 */
const MONTHS: Record<string, string[]> = {
  ru: [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ],
  kz: [
    "қаңтар",
    "ақпан",
    "наурыз",
    "сәуір",
    "мамыр",
    "маусым",
    "шілде",
    "тамыз",
    "қыркүйек",
    "қазан",
    "қараша",
    "желтоқсан",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

export function formatPostDate(iso: string, locale: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = (MONTHS[locale] ?? MONTHS.ru)[m - 1];
  if (locale === "en") return `${month} ${d}, ${y}`;
  if (locale === "kz") return `${y} жылғы ${d} ${month}`;
  return `${d} ${month} ${y} г.`;
}
