import { LOCALES, type Locale } from "@/i18n/dictionaries";
import { getDirection } from "@/content/directions";
import { directionLocales } from "@/content/directions-i18n";
import { getLanding } from "@/content/landings";

/** На каких языках существует страница с данным базовым путём (без /kz, /en). */
export function pageLocales(basePath: string): readonly Locale[] {
  if (basePath === "/directions") return ["ru", "kz"];
  const slug = basePath.replace(/^\//, "");
  const dir = getDirection(slug);
  if (dir) return directionLocales(dir);
  if (getLanding(slug)) return ["ru"];
  return LOCALES;
}
