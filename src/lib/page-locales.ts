import { LOCALES, type Locale } from "@/i18n/dictionaries";
import { directionLocalesBySlug, LANDING_SLUGS, RU_ONLY_POST_SLUGS } from "@/content/slugs";

/** На каких языках существует страница с данным базовым путём (без /kz, /en). */
export function pageLocales(basePath: string): readonly Locale[] {
  if (basePath === "/directions") return ["ru", "kz", "en"];
  const post = basePath.match(/^\/blog\/([^/]+)$/);
  if (post && RU_ONLY_POST_SLUGS.includes(post[1])) return ["ru"];
  const slug = basePath.replace(/^\//, "");
  const dir = directionLocalesBySlug(slug);
  if (dir) return dir;
  if (LANDING_SLUGS.includes(slug)) return ["ru"];
  return LOCALES;
}
