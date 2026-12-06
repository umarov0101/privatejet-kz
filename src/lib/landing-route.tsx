import { LandingPage } from "@/pages/LandingPage";
import { seoStandalone, SITE_URL } from "@/lib/site";
import { getLanding } from "@/content/landings";
import { PHOTOS } from "@/content/images";
import { faqPageLd, landingBreadcrumbLd, landingServiceLd } from "@/lib/schema";

/** Опции маршрута для RU-посадочной услуги: meta, canonical, Service + FAQPage + Breadcrumb. */
export function landingRoute(slug: string) {
  const page = getLanding(slug);
  if (!page) throw new Error(`Unknown landing: ${slug}`);
  return {
    head: () => ({
      ...seoStandalone({
        title: page.title,
        description: page.description,
        path: `/${page.slug}`,
        ogImage: `${SITE_URL}${PHOTOS[page.photo].src}`,
      }),
      scripts: [
        { type: "application/ld+json", children: landingServiceLd(page) },
        { type: "application/ld+json", children: faqPageLd(page.faq) },
        { type: "application/ld+json", children: landingBreadcrumbLd(page) },
      ],
    }),
    component: () => <LandingPage page={page} />,
  };
}
