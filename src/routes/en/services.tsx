import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/pages/ServicesPage";
import { seo } from "@/lib/site";
import { servicesLd, breadcrumbLd } from "@/lib/schema";

export const Route = createFileRoute("/en/services")({
  head: () => {
    const base = seo({
      title: "VIP Transfer & Chauffeur Service Astana — Private Jet KZ",
      description:
        "Chauffeur services in Astana and prices: NQZ airport transfer, hourly and full-day hire, delegations, group and intercity transfers. Book on WhatsApp.",
      path: "/services",
      locale: "en",
    });
    return {
      ...base,
      scripts: [
        { type: "application/ld+json", children: servicesLd("en") },
        { type: "application/ld+json", children: breadcrumbLd("en", "services") },
      ],
    };
  },
  component: ServicesPage,
});
