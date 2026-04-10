// Services data extracted from Services.tsx

export interface Service {
  icon: string;
  title: string;
  description: string;
  link: string;
}

export const SERVICES: Service[] = [
  {
    icon: "ShoppingBag",
    title: "Sprzedaż urządzeń",
    description:
      "Nowe i odnowione urządzenia Konica Minolta. Doradztwo w wyborze optymalnego rozwiązania dla Twojej firmy.",
    link: "Zobacz ofertę",
  },
  {
    icon: "RefreshCw",
    title: "Dzierżawa i leasing",
    description:
      "Elastyczne plany dzierżawy bez dużych inwestycji. Stała miesięczna opłata, serwis w cenie.",
    link: "Sprawdź plany",
  },
  {
    icon: "Wrench",
    title: "Serwis i naprawa",
    description:
      "Autoryzowany serwis z czasem reakcji 24-48h. Oryginalne części, certyfikowani technicy.",
    link: "Zgłoś serwis",
  },
];
