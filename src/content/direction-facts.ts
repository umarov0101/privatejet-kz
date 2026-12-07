import { DIRECTIONS } from "@/content/directions";
import { getDirectionText } from "@/content/directions-i18n";
import { DAY_TRIP_KM_RATE, fmtKzt, KM_RATE } from "@/content/rate";

/**
 * Расстояние, время и цена направления — из тех же данных, что и страницы
 * направлений. Если поправить километраж в directions.ts, статьи блога
 * обновятся вместе с ним.
 */
export function dirFacts(city: string) {
  const d = DIRECTIONS.find((x) => x.slug === `transfer-astana-${city}`);
  if (!d) throw new Error(`Unknown direction: ${city}`);
  return {
    km: d.km,
    duration: d.duration,
    durationKz: getDirectionText(d, "kz").duration,
    durationEn: d.duration
      .replace("около ", "about ")
      .replace(/часов|часа/, "hours")
      .replace(",", "."),
    oneWay: fmtKzt(d.km * KM_RATE),
    roundTrip: fmtKzt(d.km * 2 * KM_RATE),
    dayTripKm: fmtKzt(d.km * 2 * DAY_TRIP_KM_RATE),
  };
}
