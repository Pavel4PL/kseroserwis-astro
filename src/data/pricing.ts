// Pricing data extracted from Pricing.tsx

export interface PricingTier {
  name: string;
  price: string;
  priceNote: string;
  subtitle: string;
  device: string;
  features: string[];
  isPopular: boolean;
  badge?: string;
  buttonText: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "STARTER",
    price: "od 140 zł",
    priceNote: "netto/mies.",
    subtitle: "Dla małych biur",
    device: "bizhub C224e (A3 kolor)",
    features: [
      "Dzierżawa urządzenia (24 mies.)",
      "Tonery CMYK bez limitu w cenie",
      "Pełen serwis i części eksploatacyjne",
      "Zdalny monitoring zużycia",
      "Czas reakcji serwisu do 24h",
      "Bezpłatna instalacja i szkolenie",
    ],
    isPopular: false,
    buttonText: "Zapytaj o Starter",
  },
  {
    name: "BUSINESS",
    price: "od 215 zł",
    priceNote: "netto/mies.",
    subtitle: "Dla średnich firm",
    device: "bizhub C258/C250i (A3 kolor)",
    badge: "NAJPOPULARNIEJSZY",
    features: [
      "Wszystko ze Starter, plus:",
      "Wyższa wydajność druku",
      "Większy limit wydruków w pakiecie",
      "Dedykowany opiekun klienta",
      "Priorytetowa obsługa serwisowa",
    ],
    isPopular: true,
    buttonText: "Zapytaj o Business",
  },
  {
    name: "PREMIUM",
    price: "od 265 zł",
    priceNote: "netto/mies.",
    subtitle: "Dla dużych organizacji",
    device: "bizhub C458/C450i (A3 kolor)",
    features: [
      "Wszystko z Business, plus:",
      "Urządzenie premium wysokowydajne",
      "Najwyższy limit wydruków",
      "Zaawansowane funkcje bezpieczeństwa",
      "Integracja z systemami firmy",
      "Indywidualne warunki umowy",
    ],
    isPopular: false,
    buttonText: "Zapytaj o Premium",
  },
];
