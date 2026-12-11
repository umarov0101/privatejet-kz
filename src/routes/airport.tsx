import { createFileRoute } from "@tanstack/react-router";
import { AirportPage } from "@/pages/AirportPage";
import { seo } from "@/lib/site";
import { airportServiceLd, breadcrumbLd } from "@/lib/schema";

export const Route = createFileRoute("/airport")({
  head: () => {
    const base = seo({
      title: "Трансфер из аэропорта Астаны NQZ от 25 000 ₸ | Private Jet KZ",
      description:
        "Трансфер из аэропорта Астаны (NQZ) в центр — от 25 000 ₸. Встреча с табличкой, помощь с багажом, ожидание до 60 минут бесплатно. Staria LUXE, 24/7.",
      ogTitle: "Трансфер из аэропорта NQZ Астана — Private Jet KZ",
      ogDescription:
        "Встреча с именной табличкой, отслеживание рейса, Hyundai Staria LUXE. От 25 000 ₸. Работаем 24/7.",
      path: "/airport",
      locale: "ru",
    });
    return {
      ...base,
      scripts: [
        { type: "application/ld+json", children: airportServiceLd("ru") },
        { type: "application/ld+json", children: breadcrumbLd("ru", "airport") },
      ],
    };
  },
  component: AirportPage,
});
