export type PlaceArtworkKind = "colorful" | "park" | "heritage";

export interface Place {
  slug: string;
  name: string;
  category: string;
  description: string;
  latitude: number;
  longitude: number;
  artwork: PlaceArtworkKind;
}

const placeCategoryLabels: Record<string, string> = {
  "Destinasi wisata": "Tourist attraction",
  "Taman & ruang publik": "Park & public space",
  "Bangunan bersejarah": "Historical landmark",
};

export function getPlaceCategoryLabel(category: string) {
  return placeCategoryLabels[category] ?? category;
}

export const places: Place[] = [
  {
    slug: "kampung-warna-warni",
    name: "Kampung Warna-Warni",
    category: "Destinasi wisata",
    description:
      "Lorong warna-warni, rumah bercat cerah, dan mural di kawasan Jodipan, dekat Sungai Brantas.",
    latitude: -7.9824,
    longitude: 112.639,
    artwork: "colorful",
  },
  {
    slug: "alun-alun-malang",
    name: "Alun-Alun Malang",
    category: "Taman & ruang publik",
    description:
      "Ruang kota dengan jalur teduh dan pemandangan Masjid Jami, di pusat Kota Malang.",
    latitude: -7.9823,
    longitude: 112.6306,
    artwork: "park",
  },
  {
    slug: "kayutangan-heritage",
    name: "Kayutangan Heritage",
    category: "Bangunan bersejarah",
    description:
      "Jelajahi bangunan bersejarah dan gang-gang di sekitar Jalan Basuki Rahmat.",
    latitude: -7.9795,
    longitude: 112.6302,
    artwork: "heritage",
  },
];
