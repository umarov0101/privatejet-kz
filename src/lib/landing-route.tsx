import { lazyRouteComponent } from "@tanstack/react-router";
import type { LandingData } from "@/lib/route-data";

/** Опции маршрута для RU-посадочной услуги; текст и meta — из ленивого loader'а. */
export function landingRoute(slug: string) {
  return {
    loader: async (): Promise<LandingData> => (await import("@/lib/route-data")).landingData(slug),
    head: ({ loaderData }: { loaderData?: LandingData }) => loaderData?.head ?? {},
    component: lazyRouteComponent(() => import("@/pages/LandingPage"), "LandingRouted"),
  };
}
