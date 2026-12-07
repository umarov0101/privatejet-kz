import { lazyRouteComponent, notFound } from "@tanstack/react-router";
import type { Locale } from "@/i18n/dictionaries";
import type { PostData } from "@/lib/route-data";

/** Опции маршрута статьи блога; текст статьи грузится только на её странице. */
export function postRoute(locale: Locale) {
  return {
    loader: async ({ params }: { params: { slug: string } }): Promise<PostData> => {
      const data = (await import("@/lib/route-data")).postData(params.slug, locale);
      if (!data) throw notFound();
      return data;
    },
    head: ({ loaderData }: { loaderData?: PostData }) => loaderData?.head ?? {},
    component: lazyRouteComponent(() => import("@/pages/BlogPostPage"), "PostRouted"),
  };
}
