export interface PlacePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  artist: string;
  licenseName: string;
  sourceUrl: string;
  licenseUrl: string;
}

export interface PlaceTransitAccess {
  stopName: string;
  direction: string;
  distanceMeters: number;
  walkingMinutes: number;
}

export interface Place {
  slug: string;
  name: string;
  category: string;
  description: string;
  latitude: number;
  longitude: number;
  photo: PlacePhoto;
  transitAccess?: PlaceTransitAccess;
}

const placeCategoryLabels: Record<string, string> = {
  "Destinasi wisata": "Tourist attraction",
  "Taman & ruang publik": "Park & public space",
  "Bangunan bersejarah": "Historical landmark",
  Kampus: "Campus",
};

export function getPlaceCategoryLabel(category: string) {
  return placeCategoryLabels[category] ?? category;
}

export function formatDistance(meters: number) {
  return meters >= 1000
    ? `${(meters / 1000).toFixed(1)} km`
    : `${Math.round(meters)} m`;
}

export const kasinToUbDemoTrip = {
  origin: {
    name: "Area Kasin, Malang",
    latitude: -7.9904557,
    longitude: 112.6257891,
  },
  boardingStop: {
    name: "Kajoetangan",
    latitude: -7.980011,
    longitude: 112.6300313,
  },
  walkingDistanceMeters: 1712,
  walkingMinutes: 23,
  drivingDistanceMeters: 2041,
  direction: "ke Batu",
  alightingStop: {
    name: "Veteran 1",
    latitude: -7.9570529,
    longitude: 112.6171576,
  },
  finalWalkDistanceMeters: 1081,
  finalWalkMinutes: 15,
};

export const places: Place[] = [
  {
    slug: "kampung-warna-warni",
    name: "Kampung Warna-Warni",
    category: "Destinasi wisata",
    description:
      "Lorong warna-warni, rumah bercat cerah, dan mural di kawasan Jodipan, dekat Sungai Brantas.",
    latitude: -7.9824,
    longitude: 112.639,
    photo: {
      src: "/places/kampung-warna-warni.jpg",
      alt: "Rumah warna-warni di tepi Sungai Brantas, Kampung Warna-Warni Malang",
      width: 1000,
      height: 750,
      artist: "SoloMan22555",
      licenseName: "CC0 1.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Kampung_Warna_Warni_Malang_-_Juli_2025.jpg",
      licenseUrl:
        "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
  {
    slug: "alun-alun-malang",
    name: "Alun-Alun Malang",
    category: "Taman & ruang publik",
    description:
      "Ruang kota dengan jalur teduh dan pemandangan Masjid Jami, di pusat Kota Malang.",
    latitude: -7.9823,
    longitude: 112.6306,
    photo: {
      src: "/places/alun-alun-malang.jpg",
      alt: "Taman dan papan nama Alun-Alun Malang",
      width: 1000,
      height: 750,
      artist: "Christophe95",
      licenseName: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Alun_Alun_Malang.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    slug: "kayutangan-heritage",
    name: "Kayutangan Heritage",
    category: "Bangunan bersejarah",
    description:
      "Jelajahi bangunan bersejarah dan gang-gang di sekitar Jalan Basuki Rahmat.",
    latitude: -7.9795,
    longitude: 112.6302,
    photo: {
      src: "/places/kayutangan-heritage.jpg",
      alt: "Gang di kawasan Kayutangan Heritage pada malam hari",
      width: 1000,
      height: 1333,
      artist: "Annidafattiya",
      licenseName: "CC BY 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:01_gang_kampung_Kayutangan_malam_hari.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    slug: "universitas-brawijaya",
    name: "Universitas Brawijaya",
    category: "Kampus",
    description:
      "Kampus Universitas Brawijaya di Lowokwaru, dekat halte rujukan pada data demo Koridor 1.",
    latitude: -7.9517994,
    longitude: 112.6138388,
    photo: {
      src: "/places/universitas-brawijaya.jpg",
      alt: "Area kampus Universitas Brawijaya dengan gedung dan monumen tugu",
      width: 1000,
      height: 509,
      artist: "Zainmahendra15",
      licenseName: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:University_of_Brawijaya.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    transitAccess: {
      stopName: "Veteran 1",
      direction: "ke Batu (data demo)",
      distanceMeters: 1081,
      walkingMinutes: 15,
    },
  },
  {
    slug: "universitas-negeri-malang",
    name: "Universitas Negeri Malang",
    category: "Kampus",
    description:
      "Kampus Universitas Negeri Malang di kawasan Lowokwaru, dekat halte rujukan pada data demo Koridor 1.",
    latitude: -7.9614738,
    longitude: 112.6178723,
    photo: {
      src: "/places/universitas-negeri-malang.jpg",
      alt: "Pemandangan udara area kampus Universitas Negeri Malang",
      width: 1000,
      height: 750,
      artist: "Universitas Negeri Malang",
      licenseName: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Universitas_Negeri_Malang_UM_2019.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    transitAccess: {
      stopName: "Veteran 1",
      direction: "ke Batu (data demo)",
      distanceMeters: 907,
      walkingMinutes: 12,
    },
  },
];
