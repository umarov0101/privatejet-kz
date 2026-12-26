import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/HomePage";
import { seo } from "@/lib/site";
import { withHeroPreload } from "@/lib/hero-preload";

export const Route = createFileRoute("/")({
  head: () =>
    withHeroPreload(
      seo({
        title: "VIP-трансфер в Астане на Hyundai Staria | Private Jet KZ",
        description:
          "VIP-трансфер в Астане на минивэне Hyundai Staria LUXE с водителем: аэропорт NQZ от 25 000 ₸, встреча делегаций, аренда по часам, межгород. 24/7.",
        ogTitle: "Private Jet KZ — Аренда трансфера в Астане",
        ogDescription:
          "VIP-трансфер на Hyundai Staria LUXE в Астане. Аэропорт, делегации, почасовая аренда. Подача вовремя. Казахстан.",
        path: "/",
        locale: "ru",
      }),
    ),
  component: HomePage,
});
