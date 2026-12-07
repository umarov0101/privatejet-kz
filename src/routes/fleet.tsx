import { createFileRoute } from "@tanstack/react-router";
import { FleetPage } from "@/pages/FleetPage";
import { seo } from "@/lib/site";
import { fleetProductLd, breadcrumbLd } from "@/lib/schema";

export const Route = createFileRoute("/fleet")({
  head: () => {
    const base = seo({
      title: "Автопарк Hyundai Staria LUXE в Астане | Private Jet KZ",
      description:
        "Единый автопарк идентичных Hyundai Staria LUXE в топовой комплектации для аренды в Астане — от одной машины до кортежа. Капитанские кресла, климат-контроль, тонировка. Фото и характеристики автомобиля.",
      ogTitle: "Автопарк Hyundai Staria LUXE — Аренда с водителем в Астане | Private Jet KZ",
      ogDescription:
        "Идентичные Hyundai Staria LUXE для аренды с водителем в Астане. Капитанские кресла, тонировка, климат-контроль.",
      path: "/fleet",
      locale: "ru",
    });
    return {
      ...base,
      scripts: [
        { type: "application/ld+json", children: fleetProductLd("ru") },
        { type: "application/ld+json", children: breadcrumbLd("ru", "fleet") },
      ],
    };
  },
  component: FleetPage,
});
