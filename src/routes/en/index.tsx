import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/HomePage";
import { seo } from "@/lib/site";
import { withHeroPreload } from "@/lib/hero-preload";

export const Route = createFileRoute("/en/")({
  head: () =>
    withHeroPreload(
      seo({
        title: "Astana Airport Transfer & VIP Chauffeur — Private Jet KZ",
        description:
          "VIP transfer and chauffeur service in Astana: NQZ airport meet-and-greet from 25,000 ₸, delegations, hourly hire and intercity trips. 24/7, book on WhatsApp.",
        ogTitle: "Astana Airport Transfer & VIP Chauffeur Service — Private Jet KZ",
        path: "/",
        locale: "en",
      }),
    ),
  component: HomePage,
});
