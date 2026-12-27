import { createFileRoute } from "@tanstack/react-router";
import { FleetPage } from "@/pages/FleetPage";
import { fleetData } from "@/lib/route-data";
import { seo } from "@/lib/site";
import { fleetProductLd, breadcrumbLd } from "@/lib/schema";

export const Route = createFileRoute("/fleet")({
  head: () => {
    const base = seo({
      title: "Автопарк в Астане: Staria, Mercedes, Land Cruiser с водителем",
      description:
        "Автопарк Private Jet KZ в Астане: минивэны Hyundai Staria LUXE и Mercedes V-Class, VIP-седаны Maybach и S-Class, внедорожники, микроавтобус Sprinter и автобусы до 50 мест. С водителем.",
      ogTitle: "Автопарк Private Jet KZ — авто с водителем в Астане",
      ogDescription:
        "Hyundai Staria LUXE, Mercedes V-Class, Maybach, S-Class, Land Cruiser 300, Tahoe, Sprinter и автобусы — с водителем в Астане.",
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
  loader: () => fleetData("ru"),
  component: FleetPage,
});
