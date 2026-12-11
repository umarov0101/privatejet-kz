import type { Locale } from "@/i18n/dictionaries";
import { transferAstanaBorovoe } from "@/content/blog/transfer-astana-borovoe";
import { vstrechaAeroportNqz } from "@/content/blog/vstrecha-v-aeroportu-nqz";
import { arendaStariaBezVoditelya } from "@/content/blog/arenda-staria-bez-voditelya";
import { cenaTransferaAeroportNqz } from "@/content/blog/cena-transfera-aeroport-nqz";
import { pochasovayaArendaMinivena } from "@/content/blog/pochasovaya-arenda-minivena";
import { vstrechaDelegaciyKorporativnyyTransfer } from "@/content/blog/vstrecha-delegaciy-korporativnyy-transfer";
import { svadebnyyKortezhAstana } from "@/content/blog/svadebnyy-kortezh-astana";
import { turPoAstaneSVoditelem } from "@/content/blog/tur-po-astane-s-voditelem";
import { transferAstanaKaraganda } from "@/content/blog/transfer-astana-karaganda";
import { transferAstanaKokshetau } from "@/content/blog/transfer-astana-kokshetau";
import { arendaNaPolnyyDen } from "@/content/blog/arenda-na-polnyy-den";
import { hyundaiStariaLuxeObzorSalona } from "@/content/blog/hyundai-staria-luxe-obzor-salona";
import { indriverAstanaBorovoe } from "@/content/blog/indriver-astana-borovoe";
import { detskoeKresloTransferAstana } from "@/content/blog/detskoe-kreslo-transfer-astana";
import { nochnoyTransferVAstane } from "@/content/blog/nochnoy-transfer-v-astane";
import { transferNaKonferentsiiAstana } from "@/content/blog/transfer-na-konferentsii-astana";
import { izAeroportaAstanyVCentr } from "@/content/blog/iz-aeroporta-astany-v-centr";
import { izAeroportaNaVokzalNurlyZhol } from "@/content/blog/iz-aeroporta-na-vokzal-nurly-zhol";
import { kakVybratVipMiniven } from "@/content/blog/kak-vybrat-vip-miniven";
import { sedanIliMinivenVipTransfer } from "@/content/blog/sedan-ili-miniven-vip-transfer";
import { indriverAstanaKaraganda } from "@/content/blog/indriver-astana-karaganda";
import { taksiAstanaMezhgorod } from "@/content/blog/taksi-astana-mezhgorod";
import { transferVOteliBorovoe } from "@/content/blog/transfer-v-oteli-borovoe";
import { indriverAstanaKokshetau } from "@/content/blog/indriver-astana-kokshetau";
import { transferAstanaOmskGranica } from "@/content/blog/transfer-astana-omsk-granica";
import { transferDlyaInostrancevAstana } from "@/content/blog/transfer-dlya-inostrancev-astana";
import { transferAeroportOteliAstany } from "@/content/blog/transfer-aeroport-oteli-astany";
import { zaderzhkaReysaNochnoyPrilet } from "@/content/blog/zaderzhka-reysa-nochnoy-prilet";
import { transferAstanaPavlodarBlog } from "@/content/blog/transfer-astana-pavlodar-blog";
import { transferAstanaPetropavlovskBlog } from "@/content/blog/transfer-astana-petropavlovsk-blog";
import { transferAstanaKostanayBlog } from "@/content/blog/transfer-astana-kostanay-blog";
import { astanaEkibastuzBayanaul } from "@/content/blog/astana-ekibastuz-bayanaul";
import { borovoeNaOdinDenSVoditelem } from "@/content/blog/borovoe-na-odin-den-s-voditelem";
import { mezhgorodOdnaStoronaIliArendaNaDen } from "@/content/blog/mezhgorod-odna-storona-ili-arenda-na-den";
import { vipTransferIliTaksiBiznesKlassa } from "@/content/blog/vip-transfer-ili-taksi-biznes-klassa";
import { transferEkspoKongressCentr } from "@/content/blog/transfer-ekspo-kongress-centr";
import { komandirovkaVAstanuTransport } from "@/content/blog/komandirovka-v-astanu-transport";
import { vstrechaInostrannogoGostyaChekList } from "@/content/blog/vstrecha-inostrannogo-gostya-chek-list";
import { transportKorporativnoeMeropriyatie } from "@/content/blog/transport-korporativnoe-meropriyatie";
import { transferArtistovKoncerty } from "@/content/blog/transfer-artistov-koncerty";
import { kortezhToyUzatuKudalyk } from "@/content/blog/kortezh-toy-uzatu-kudalyk";
import { astanaVecheromSVoditelem } from "@/content/blog/astana-vecherom-s-voditelem";
import { shopingAstanaSVoditelem } from "@/content/blog/shoping-astana-s-voditelem";
import { astanaZaPoldnyaPeresadka } from "@/content/blog/astana-za-poldnya-peresadka";
import { transferPozhilyhRoditeley } from "@/content/blog/transfer-pozhilyh-roditeley";
import { poezdkaSDetmiPoKazakhstanu } from "@/content/blog/poezdka-s-detmi-po-kazakhstanu";
import { astanaTemirtauRasstoyanie } from "@/content/blog/astana-temirtau-rasstoyanie";
import { astanaStepnogorskRasstoyanie } from "@/content/blog/astana-stepnogorsk-rasstoyanie";
import { astanaChelyabinskRasstoyanie } from "@/content/blog/astana-chelyabinsk-rasstoyanie";

// Блоки контента статьи — рендерятся в семантический HTML (h2/h3/p/ul/...).
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type PostContent = {
  title: string;
  /** Используется как meta description и как анонс в карточке. */
  description: string;
  /** Краткое самодостаточное резюме (40–60 слов) — блок «Кратко» вверху + сигнал для AI. */
  tldr?: string;
  body: Block[];
  faq?: { q: string; a: string }[];
};

export type Post = {
  slug: string;
  /** Дата публикации, ISO (YYYY-MM-DD). */
  date: string;
  /** Дата обновления, ISO. */
  updated?: string;
  /** URL изображения (импортированный ассет, начинается с "/"). */
  image: string;
  imageWidth: number;
  imageHeight: number;
  /** Время чтения в минутах. */
  minutes: number;
  /** Слаги связанных постов для блока «Читайте также» (внутренняя перелинковка). */
  related?: string[];
  /** Тематическая сервисная страница для контекстной ссылки на money-page. */
  service?: "services" | "airport" | "fleet";
  /**
   * Слаги коммерческих страниц для блока «Готовы заказать?» (направления или
   * посадочные услуг). Показываются на тех языках, где страница существует.
   */
  orderSlugs?: string[];
  t: Record<Locale, PostContent>;
};

export const POSTS: Post[] = [
  transferAstanaBorovoe,
  vstrechaAeroportNqz,
  arendaStariaBezVoditelya,
  cenaTransferaAeroportNqz,
  pochasovayaArendaMinivena,
  vstrechaDelegaciyKorporativnyyTransfer,
  svadebnyyKortezhAstana,
  turPoAstaneSVoditelem,
  transferAstanaKaraganda,
  transferAstanaKokshetau,
  arendaNaPolnyyDen,
  hyundaiStariaLuxeObzorSalona,
  indriverAstanaBorovoe,
  detskoeKresloTransferAstana,
  nochnoyTransferVAstane,
  transferNaKonferentsiiAstana,
  izAeroportaAstanyVCentr,
  izAeroportaNaVokzalNurlyZhol,
  kakVybratVipMiniven,
  sedanIliMinivenVipTransfer,
  indriverAstanaKaraganda,
  taksiAstanaMezhgorod,
  transferVOteliBorovoe,
  indriverAstanaKokshetau,
  transferAstanaOmskGranica,
  transferDlyaInostrancevAstana,
  transferAeroportOteliAstany,
  zaderzhkaReysaNochnoyPrilet,
  transferAstanaPavlodarBlog,
  transferAstanaPetropavlovskBlog,
  transferAstanaKostanayBlog,
  astanaEkibastuzBayanaul,
  borovoeNaOdinDenSVoditelem,
  mezhgorodOdnaStoronaIliArendaNaDen,
  vipTransferIliTaksiBiznesKlassa,
  transferEkspoKongressCentr,
  komandirovkaVAstanuTransport,
  vstrechaInostrannogoGostyaChekList,
  transportKorporativnoeMeropriyatie,
  transferArtistovKoncerty,
  kortezhToyUzatuKudalyk,
  astanaVecheromSVoditelem,
  shopingAstanaSVoditelem,
  astanaZaPoldnyaPeresadka,
  transferPozhilyhRoditeley,
  poezdkaSDetmiPoKazakhstanu,
  astanaTemirtauRasstoyanie,
  astanaStepnogorskRasstoyanie,
  astanaChelyabinskRasstoyanie,
];

export function allPosts(): Post[] {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
