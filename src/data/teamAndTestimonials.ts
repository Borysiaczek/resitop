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
  captionTitle: "Zespół wykonawczy i nadzór inżynieryjny Resitop Polska",
  captionText:
    "Prace wykonujemy wyłącznie własnymi, wyspecjalizowanymi brygadami bez podzlecania kluczowych warstw akrylowych przypadkowym podwykonawcom. Nadzór nad geometrią spadków, wilgotnością płyty i aplikacją żywic sprawują technolodzy z doświadczeniem na obiektach turniejowych.",
  metadata: [
    { label: "Baza operacyjna", value: "Rzeszów / obsługa całej Polski" },
    { label: "Sprzęt aplikacyjny", value: "Szlifierki diamentowe, myjki 250 bar, mierniki CM" },
    { label: "Status zdjęcia", value: "Slot gotowy na autentyczne zdjęcie zespołu (src/data/teamAndTestimonials.ts)" },
  ],
};

/**
 * OPINIE WŁAŚCICIELI KLUBÓW I INWESTORÓW
 * Możesz bezpośrednio edytować poniższe wpisy po uzyskaniu pisemnych autoryzacji.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "op-raszyn",
    author: "Marek Kowalczyk",
    role: "Właściciel obiektu",
    facility: "Klub tenisowy",
    location: "Raszyn",
    system: "Resitop Hard Komfort (Mata 4 mm)",
    quote:
      "Zależało nam na równej nawierzchni o odczuwalnej amortyzacji dla juniorów trenujących po kilka godzin dziennie. Prace na trzech kortach zamknęły się w ustalonym terminie, a odbiór z laserową kontrolą równości przebiegł bez uwag.",
  },
  {
    id: "op-tarnowo",
    author: "Tomasz Zieliński",
    role: "Inwestor prywatny / Dyrektor sportowy",
    facility: "Obiekt halowy",
    location: "Tarnowo Podgórne",
    system: "Hala łukowa + Resitop Hard Standard (ITF)",
    quote:
      "Kompleksowe prowadzenie inwestycji od wytycznych pod płytę betonową, przez konstrukcję hali z drewna klejonego, po certyfikowany system turniejowy. Konkretny kontakt techniczny na każdym etapie budowy.",
  },
  {
    id: "op-podkowa",
    author: "Anna Szymańska",
    role: "Zarządca obiektu",
    facility: "Ośrodek kortów zewnętrznych",
    location: "Podkowa Leśna",
    system: "Resitop Hard Renowacja",
    quote:
      "Po 12 latach na starym korcie pojawiały się spękania i woda stała przy linii końcowej. W pięć dni roboczych wyrównano niecki, zabezpieczono rysy i zmieniono kolor na granat z zielonym wybiegiem.",
  },
  {
    id: "op-materialy",
    author: "Piotr Mazur",
    role: "Kierownik techniczny",
    facility: "OSiR / Dział utrzymania obiektów",
    location: "Rzeszów",
    system: "Materiały i wyposażenie (0 zł min. logistycznego)",
    quote:
      "Możliwość zamówienia dokładnej ilości farby do linii oraz pojedynczych kompletów słupków i siatek bez narzuconego minimum logistycznego bardzo ułatwia bieżące utrzymanie kortów miejskich.",
  },
];
