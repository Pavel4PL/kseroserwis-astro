// City data structure for local landing pages
export interface CityData {
  name: string;
  slug: string;
  region: string;
  description: string;
  keywords: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  population?: string;
  distanceFromSlupsk?: string;
  uniqueSellingPoints: string[];
}

export const CITIES: Record<string, CityData> = {
  slupsk: {
    name: "Słupsk",
    slug: "slupsk",
    region: "Pomorskie",
    description: "Profesjonalna dzierżawa kserokopiarek w Słupsku. Autoryzowany Partner Konica Minolta z siedzibą w centrum miasta.",
    keywords: [
      "kserokopiarka Słupsk",
      "dzierżawa kserokopiarek Słupsk",
      "wynajem drukarek Słupsk",
      "Konica Minolta Słupsk",
      "serwis kserokopiarek Słupsk",
      "urządzenia biurowe Słupsk"
    ],
    coordinates: {
      lat: 54.4639,
      lng: 17.0285
    },
    population: "~90 000",
    uniqueSellingPoints: [
      "Siedziba firmy w centrum Słupska",
      "Serwis 24-48h na terenie miasta",
      "Obsługa 90+ firm w Słupsku",
      "Darmowa dostawa i instalacja"
    ]
  },
  bytow: {
    name: "Bytów",
    slug: "bytow",
    region: "Pomorskie",
    description: "Wynajem kserokopiarek w Bytowie. Szybki serwis, konkurencyjne ceny, pełne wsparcie techniczne dla firm z Bytowa i okolic.",
    keywords: [
      "kserokopiarka Bytów",
      "dzierżawa kserokopiarek Bytów",
      "wynajem drukarek Bytów",
      "Konica Minolta Bytów",
      "serwis kserokopiarek Bytów"
    ],
    coordinates: {
      lat: 54.1731,
      lng: 17.4894
    },
    population: "~17 000",
    distanceFromSlupsk: "40 km",
    uniqueSellingPoints: [
      "Serwis 24-48h w Bytowie",
      "Obsługa firm z Bytowa i powiatu",
      "Darmowa dostawa z Słupska",
      "Lokalne wsparcie techniczne"
    ]
  },
  koszalin: {
    name: "Koszalin",
    slug: "koszalin",
    region: "Zachodniopomorskie",
    description: "Dzierżawa kserokopiarek Konica Minolta w Koszalinie. Profesjonalny serwis, tonery w cenie, elastyczne warunki współpracy.",
    keywords: [
      "kserokopiarka Koszalin",
      "dzierżawa kserokopiarek Koszalin",
      "wynajem drukarek Koszalin",
      "Konica Minolta Koszalin",
      "serwis kserokopiarek Koszalin"
    ],
    coordinates: {
      lat: 54.1943,
      lng: 16.1714
    },
    population: "~108 000",
    distanceFromSlupsk: "60 km",
    uniqueSellingPoints: [
      "Obsługa firm w Koszalinie",
      "Serwis 24-48h",
      "Konkurencyjne ceny dla regionu",
      "Darmowa dostawa i instalacja"
    ]
  },
  lebork: {
    name: "Lębork",
    slug: "lebork",
    region: "Pomorskie",
    description: "Wynajem kserokopiarek w Lęborku. Autoryzowany serwis Konica Minolta, niskie ceny, pełna obsługa dla firm z Lęborka.",
    keywords: [
      "kserokopiarka Lębork",
      "dzierżawa kserokopiarek Lębork",
      "wynajem drukarek Lębork",
      "Konica Minolta Lębork"
    ],
    coordinates: {
      lat: 54.5453,
      lng: 17.7475
    },
    population: "~35 000",
    distanceFromSlupsk: "35 km",
    uniqueSellingPoints: [
      "Szybki serwis w Lęborku",
      "Obsługa lokalnych firm",
      "Tonery i materiały w cenie",
      "Elastyczne warunki dzierżawy"
    ]
  },
  miastko: {
    name: "Miastko",
    slug: "miastko",
    region: "Pomorskie",
    description: "Dzierżawa kserokopiarek w Miastku. Profesjonalne urządzenia Konica Minolta, serwis 24h, atrakcyjne ceny dla firm.",
    keywords: [
      "kserokopiarka Miastko",
      "dzierżawa kserokopiarek Miastko",
      "wynajem drukarek Miastko",
      "Konica Minolta Miastko"
    ],
    coordinates: {
      lat: 54.0000,
      lng: 16.9833
    },
    population: "~10 000",
    distanceFromSlupsk: "45 km",
    uniqueSellingPoints: [
      "Obsługa firm w Miastku",
      "Serwis z dojazdem z Słupska",
      "Niskie ceny dzierżawy",
      "Pełne wsparcie techniczne"
    ]
  },
  slawno: {
    name: "Sławno",
    slug: "slawno",
    region: "Zachodniopomorskie",
    description: "Wynajem kserokopiarek w Sławnie. Konica Minolta, konkurencyjne ceny, szybki serwis, materiały eksploatacyjne w cenie.",
    keywords: [
      "kserokopiarka Sławno",
      "dzierżawa kserokopiarek Sławno",
      "wynajem drukarek Sławno",
      "Konica Minolta Sławno"
    ],
    coordinates: {
      lat: 54.3583,
      lng: 16.6833
    },
    population: "~13 000",
    distanceFromSlupsk: "50 km",
    uniqueSellingPoints: [
      "Serwis dla firm ze Sławna",
      "Darmowa dostawa urządzeń",
      "Tonery i serwis w cenie",
      "Elastyczne pakiety abonamentowe"
    ]
  }
};
