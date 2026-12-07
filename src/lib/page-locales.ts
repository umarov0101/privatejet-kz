import { LOCALES, type Locale } from "@/i18n/dictionaries";
import { directionLocalesBySlug, LANDING_SLUGS } from "@/content/slugs";

/** На каких языках существует страница с данным базовым путём (без /kz, /en). */
export function pageLocales(basePath: string): readonly Locale[] {
  if (basePath === "/directions") return ["ru", "kz", "en"];
  const slug = basePath.replace(/^\//, "");
  const dir = directionLocalesBySlug(slug);
  if (dir) return dir;
  if (LANDING_SLUGS.includes(slug)) return ["ru"];
  return LOCALES;
}
