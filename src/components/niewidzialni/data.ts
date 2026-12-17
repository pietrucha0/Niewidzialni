export type Role = "wolontariusz" | "organizacja";

export type Listing = {
  id: number;
  type: "szukam" | "oferuje";
  title: string;
  author: string;
  city: string;
  category: string;
  description: string;
  time: string;
  orgSlug?: string;
  mine?: boolean;
  responded?: boolean;
  responseCount?: number;
  newCount?: number;
  sample?: boolean;
  /** Status zgłoszenia oglądającego do tego ogłoszenia. */
  myResponseStatus?: ResponseStatus;
  /** Autor zakończył ogłoszenie — nie przyjmuje już zgłoszeń. */
  closed?: boolean;
  /** Autor podjął decyzję, której zgłaszający jeszcze nie widział. */
  decisionUnseen?: boolean;
  /** Email autora — widoczny tylko dla osoby, której zgłoszenie przyjęto. */
  contactEmail?: string;
};

export type ResponseStatus = "nowe" | "przyjete" | "odrzucone";

export const CITIES = ["Warszawa", "Kraków", "Gdańsk", "Poznań", "Wrocław", "Łódź"];

export const CATEGORIES = [
  "Hydraulika",
  "IT",
  "Transport",
  "Prace fizyczne",
  "Edukacja",
  "Księgowość",
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: 1,
    type: "szukam",
    title: "Naprawa rur w świetlicy środowiskowej",
    author: "Fundacja Dobry Start",
    city: "Warszawa",
    category: "Hydraulika",
    description:
      "W naszej świetlicy przeciekają rury pod zlewem. Potrzebujemy hydraulika, który pomoże nam nieodpłatnie usunąć awarię.",
    time: "2 godz. temu",
  },
  {
    id: 2,
    type: "oferuje",
    title: "Mogę pomóc w transporcie mebli",
    author: "Michał K.",
    city: "Kraków",
    category: "Transport",
    description:
      "Mam busa i wolne weekendy. Chętnie pomogę przewieźć meble lub dary dla podopiecznych.",
    time: "5 godz. temu",
  },
  {
    id: 3,
    type: "szukam",
    title: "Pomoc w stworzeniu strony internetowej",
    author: "Stowarzyszenie Razem",
    city: "Gdańsk",
    category: "IT",
    description:
      "Szukamy osoby, która pomoże nam postawić prostą stronę informacyjną o naszych zbiórkach.",
    time: "wczoraj",
  },
  {
    id: 4,
    type: "oferuje",
    title: "Korepetycje z matematyki dla dzieci",
    author: "Anna W.",
    city: "Poznań",
    category: "Edukacja",
    description:
      "Jestem nauczycielką, mogę poprowadzić bezpłatne zajęcia dla dzieci ze szkoły podstawowej.",
    time: "2 dni temu",
  },
  {
    id: 5,
    type: "szukam",
    title: "Potrzebne ręce do porządków w magazynie",
    author: "Bank Żywności",
    city: "Wrocław",
    category: "Prace fizyczne",
    description:
      "Przygotowujemy magazyn przed świąteczną zbiórką. Przyda się każda para rąk w sobotę rano.",
    time: "3 dni temu",
  },
  {
    id: 6,
    type: "oferuje",
    title: "Pomogę w rozliczeniu rocznym organizacji",
    author: "Katarzyna P.",
    city: "Warszawa",
    category: "Księgowość",
    description:
      "Księgowa z 10-letnim doświadczeniem. Pomogę małej fundacji przygotować sprawozdanie finansowe.",
    time: "4 dni temu",
  },
];

export type Organization = {
  slug: string;
  name: string;
  city: string;
  description: string;
  needs: string[];
};

export const ORGANIZATIONS: Organization[] = [
  {
    slug: "fundacja-dobry-start",
    name: "Fundacja Dobry Start",
    city: "Warszawa",
    description:
      "Prowadzimy świetlicę środowiskową dla dzieci i młodzieży. Pomagamy w nauce, organizujemy zajęcia i wsparcie rodzin.",
    needs: ["Hydraulika", "Edukacja"],
  },
  {
    slug: "stowarzyszenie-razem",
    name: "Stowarzyszenie Razem",
    city: "Gdańsk",
    description:
      "Lokalne stowarzyszenie organizujące zbiórki i wsparcie dla sąsiadów w trudnej sytuacji.",
    needs: ["IT"],
  },
  {
    slug: "bank-zywnosci",
    name: "Bank Żywności",
    city: "Wrocław",
    description:
      "Zbieramy i rozdajemy żywność potrzebującym. Co roku przygotowujemy wielką świąteczną zbiórkę.",
    needs: ["Prace fizyczne", "Transport"],
  },
];
