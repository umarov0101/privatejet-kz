import { LOCALES, type Locale } from "@/i18n/dictionaries";
import { transferAstanaBorovoe } from "@/content/blog/transfer-astana-borovoe";
import { vstrechaAeroportNqz } from "@/content/blog/vstrecha-v-aeroportu-nqz";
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
import { maybachNaSvadbuAstana } from "@/content/blog/maybach-na-svadbu-astana";
import { skolkoStoitArendaMaybachAstana } from "@/content/blog/skolko-stoit-arenda-maybach-astana";
import { maybachW223IliW222 } from "@/content/blog/maybach-w223-ili-w222";
import { mercedes222Ili223SVoditelem } from "@/content/blog/mercedes-222-ili-223-s-voditelem";
import { maybachIliSClassDelovayaVstrecha } from "@/content/blog/maybach-ili-s-class-delovaya-vstrecha";
import { vstrechaVipGostyaMaybachAeroport } from "@/content/blog/vstrecha-vip-gostya-maybach-aeroport";
import { toyotaCamrySVoditelemAstana } from "@/content/blog/toyota-camry-s-voditelem-astana";
import { lexusLx600SVoditelemAstana } from "@/content/blog/lexus-lx-600-s-voditelem-astana";
import { landCruiser300Ili200Borovoe } from "@/content/blog/land-cruiser-300-ili-200-borovoe";
import { tahoeIPalisadeSVoditelem } from "@/content/blog/tahoe-i-palisade-s-voditelem";
import { vnedorozhnikIliSedanZimoyAstana } from "@/content/blog/vnedorozhnik-ili-sedan-zimoy-astana";
import { arendaMercedesVClassAstana } from "@/content/blog/arenda-mercedes-v-class-astana";
import { vClassIliHyundaiStaria } from "@/content/blog/v-class-ili-hyundai-staria";
import { arendaMinivenaAstanaCeny } from "@/content/blog/arenda-minivena-astana-ceny";
import { kakZakazatMinivenAstana } from "@/content/blog/kak-zakazat-miniven-astana";
import { arendaMikroavtobusaAstanaCena } from "@/content/blog/arenda-mikroavtobusa-astana-cena";
import { arendaSprintera81420Mest } from "@/content/blog/arenda-sprintera-8-14-20-mest";
import { sprinterIliHiace } from "@/content/blog/sprinter-ili-hiace";
import { mikroavtobusNaSvadbuAstana } from "@/content/blog/mikroavtobus-na-svadbu-astana";
import { arendaAvtobusaAstanaCeny } from "@/content/blog/arenda-avtobusa-astana-ceny";
import { avtobusAstanaBorovoeGruppa } from "@/content/blog/avtobus-astana-borovoe-gruppa";
import { razvozkaSotrudnikovMikroavtobus } from "@/content/blog/razvozka-sotrudnikov-mikroavtobus";
import { arendaAvtoSVoditelemAstanaCeny } from "@/content/blog/arenda-avto-s-voditelem-astana-ceny";
import { mashinaSVoditelemNaDen12Chasov } from "@/content/blog/mashina-s-voditelem-na-den-12-chasov";
import { kakVybratMashinuPoChisluPassazhirov } from "@/content/blog/kak-vybrat-mashinu-po-chislu-passazhirov";
import { svadebnyyKortezhMaybachSprinterCeny } from "@/content/blog/svadebnyy-kortezh-maybach-sprinter-ceny";
import { kortezhDlyaDelegaciiMaybachVClassSprinter } from "@/content/blog/kortezh-dlya-delegacii-maybach-v-class-sprinter";
import { avtoSVoditelemDlyaKompaniy } from "@/content/blog/avto-s-voditelem-dlya-kompaniy";
import { avtoSVoditelemNaNovyyGod } from "@/content/blog/avto-s-voditelem-na-novyy-god";
import { avtoSVoditelemNaYubileyVypusknoy } from "@/content/blog/avto-s-voditelem-na-yubiley-vypusknoy";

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
  /** RU обязателен; KZ/EN — если статья переведена (иначе её нет в этих разделах). */
  t: { ru: PostContent } & Partial<Record<Exclude<Locale, "ru">, PostContent>>;
};

/** Языки, на которых у статьи есть текст. */
export function postLocales(post: Post): Locale[] {
  return LOCALES.filter((l) => post.t[l] !== undefined);
}

export const POSTS: Post[] = [
  transferAstanaBorovoe,
  vstrechaAeroportNqz,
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
  maybachNaSvadbuAstana,
  skolkoStoitArendaMaybachAstana,
  maybachW223IliW222,
  mercedes222Ili223SVoditelem,
  maybachIliSClassDelovayaVstrecha,
  vstrechaVipGostyaMaybachAeroport,
  toyotaCamrySVoditelemAstana,
  lexusLx600SVoditelemAstana,
  landCruiser300Ili200Borovoe,
  tahoeIPalisadeSVoditelem,
  vnedorozhnikIliSedanZimoyAstana,
  arendaMercedesVClassAstana,
  vClassIliHyundaiStaria,
  arendaMinivenaAstanaCeny,
  kakZakazatMinivenAstana,
  arendaMikroavtobusaAstanaCena,
  arendaSprintera81420Mest,
  sprinterIliHiace,
  mikroavtobusNaSvadbuAstana,
  arendaAvtobusaAstanaCeny,
  avtobusAstanaBorovoeGruppa,
  razvozkaSotrudnikovMikroavtobus,
  arendaAvtoSVoditelemAstanaCeny,
  mashinaSVoditelemNaDen12Chasov,
  kakVybratMashinuPoChisluPassazhirov,
  svadebnyyKortezhMaybachSprinterCeny,
  kortezhDlyaDelegaciiMaybachVClassSprinter,
  avtoSVoditelemDlyaKompaniy,
  avtoSVoditelemNaNovyyGod,
  avtoSVoditelemNaYubileyVypusknoy,
];

export function allPosts(locale?: Locale): Post[] {
  return [...POSTS]
    .filter((p) => !locale || p.t[locale] !== undefined)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
