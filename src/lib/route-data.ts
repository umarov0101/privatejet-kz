/**
 * Данные и meta-теги страниц с большим текстом (направления, посадочные услуг,
 * статьи блога). Модуль подключается только динамически из loader'ов, поэтому
 * тексты не попадают в общий скрипт и грузятся лишь при открытии своей страницы.
 */
import type { Locale } from "@/i18n/dictionaries";
import { seo, seoStandalone, SITE_URL } from "@/lib/site";
import { getDirection, type Direction, type DirectionText } from "@/content/directions";
import { directionLocales, getDirectionText } from "@/content/directions-i18n";
import { getLanding, type Landing } from "@/content/landings";
import { getPost, postLocales, type Post } from "@/lib/blog";
import { PHOTOS } from "@/content/images";
import {
  blogPostBreadcrumbLd,
  blogPostingLd,
  directionBreadcrumbLd,
  directionServiceLd,
  faqPageLd,
  landingBreadcrumbLd,
  landingServiceLd,
} from "@/lib/schema";

type LdScript = { type: string; children: string };
type MetaTag = { title?: string; name?: string; property?: string; content?: string };
export type RouteHead = {
  meta: MetaTag[];
  links: { rel: string; href: string; hrefLang?: string; hreflang?: string }[];
  scripts: LdScript[];
};

const ld = (children: string): LdScript => ({ type: "application/ld+json", children });

export type DirectionData = { head: RouteHead; dir: Direction; tx: DirectionText; locale: Locale };

export function directionData(slug: string, locale: Locale): DirectionData {
  const dir = getDirection(slug);
  if (!dir) throw new Error(`Unknown direction: ${slug}`);
  const tx = getDirectionText(dir, locale);
  const head: RouteHead = {
    ...seo({
      title: tx.title,
      description: tx.description,
      path: `/${dir.slug}`,
      locale,
      locales: directionLocales(dir),
      ogImage: `${SITE_URL}${PHOTOS[dir.photo].src}`,
    }),
    scripts: [
      ld(directionServiceLd(dir, tx, locale)),
      ld(faqPageLd(tx.faq)),
      ld(directionBreadcrumbLd(dir, tx, locale)),
    ],
  };
  return { head, dir, tx, locale };
}

export type PostLink = { slug: string; title: string };
export type LandingData = { head: RouteHead; page: Landing; posts: PostLink[] };

function postLinks(slugs: readonly string[], locale: Locale): PostLink[] {
  return slugs.flatMap((s) => {
    const c = getPost(s)?.t[locale];
    return c ? [{ slug: s, title: c.title }] : [];
  });
}

/** Статьи об автопарке для страницы /fleet на всех языках. */
export const FLEET_POSTS = [
  "arenda-avto-s-voditelem-astana-ceny",
  "kak-vybrat-mashinu-po-chislu-passazhirov",
  "skolko-stoit-arenda-maybach-astana",
  "mercedes-222-ili-223-s-voditelem",
  "toyota-camry-s-voditelem-astana",
  "lexus-lx-600-s-voditelem-astana",
  "land-cruiser-300-ili-200-borovoe",
  "tahoe-i-palisade-s-voditelem",
  "arenda-mercedes-v-class-astana",
  "arenda-minivena-astana-ceny",
  "arenda-sprintera-8-14-20-mest",
  "arenda-avtobusa-astana-ceny",
] as const;

export type FleetData = { posts: PostLink[] };
export function fleetData(locale: Locale): FleetData {
  return { posts: postLinks(FLEET_POSTS, locale) };
}

export function landingData(slug: string): LandingData {
  const page = getLanding(slug);
  if (!page) throw new Error(`Unknown landing: ${slug}`);
  const head: RouteHead = {
    ...seoStandalone({
      title: page.title,
      description: page.description,
      path: `/${page.slug}`,
      ogImage: `${SITE_URL}${PHOTOS[page.photo].src}`,
    }),
    scripts: [ld(landingServiceLd(page)), ld(faqPageLd(page.faq)), ld(landingBreadcrumbLd(page))],
  };
  return { head, page, posts: postLinks(page.posts ?? [], "ru") };
}

export type PostData = { head: RouteHead; post: Post };

export function postData(slug: string, locale: Locale): PostData | null {
  const post = getPost(slug);
  if (!post) return null;
  const c = post.t[locale];
  if (!c) return null;
  const scripts = [
    ld(blogPostingLd(locale, post)),
    ld(blogPostBreadcrumbLd(locale, post.slug, c.title)),
  ];
  if (c.faq && c.faq.length > 0) scripts.push(ld(faqPageLd(c.faq)));
  const head: RouteHead = {
    ...seo({
      title: c.title,
      description: c.description,
      ogImage: `${SITE_URL}${post.image}`,
      ogType: "article",
      path: `/blog/${post.slug}`,
      locale,
      locales: postLocales(post),
    }),
    scripts,
  };
  return { head, post };
}
