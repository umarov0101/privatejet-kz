import type { Locale } from "@/i18n/dictionaries";
import imgHero from "@/assets/hero-staria-astana.webp";
import imgHeadlights from "@/assets/staria-front-headlights.webp";
import imgSideOpen from "@/assets/staria-side-open.webp";
import imgFleet1 from "@/assets/fleet-real-1.webp";
import imgFleet2 from "@/assets/fleet-real-2.webp";
import imgFleet3 from "@/assets/fleet-real-3.webp";
import imgFleet4 from "@/assets/fleet-real-4.webp";
import imgFleet5 from "@/assets/fleet-real-5.webp";
import imgAirportFleet from "@/assets/staria-airport-fleet.webp";
import imgAirportMeet from "@/assets/staria-airport-meet.webp";
import imgInteriorCaptain from "@/assets/staria-interior-captain.webp";
import imgInteriorDetail from "@/assets/staria-interior-detail.webp";
import imgInteriorReal from "@/assets/staria-interior-real.webp";
import imgInteriorRear from "@/assets/staria-interior-rear.webp";
import imgAirportApron from "@/assets/staria-airport-apron.webp";
import imgVipTerminal from "@/assets/staria-vip-terminal.webp";
import imgHotelEntrance from "@/assets/staria-hotel-entrance.webp";
import imgRestaurantBusiness from "@/assets/staria-restaurant-business.webp";
import imgAstanaCity from "@/assets/staria-astana-city.webp";
import imgTopViewParking from "@/assets/staria-top-view-parking.webp";
import imgSteppeFront from "@/assets/staria-steppe-front.webp";
import imgSteppeWide from "@/assets/staria-steppe-wide.webp";
import imgEveningFront from "@/assets/staria-evening-front.webp";
import imgNightFuelStation from "@/assets/staria-night-fuel-station.webp";
import imgMountainRoad from "@/assets/staria-mountain-road.webp";
import imgNightCityFront from "@/assets/staria-night-city-front.webp";
import imgNightRoadStop from "@/assets/staria-night-road-stop.webp";
import imgNightRearCity from "@/assets/staria-night-rear-city.webp";
import imgSprinter from "@/assets/fleet/sprinter.webp";
import imgSClass from "@/assets/fleet/s-class-w223.webp";
import imgTahoe from "@/assets/fleet/tahoe.webp";
import imgSkyline from "@/assets/astana-skyline-night.webp";
import imgMaybach from "@/assets/fleet/maybach-w223-side.webp";
import imgLexus from "@/assets/fleet/lexus-lx600-wide.webp";
import imgLc200 from "@/assets/fleet/land-cruiser-200.webp";
import imgHiger from "@/assets/fleet/bus-higer-salon.webp";
import imgVClass from "@/assets/fleet/v-class-wide.webp";

/**
 * Реестр смысловых фотографий: файл, размеры и описательный alt на трёх языках.
 * Alt описывает то, что реально изображено на снимке. Декоративные фоны
 * (ночной скайлайн и т. п.) сюда не входят — у них остаётся alt="".
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

function photo(src: string, width: number, height: number, alt: Record<Locale, string>): Photo {
  return { src, width, height, alt };
}

export const PHOTOS = {
  hero: photo(imgHero, 1536, 1024, {
    ru: "Чёрный Hyundai Staria LUXE ночью в Астане на фоне Байтерека",
    kz: "Түнгі Астанада Бәйтерек аясындағы қара Hyundai Staria LUXE",
    en: "Black Hyundai Staria LUXE at night in Astana with Baiterek in the background",
  }),
  headlights: photo(imgHeadlights, 1536, 1024, {
    ru: "Hyundai Staria LUXE спереди с включёнными фарами",
    kz: "Шамдары жанып тұрған Hyundai Staria LUXE алдыңғы көрінісі",
    en: "Front view of Hyundai Staria LUXE with headlights on",
  }),
  sideOpen: photo(imgSideOpen, 1536, 1024, {
    ru: "Hyundai Staria LUXE с открытой сдвижной дверью у Байтерека ночью",
    kz: "Түнде Бәйтерек жанында сырғымалы есігі ашық Hyundai Staria LUXE",
    en: "Hyundai Staria LUXE with the sliding door open near Baiterek at night",
  }),
  fleetT1: photo(imgFleet1, 750, 1000, {
    ru: "Hyundai Staria у терминала T1 аэропорта Астаны ночью",
    kz: "Түнде Астана әуежайының T1 терминалы жанындағы Hyundai Staria",
    en: "Hyundai Staria outside Terminal T1 of Astana airport at night",
  }),
  fleetRixos: photo(imgFleet2, 750, 1000, {
    ru: "Два Hyundai Staria у входа в отель Rixos Borovoye",
    kz: "Rixos Borovoye қонақүйінің кіреберісіндегі екі Hyundai Staria",
    en: "Two Hyundai Staria vans at the entrance of Rixos Borovoye hotel",
  }),
  fleetNu: photo(imgFleet3, 563, 1000, {
    ru: "Hyundai Staria у здания Назарбаев Университета в Астане",
    kz: "Астанадағы Назарбаев Университеті ғимаратының жанындағы Hyundai Staria",
    en: "Hyundai Staria outside Nazarbayev University in Astana",
  }),
  fleetSaltanat: photo(imgFleet4, 750, 1000, {
    ru: "Два Hyundai Staria у дворца торжеств Saltanat Saray вечером",
    kz: "Кешкі Saltanat Saray салтанат сарайы жанындағы екі Hyundai Staria",
    en: "Two Hyundai Staria vans outside Saltanat Saray banquet hall in the evening",
  }),
  fleetBizAviation: photo(imgFleet5, 750, 1000, {
    ru: "Два Hyundai Staria на парковке терминала бизнес-авиации в Астане",
    kz: "Астанадағы бизнес-авиация терминалының тұрағындағы екі Hyundai Staria",
    en: "Two Hyundai Staria vans parked at the business aviation terminal in Astana",
  }),
  airportFleet: photo(imgAirportFleet, 900, 866, {
    ru: "Три чёрных Hyundai Staria LUXE у аэропорта Астаны",
    kz: "Астана әуежайы жанындағы үш қара Hyundai Staria LUXE",
    en: "Three black Hyundai Staria LUXE vans outside Astana airport",
  }),
  airportMeet: photo(imgAirportMeet, 1536, 1024, {
    ru: "Водитель с табличкой «Welcome to Astana» в зале прилёта аэропорта NQZ",
    kz: "NQZ әуежайының келу залында «Welcome to Astana» тақтайшасы бар жүргізуші",
    en: "Driver holding a “Welcome to Astana” sign in the NQZ arrivals hall",
  }),
  interiorCaptain: photo(imgInteriorCaptain, 1400, 1050, {
    ru: "Капитанские кожаные кресла с оттоманками в салоне Hyundai Staria LUXE",
    kz: "Hyundai Staria LUXE салонындағы оттоманкасы бар былғары капитан креслолары",
    en: "Leather captain's seats with ottomans inside the Hyundai Staria LUXE",
  }),
  interiorDetail: photo(imgInteriorDetail, 1400, 933, {
    ru: "Второй ряд капитанских кресел в салоне Hyundai Staria LUXE",
    kz: "Hyundai Staria LUXE салонындағы капитан креслоларының екінші қатары",
    en: "Second-row captain's seats in the Hyundai Staria LUXE cabin",
  }),
  interiorReal: photo(imgInteriorReal, 1800, 2400, {
    ru: "Салон Hyundai Staria LUXE: кожаные кресла второго ряда и подсветка пола",
    kz: "Hyundai Staria LUXE салоны: екінші қатардағы былғары креслолар мен еден жарығы",
    en: "Hyundai Staria LUXE cabin: second-row leather seats and floor lighting",
  }),
  interiorRear: photo(imgInteriorRear, 1400, 1050, {
    ru: "Кожаные кресла и задний диван в салоне Hyundai Staria LUXE",
    kz: "Hyundai Staria LUXE салонындағы былғары креслолар мен артқы диван",
    en: "Leather seats and rear bench in the Hyundai Staria LUXE cabin",
  }),
  airportApron: photo(imgAirportApron, 1400, 1050, {
    ru: "Два чёрных Hyundai Staria LUXE у трапа самолёта в аэропорту Астаны",
    kz: "Астана әуежайында ұшақ трапы жанындағы екі қара Hyundai Staria LUXE",
    en: "Two black Hyundai Staria LUXE next to the aircraft stairs at Astana airport",
  }),
  vipTerminal: photo(imgVipTerminal, 750, 1000, {
    ru: "Hyundai Staria LUXE у VIP-входа терминала T1 аэропорта Астаны",
    kz: "Астана әуежайының T1 терминалының VIP кіреберісі жанындағы Hyundai Staria LUXE",
    en: "Hyundai Staria LUXE at the VIP entrance of Terminal T1, Astana airport",
  }),
  hotelEntrance: photo(imgHotelEntrance, 750, 1000, {
    ru: "Hyundai Staria LUXE у входа в отель в деловом квартале Астаны",
    kz: "Астананың іскерлік кварталындағы қонақүй кіреберісі жанындағы Hyundai Staria LUXE",
    en: "Hyundai Staria LUXE at a hotel entrance in Astana's business district",
  }),
  restaurantBusiness: photo(imgRestaurantBusiness, 750, 1000, {
    ru: "Два Hyundai Staria LUXE у ресторана среди бизнес-центров Астаны",
    kz: "Астана бизнес-орталықтары арасындағы мейрамхана жанындағы екі Hyundai Staria LUXE",
    en: "Two Hyundai Staria LUXE outside a restaurant among Astana office towers",
  }),
  astanaCity: photo(imgAstanaCity, 750, 1000, {
    ru: "Два Hyundai Staria LUXE в центре Астаны на фоне восточной архитектуры и небоскрёба",
    kz: "Астана орталығында шығыс сәулеті мен зәулім ғимарат аясындағы екі Hyundai Staria LUXE",
    en: "Two Hyundai Staria LUXE in central Astana with oriental architecture and a skyscraper behind",
  }),
  topViewParking: photo(imgTopViewParking, 750, 1000, {
    ru: "Hyundai Staria LUXE на парковке, вид сверху",
    kz: "Тұрақтағы Hyundai Staria LUXE, жоғарыдан көрінісі",
    en: "Hyundai Staria LUXE in a car park, top view",
  }),
  steppeFront: photo(imgSteppeFront, 750, 1333, {
    ru: "Hyundai Staria LUXE на трассе в степи Казахстана",
    kz: "Қазақстан даласындағы трассада тұрған Hyundai Staria LUXE",
    en: "Hyundai Staria LUXE on a highway in the Kazakh steppe",
  }),
  steppeWide: photo(imgSteppeWide, 750, 1333, {
    ru: "Hyundai Staria LUXE на междугородней трассе среди степи",
    kz: "Дала арасындағы қалааралық трассадағы Hyundai Staria LUXE",
    en: "Hyundai Staria LUXE on an intercity road across the steppe",
  }),
  eveningFront: photo(imgEveningFront, 1400, 1094, {
    ru: "Чёрный Hyundai Staria LUXE вечером, вид спереди",
    kz: "Кешкі уақыттағы қара Hyundai Staria LUXE, алдыңғы көрінісі",
    en: "Black Hyundai Staria LUXE in the evening, front view",
  }),
  nightFuelStation: photo(imgNightFuelStation, 750, 1000, {
    ru: "Hyundai Staria LUXE ночью у заправки",
    kz: "Түнде жанармай бекетінің жанындағы Hyundai Staria LUXE",
    en: "Hyundai Staria LUXE at a fuel station at night",
  }),
  mountainRoad: photo(imgMountainRoad, 750, 1333, {
    ru: "Hyundai Staria LUXE на горной дороге",
    kz: "Тау жолындағы Hyundai Staria LUXE",
    en: "Hyundai Staria LUXE on a mountain road",
  }),
  nightCityFront: photo(imgNightCityFront, 750, 1000, {
    ru: "Hyundai Staria LUXE ночью в городе, вид спереди",
    kz: "Түнгі қаладағы Hyundai Staria LUXE, алдыңғы көрінісі",
    en: "Hyundai Staria LUXE in the city at night, front view",
  }),
  nightRoadStop: photo(imgNightRoadStop, 750, 1000, {
    ru: "Hyundai Staria LUXE ночью на остановке в пути",
    kz: "Түнде жол бойындағы аялдамадағы Hyundai Staria LUXE",
    en: "Hyundai Staria LUXE on a night stop during a road trip",
  }),
  nightRearCity: photo(imgNightRearCity, 750, 1000, {
    ru: "Hyundai Staria LUXE вечером на фоне огней Астаны",
    kz: "Кешкі Астана оттары аясындағы Hyundai Staria LUXE",
    en: "Hyundai Staria LUXE against the evening lights of Astana",
  }),
  sprinter: photo(imgSprinter, 1280, 1024, {
    ru: "Чёрный микроавтобус Mercedes-Benz Sprinter у Акорды в Астане",
    kz: "Астанадағы Ақорда жанындағы қара Mercedes-Benz Sprinter шағын автобусы",
    en: "Black Mercedes-Benz Sprinter minibus near Akorda in Astana",
  }),
  sClass: photo(imgSClass, 1280, 915, {
    ru: "Чёрный Mercedes-Benz S-Class W223 в Астане",
    kz: "Астанадағы қара Mercedes-Benz S-Class W223",
    en: "Black Mercedes-Benz S-Class W223 in Astana",
  }),
  tahoe: photo(imgTahoe, 1280, 720, {
    ru: "Чёрный Chevrolet Tahoe — внедорожник с водителем в Астане",
    kz: "Қара Chevrolet Tahoe — Астанада жүргізушімен",
    en: "Black Chevrolet Tahoe SUV with a driver in Astana",
  }),
  skyline: photo(imgSkyline, 1400, 933, {
    ru: "Вечерняя Астана — трансфер групп на автобусе",
    kz: "Кешкі Астана — топтарды автобуспен тасымалдау",
    en: "Astana in the evening — group transport by coach",
  }),
  maybach: photo(imgMaybach, 1280, 852, {
    ru: "Чёрный Mercedes-Maybach W223 с водителем в Астане",
    kz: "Астанадағы жүргізушісі бар қара Mercedes-Maybach W223",
    en: "Black Mercedes-Maybach W223 with a driver in Astana",
  }),
  lexus: photo(imgLexus, 960, 540, {
    ru: "Чёрный Lexus LX 600 у Байтерека в Астане",
    kz: "Астанадағы Бәйтерек жанындағы қара Lexus LX 600",
    en: "Black Lexus LX 600 by the Baiterek tower in Astana",
  }),
  landCruiser: photo(imgLc200, 1280, 703, {
    ru: "Чёрный Toyota Land Cruiser 200 с водителем в Астане",
    kz: "Астанадағы жүргізушісі бар қара Toyota Land Cruiser 200",
    en: "Black Toyota Land Cruiser 200 with a driver in Astana",
  }),
  higer: photo(imgHiger, 960, 1280, {
    ru: "Салон туристического автобуса Higer",
    kz: "Higer туристік автобусының салоны",
    en: "Interior of a Higer tour coach",
  }),
  vClass: photo(imgVClass, 1024, 576, {
    ru: "Чёрный Mercedes-Benz V-Class с водителем в Астане",
    kz: "Астанадағы жүргізушісі бар қара Mercedes-Benz V-Class",
    en: "Black Mercedes-Benz V-Class with a driver in Astana",
  }),
} as const;

export type PhotoKey = keyof typeof PHOTOS;

/** Описательный alt по URL картинки (для обложек блога); undefined — если фото нет в реестре. */
export function photoAltBySrc(src: string, locale: Locale): string | undefined {
  return Object.values(PHOTOS).find((p) => p.src === src)?.alt[locale];
}
