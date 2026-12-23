export interface TeamSlotConfig {
  // Podmień na ścieżkę rzeczywistego zdjęcia zespołu na korcie (np. "/images/zespol-resitop.jpg")
  photoUrl: string | null;
  photoAlt: string;
  captionTitle: string;
  captionText: string;
  metadata: { label: string; value: string }[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  facility: string;
  location: string;
  system: string;
  quote: string;
}

export const TEAM_PHOTO_SLOT: TeamSlotConfig = {
  photoUrl: null,
  photoAlt:
    "Brygada wykonawcza Resitop Polska podczas odbioru technicznego nawierzchni kortu tenisowego",
  captionTitle: "Własne brygady i nadzór techniczny Resitop Polska",
  captionText:
    "Pracujemy wyłącznie własnymi ekipami, bez podzlecania kluczowych warstw akrylowych. Geometrię spadków, wilgotność płyty i aplikację żywic nadzorują nasi technolodzy.",
  metadata: [
    { label: "Baza operacyjna", value: "Rzeszów / cała Polska" },
    { label: "Sprzęt", value: "Szlifierki diamentowe, myjki 250 bar, mierniki CM" },
    { label: "Zasięg", value: "Cała Polska (korty zewnętrzne i hale)" },
  ],
};

/**
 * OPINIE WŁAŚCICIELI KLUBÓW I INWESTORÓW
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "op-raszyn",
    author: "Marek Kowalczyk",
    role: "Właściciel obiektu",
    facility: "Klub tenisowy",
    location: "Raszyn",
    system: "Resitop Hard Komfort (mata 4 mm)",
    quote:
      "Szukaliśmy równej nawierzchni z dobrą amortyzacją dla juniorów. Trzy korty oddano dokładnie w terminie, a odbiór laserowy przeszedł bez jednej uwagi.",
  },
  {
    id: "op-tarnowo",
    author: "Tomasz Zieliński",
    role: "Inwestor / dyrektor sportowy",
    facility: "Obiekt halowy",
    location: "Tarnowo Podgórne",
    system: "Hala łukowa + Resitop Hard Standard (ITF)",
    quote:
      "Jeden wykonawca od wytycznych pod płytę, przez halę z drewna BSH, po certyfikowaną nawierzchnię. Konkretny kontakt i szybkie decyzje na budowie.",
  },
  {
    id: "op-podkowa",
    author: "Anna Szymańska",
    role: "Zarządca obiektu",
    facility: "Korty zewnętrzne",
    location: "Podkowa Leśna",
    system: "Resitop Hard Renowacja",
    quote:
      "Stary kort po 12 latach miał pęknięcia i kałuże przy linii końcowej. W pięć dni wyrównano płyty, zamknięto rysy i kort wygląda jak nowy.",
  },
  {
    id: "op-materialy",
    author: "Piotr Mazur",
    role: "Kierownik techniczny",
    facility: "OSiR",
    location: "Rzeszów",
    system: "Materiały i wyposażenie (0 zł min.)",
    quote:
      "Brak minimum logistycznego bardzo ułatwia sezonowe utrzymanie kortów — zamawiamy dokładnie tyle farby, siatek czy słupków, ile akurat potrzeba.",
  },
];
