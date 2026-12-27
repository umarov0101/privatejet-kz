import { createFileRoute } from "@tanstack/react-router";
import { FleetPage } from "@/pages/FleetPage";
import { fleetData } from "@/lib/route-data";
import { seo } from "@/lib/site";
import { fleetProductLd, breadcrumbLd } from "@/lib/schema";

export const Route = createFileRoute("/kz/fleet")({
  head: () => {
    const base = seo({
      title: "Астанадағы автопарк: Staria, Mercedes, Land Cruiser жүргізушімен",
      description:
        "Private Jet KZ автопаркі: Hyundai Staria LUXE және Mercedes V-Class минивэндері, Maybach және S-Class седандары, жол талғамайтын көліктер, Sprinter және 50 орынға дейінгі автобустар.",
      path: "/fleet",
      locale: "kz",
    });
    return {
      ...base,
      scripts: [
        { type: "application/ld+json", children: fleetProductLd("kz") },
        { type: "application/ld+json", children: breadcrumbLd("kz", "fleet") },
      ],
    };
  },
  loader: () => fleetData("kz"),
  component: FleetPage,
});
