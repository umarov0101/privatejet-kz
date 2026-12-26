import heroImg from "@/assets/hero-staria-astana.webp";
import hero768 from "@/assets/hero-staria-astana-768.webp";
import hero1152 from "@/assets/hero-staria-astana-1152.webp";

/** Предзагрузка фото первого экрана — только на главных, где оно и показывается. */
export const HERO_PRELOAD = {
  rel: "preload",
  as: "image",
  href: hero768,
  imagesrcset: `${hero768} 768w, ${hero1152} 1152w, ${heroImg} 1536w`,
  imagesizes: "100vw",
  type: "image/webp",
};

export function withHeroPreload<T extends { links?: unknown[] }>(head: T): T {
  return { ...head, links: [...(head.links ?? []), HERO_PRELOAD] };
}
