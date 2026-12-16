export interface CaseStudy {
  id: string;
  clubName: string;
  location: string;
  year: string;
  category: "nawierzchnie" | "padel" | "hale" | "renowacje";
  categoryLabel: string;
  systemUsed: string;
  hasItfCertificate: boolean;
  ralColors: string;
  scope: string;
  technicalNote: string;
  area: string;
  duration: string;
  image: string;
  imageAlt: string;
}

export interface VideoSlot {
  id: string;
  title: string;
  location: string;
  durationLabel: string;
  description: string;
  // Wklej ścieżkę MP4 (np. "/videos/raszyn-aplikacja.mp4"), gdy materiał będzie gotowy
  videoUrl: string | null;
  posterImage: string;
  posterAlt: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "ace-tennis-raszyn",
    clubName: "Ace Tennis Raszyn",
    location: "Raszyn, woj. mazowieckie",
    year: "2025",
    category: "nawierzchnie",
    categoryLabel: "Korty halowe",
    systemUsed: "Resitop Hard Komfort (Mata 4 mm)",
    hasItfCertificate: false,
    ralColors: "Pole: RAL 5015 | Wybieg: RAL 5013 | Linie: RAL 9016",
    scope:
      "Wykonanie nawierzchni akrylowych na matach amortyzujących 4 mm w obiekcie halowym oraz wyposażenie w tła kortowe i słupki turniejowe.",
    technicalNote:
      "Podbudowa betonowa zacierana mechanicznie, grunt epoksydowy przeciwwilgociowy, mata 4 mm klejona systemem PU oraz 4 warstwy akrylowe.",
    area: "2 010 m2 (3 korty)",
    duration: "14 dni roboczych łącznie",
    image: "/images/case-raszyn.jpg",
    imageAlt:
      "Halowy kort tenisowy w klubie Ace Tennis Raszyn z nawierzchnią Resitop Hard w kolorach Melbourne Blue i ciemnogranatowymi tłami",
  },
  {
    id: "warszawa-padel-club",
    clubName: "Ośrodek Sportowy Mokotów",
    location: "Warszawa, woj. mazowieckie",
    year: "2026",
    category: "padel",
    categoryLabel: "Klatki do padla",
    systemUsed: "Klatka Padel Panoramic + trawa teksturowana",
    hasItfCertificate: false,
    ralColors: "Konstrukcja: RAL 7016 | Nawierzchnia: Niebieski Padel",
    scope:
      "Dostawa i montaż dwóch klatek padlowych na płycie żelbetowej, szkło hartowane 12 mm, zintegrowane słupy LED 300 lux oraz zasyp kwarcowy.",
    technicalNote:
      "Kotwienie chemiczne stóp słupów do wieńca żelbetowego, zabezpieczenie antykorozyjne ocynk ogniowy + lakier proszkowy.",
    area: "400 m2 (2 klatki 20 × 10 m)",
    duration: "9 dni roboczych",
    image: "/images/case-padel.jpg",
    imageAlt:
      "Zewnętrzne klatki do padla w Warszawie ze stalową konstrukcją w kolorze antracytowym RAL 7016, szkłem hartowanym i niebieską trawą",
  },
  {
    id: "tarnowo-podgorne",
    clubName: "Centrum Tenisowe Tarnowo Podgórne",
    location: "Tarnowo Podgórne, woj. wielkopolskie",
    year: "2025",
    category: "hale",
    categoryLabel: "Hala łukowa + korty",
    systemUsed: "Hala łukowa BSH + Resitop Hard Standard (ITF Cat. 3)",
    hasItfCertificate: true,
    ralColors: "Pole: RAL 5002 | Wybieg: RAL 6005 | Linie: RAL 9016",
    scope:
      "Budowa dwukortowej hali łukowej z drewna klejonego BSH, podwójna membrana PVC, oświetlenie liniowe LED oraz aplikacja flagowego systemu z certyfikatem ITF.",
    technicalNote:
      "Jedyny wariant z oficjalnym certyfikatem ITF Category 3 (Medium). Równość płyty poniżej 2 mm na łacie 3 m.",
    area: "1 340 m2 (2 korty pod halą)",
    duration: "7 tygodni (hala + nawierzchnie)",
    image: "/images/case-hall.jpg",
    imageAlt:
      "Wnętrze dwukortowej hali łukowej w Tarnowie Podgórnym z dźwigarami z drewna klejonego BSH i kortami akrylowymi",
  },
  {
    id: "rzeszow-podwislocze",
    clubName: "Korty Miejskie Rzeszów",
    location: "Rzeszów, woj. podkarpackie",
    year: "2026",
    category: "nawierzchnie",
    categoryLabel: "Korty zewnętrzne",
    systemUsed: "Resitop Hard Standard (ITF Cat. 3)",
    hasItfCertificate: true,
    ralColors: "Pole: RAL 8004 (Ceglany Akryl) | Wybieg: RAL 6005 | Linie: RAL 9016",
    scope:
      "Wykonanie zewnętrznych kortów twardych w kolorystyce Ceglanego Akrylu z zielonym wybiegiem oraz dostawa słupków i siatek turniejowych.",
    technicalNote:
      "Aplikacja na świeżej płycie asfaltowej AC 8 S po okresie odgazowania. Odporność powłoki na promieniowanie UV i cykle mrozowe.",
    area: "1 340 m2 (2 korty)",
    duration: "8 dni roboczych",
    image: "/images/case-terracotta.jpg",
    imageAlt:
      "Zewnętrzny kort akrylowy w Rzeszowie w kolorze ceglanej terakoty RAL 8004 z zielonym wybiegiem RAL 6005",
  },
  {
    id: "podkowa-lesna",
    clubName: "Klub Tenisowy Podkowa Leśna",
    location: "Podkowa Leśna, woj. mazowieckie",
    year: "2025",
    category: "renowacje",
    categoryLabel: "Renowacja i naprawa",
    systemUsed: "Resitop Hard Renowacja",
    hasItfCertificate: false,
    ralColors: "Pole: RAL 5013 | Wybieg: RAL 6005 | Linie: RAL 9016",
    scope:
      "Kompleksowa regeneracja 12-letniego kortu asfaltowego: mycie 250 bar, frezowanie i mostkowanie rys termicznych, niwelacja niecek oraz nowe powłoki.",
    technicalNote:
      "Zmiana koloru z wyblakłej zieleni na granat/zieleń. Usunięto 4 zastoiska wodne w strefie linii końcowej.",
    area: "670 m2 (1 kort)",
    duration: "5 dni roboczych",
    image: "/images/renovation-after.jpg",
    imageAlt:
      "Kort tenisowy w Podkowie Leśnej po renowacji systemem Resitop Hard z granatowym polem gry i zielonym wybiegiem",
  },
  {
    id: "goscino-hala",
    clubName: "Kompleks Sportowy Gościno",
    location: "Gościno, woj. zachodniopomorskie",
    year: "2024",
    category: "nawierzchnie",
    categoryLabel: "Obiekt wielofunkcyjny",
    systemUsed: "Resitop Hard Komfort (Mata 4 mm)",
    hasItfCertificate: false,
    ralColors: "Pole: RAL 5013 | Wybieg: RAL 7016 | Linie: RAL 9016",
    scope:
      "Aplikacja nawierzchni akrylowej amortyzowanej w obiekcie sportowym o podwyższonej intensywności treningowej.",
    technicalNote:
      "System z matą gumową 4 mm klejoną PU, opracowany zgodnie z wytycznymi ITF i normą EN 14836.",
    area: "670 m2 (1 kort)",
    duration: "8 dni roboczych",
    image: "/images/hero-court.jpg",
    imageAlt:
      "Kort tenisowy w Gościnie wykonany w systemie Resitop Hard Komfort z granatowym polem gry",
  },
];

export const RENOVATION_COMPARISON = {
  location: "Podkowa Leśna / Obiekt klubowy",
  system: "Resitop Hard Renowacja (5 dni roboczych)",
  beforeImage: "/images/renovation-before.jpg",
  beforeAlt:
    "Stan nawierzchni przed renowacją: wyblakły akryl, liczne spękania termiczne i starte linie gry",
  afterImage: "/images/renovation-after.jpg",
  afterAlt:
    "Stan nawierzchni po renowacji systemem Resitop: wypełnione spękania, jednolity granat i ostre białe linie",
  summary:
    "Zakres prac obejmował mycie wysokociśnieniowe 250 bar, frezowanie rys, wypełnienie ubytków masą naprawczą oraz aplikację 2 warstw Resurfacer i 2 warstw Premix RAL.",
};

/**
 * KONFIGURACJA SLOTÓW WIDEO Z REALIZACJI
 * Aby uruchomić materiał wideo, podaj ścieżkę pliku MP4 w polu `videoUrl`.
 */
export const VIDEO_SLOTS: VideoSlot[] = [
  {
    id: "vid-aplikacja-resurfacer",
    title: "Aplikacja warstw Resurfacer i Premix raklem gumowym",
    location: "Ace Tennis Raszyn",
    durationLabel: "00:45 (slot MP4)",
    description:
      "Dokumentacja procesu nakładania żywic akrylowych na matę gumową 4 mm oraz wyznaczania linii turniejowych.",
    videoUrl: null,
    posterImage: "/images/case-raszyn.jpg",
    posterAlt: "Kadr z aplikacji nawierzchni akrylowej w Ace Tennis Raszyn",
  },
  {
    id: "vid-montaz-padel",
    title: "Montaż konstrukcji stalowej i szkła hartowanego klatki padla",
    location: "Warszawa",
    durationLabel: "01:10 (slot MP4)",
    description:
      "Skrót z montażu konstrukcji ocynkowanej RAL 7016, osadzania tafli szklanych 12 mm i szczotkowania trawy.",
    videoUrl: null,
    posterImage: "/images/case-padel.jpg",
    posterAlt: "Kadr z budowy klatki do padla w Warszawie",
  },
];
