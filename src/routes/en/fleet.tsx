import { createFileRoute } from "@tanstack/react-router";
import { FleetPage } from "@/pages/FleetPage";
import { fleetData } from "@/lib/route-data";
import { seo } from "@/lib/site";
import { fleetServiceLd, breadcrumbLd } from "@/lib/schema";

export const Route = createFileRoute("/en/fleet")({
  head: () => {
    const base = seo({
      title: "Chauffeur Fleet in Astana: Staria, Mercedes, Land Cruiser",
      description:
        "Private Jet KZ fleet in Astana: Hyundai Staria LUXE and Mercedes V-Class minivans, Maybach and S-Class sedans, SUVs, a Sprinter minibus and coaches for up to 50 passengers — all with a driver.",
      path: "/fleet",
      locale: "en",
    });
    return {
      ...base,
      scripts: [
        { type: "application/ld+json", children: fleetServiceLd("en") },
        { type: "application/ld+json", children: breadcrumbLd("en", "fleet") },
      ],
    };
  },
  loader: () => fleetData("en"),
  component: FleetPage,
});
