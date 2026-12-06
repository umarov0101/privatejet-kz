import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/HomePage";
import { seo } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "VIP-трансфер в Астане на Hyundai Staria | Private Jet KZ",
      description:
        "VIP-трансфер на Hyundai Staria LUXE в Астане: аэропорт NQZ от 25 000 ₸, встреча делегаций, аренда по часам и поездки по Казахстану. 24/7.",
      keywords:
        "VIP трансфер Астана, аренда минивэна Астана, Hyundai Staria LUXE аренда, трансфер аэропорт NQZ Астана, встреча делегаций Астана, почасовая аренда авто Астана, аренда автомобиля с водителем Астана, бизнес трансфер Астана, междугородние поездки Казахстан, трансфер Боровое из Астаны",
      ogTitle: "Private Jet KZ — Аренда трансфера в Астане",
      ogDescription:
        "VIP-трансфер на Hyundai Staria LUXE в Астане. Аэропорт, делегации, почасовая аренда. Подача вовремя. Казахстан.",
      path: "/",
      locale: "ru",
    }),
  component: HomePage,
});
