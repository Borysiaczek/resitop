export type SystemVariantId = "komfort-4mm" | "standard-itf" | "renowacyjny";

export interface SystemLayer {
  id: string;
  order: string;
  name: string;
  shortName: string;
  thickness: string;
  material: string;
  functionDesc: string;
  technicalParams: string;
  consumption: string;
  svgColor: string;
  svgStroke: string;
  patternType?: "concrete" | "rubber" | "solid";
  isTopcoat?: boolean;
  isLinesLayer?: boolean;
}

export interface SystemVariant {
  id: SystemVariantId;
  code: string;
  tabLabel: string;
  fullName: string;
  subtitle: string;
  hasItfCertificate: boolean;
  itfLabel: string;
  itfCategory?: string;
  standardNote: string;
  application: string;
  executionTime: string;
  substrateRequirement: string;
  lastUpdated: string;
  cushioningScore: number;
  cushioningLabel: string;
  speedLabel: string;
  durabilityLabel: string;
  idealFor: string;
  layers: SystemLayer[];
}

/**
 * ZASADA CERTYFIKATU ITF:
 * Oficjalny Certyfikat ITF posiada WYŁĄCZNIE flagowy system "standard-itf" (Resitop Hard Standard).
 * Pozostałe warianty posiadają oznaczenie: "Opracowany zgodnie z wytycznymi ITF / normą EN 14836".
 */
export const SYSTEM_VARIANTS: Record<SystemVariantId, SystemVariant> = {
  "komfort-4mm": {
    id: "komfort-4mm",
    code: "SYS-K04",
    tabLabel: "Komfort (mata 4 mm)",
    fullName: "Resitop Hard Komfort (mata 4 mm)",
    subtitle: "Amortyzowany system wielowarstwowy dla klubów i akademii",
    hasItfCertificate: false,
    itfLabel: "Zgodny z wytycznymi ITF i normą EN 14836",
    standardNote:
      "Chroni stawy podczas wielogodzinnych treningów i zachowuje przewidywalne odbicie piłki.",
    application: "Korty halowe i zewnętrzne, akademie tenisowe",
    executionTime: "8–10 dni roboczych",
    substrateRequirement: "Beton C25/30 lub asfalt, równość ≤ 3 mm / 3 m",
    lastUpdated: "15.03.2026",
    cushioningScore: 88,
    cushioningLabel: "Wysoka (mata 4 mm)",
    speedLabel: "Średnio-wolna",
    durabilityLabel: "8–12 lat",
    idealFor: "Akademie, hale i gracze trenujący codziennie",
    layers: [
      {
        id: "podbudowa",
        order: "01",
        name: "Podbudowa betonowa",
        shortName: "Podbudowa C25/30",
        thickness: "120–150 mm",
        material: "Beton C25/30 zbrojony włóknem lub siatką",
        functionDesc: "Stabilna płyta nośna odpowiadająca za równość i prawidłowy spadek kortu.",
        technicalParams: "Spadek 0,8–1,0%, wilgotność < 4% CM, uszczelnione dylatacje.",
        consumption: "Wg projektu konstrukcyjnego",
        svgColor: "#C5C2B8",
        svgStroke: "#78756C",
        patternType: "concrete",
      },
      {
        id: "klej-systemowy",
        order: "02",
        name: "Klej poliuretanowy PU",
        shortName: "Klej PU",
        thickness: "ok. 0,8 mm",
        material: "Dwuskładnikowy klej poliuretanowy",
        functionDesc: "Trwale łączy matę gumową z zagruntowaną płytą na całej powierzchni.",
        technicalParams: "Przyczepność > 1,5 MPa, pełna odporność na wilgoć.",
        consumption: "0,90–1,10 kg/m²",
        svgColor: "#D6A13C",
        svgStroke: "#8C6314",
        patternType: "solid",
      },
      {
        id: "mata-gumowa",
        order: "03",
        name: "Mata gumowa SBR 4 mm",
        shortName: "Mata gumowa 4 mm",
        thickness: "4,0 mm (opcja 6/8 mm)",
        material: "Granulat gumowy SBR wiązany poliuretanem",
        functionDesc: "Pochłania energię lądowania i odciąża stawy kolanowe oraz kręgosłup.",
        technicalParams: "Gęstość ok. 750 kg/m³, redukcja siły wg EN 14808.",
        consumption: "1,05 m²/m² (rolki 1,25 m)",
        svgColor: "#2C3238",
        svgStroke: "#141619",
        patternType: "rubber",
      },
      {
        id: "resurfacer",
        order: "04",
        name: "2× Resurfacer (podkład)",
        shortName: "2× Resurfacer",
        thickness: "ok. 1,2 mm",
        material: "Żywica akrylowa z kruszywem kwarcowym",
        functionDesc: "Zamyka pory maty i wyrównuje powierzchnię przed warstwą kolorową.",
        technicalParams: "Dwie prostopadłe warstwy nakładane raklem gumowym.",
        consumption: "1,20–1,50 kg/m² łącznie",
        svgColor: "#5C6D80",
        svgStroke: "#2E3A47",
        patternType: "solid",
      },
      {
        id: "premix-ral",
        order: "05",
        name: "2× Premix (kolor RAL)",
        shortName: "2× Premix RAL",
        thickness: "ok. 0,8 mm",
        material: "Antypoślizgowa powłoka akrylowa z pigmentem UV",
        functionDesc: "Nadaje kolor, szorstkość i szybkość gry — odporna na słońce i ścieranie.",
        technicalParams: "Dowolny odcień z palety 200+ RAL oraz białe linie ITF.",
        consumption: "0,70–0,90 kg/m² łącznie",
        svgColor: "#1F3C61",
        svgStroke: "#10243C",
        patternType: "solid",
        isTopcoat: true,
      },
    ],
  },
  "standard-itf": {
    id: "standard-itf",
    code: "SYS-ITF3",
    tabLabel: "Standard (ITF Cat. 3)",
    fullName: "Resitop Hard Standard (ITF Cat. 3)",
    subtitle: "Flagowy system turniejowy z oficjalnym Certyfikatem ITF",
    hasItfCertificate: true,
    itfLabel: "Oficjalny Certyfikat ITF",
    itfCategory: "Category 3 (Medium)",
    standardNote:
      "Klasyczna twarda nawierzchnia turniejowa. Precyzyjny, szybki kozioł piłki i najkrótszy czas budowy.",
    application: "Korty turniejowe PZT/ITF, kluby i korty miejskie",
    executionTime: "5–7 dni roboczych",
    substrateRequirement: "Asfalt AC 8 S lub płyta betonowa C25/30",
    lastUpdated: "15.03.2026",
    cushioningScore: 42,
    cushioningLabel: "Standardowa (twarda)",
    speedLabel: "ITF Cat. 3 — Średnia",
    durabilityLabel: "8–12 lat",
    idealFor: "Obiekty turniejowe, kluby i korty miejskie",
    layers: [
      {
        id: "podbudowa-std",
        order: "01",
        name: "Podbudowa betonowa lub asfaltowa",
        shortName: "Podbudowa płyty",
        thickness: "100–150 mm",
        material: "Asfalt AC 8 S lub beton zacierany C25/30",
        functionDesc: "Sztywna płyta nośna zapewniająca równość i odpływ wody deszczowej.",
        technicalParams: "Spadek 0,8–1,0%, odchyłka ≤ 3 mm pod łatą 3 m.",
        consumption: "Wg projektu podbudowy",
        svgColor: "#C5C2B8",
        svgStroke: "#78756C",
        patternType: "concrete",
      },
      {
        id: "grunt-std",
        order: "02",
        name: "Grunt systemowy (Primer)",
        shortName: "Grunt Primer",
        thickness: "ok. 0,2 mm",
        material: "Dyspersja gruntująca lub grunt epoksydowy",
        functionDesc: "Wzmacnia podłoże i poprawia przyczepność kolejnych warstw akrylowych.",
        technicalParams: "Na asfalcie po min. 14 dniach; na betonie przeciwwilgociowo.",
        consumption: "0,15–0,25 kg/m²",
        svgColor: "#8FA3B8",
        svgStroke: "#4E5F73",
        patternType: "solid",
      },
      {
        id: "resurfacer-std",
        order: "03",
        name: "2× Resurfacer (wyrównanie)",
        shortName: "2× Resurfacer",
        thickness: "ok. 1,0 mm",
        material: "Koncentrat akrylowy z kruszywem 0,1–0,3 mm",
        functionDesc: "Wypełnia mikroubytki płyty i ustawia docelową chropowatość nawierzchni.",
        technicalParams: "Dobór frakcji pod prędkość ITF Category 3 (Medium).",
        consumption: "1,00–1,30 kg/m² łącznie",
        svgColor: "#5C6D80",
        svgStroke: "#2E3A47",
        patternType: "solid",
      },
      {
        id: "premix-std",
        order: "04",
        name: "2× Premix (kolor RAL)",
        shortName: "2× Premix RAL",
        thickness: "ok. 0,8 mm",
        material: "Certyfikowana powłoka Resitop Hard UV",
        functionDesc: "Wytrzymała, antypoślizgowa warstwa turniejowa w dowolnym kolorze RAL.",
        technicalParams: "Pełna stabilność koloru na słońcu i przy cyklach mrozowych.",
        consumption: "0,70–0,90 kg/m² łącznie",
        svgColor: "#1F3C61",
        svgStroke: "#10243C",
        patternType: "solid",
        isTopcoat: true,
      },
      {
        id: "linie-std",
        order: "05",
        name: "Linie turniejowe",
        shortName: "Linie 50 mm",
        thickness: "ok. 0,2 mm",
        material: "Farba akrylowa do linii sportowych",
        functionDesc: "Precyzyjne, ostre linie gry zgodne z wymiarami ITF.",
        technicalParams: "Maskowanie taśmą i uszczelniaczem krawędziowym.",
        consumption: "ok. 12 kg / kort",
        svgColor: "#F4F3EE",
        svgStroke: "#141619",
        patternType: "solid",
        isLinesLayer: true,
      },
    ],
  },
  renowacyjny: {
    id: "renowacyjny",
    code: "SYS-REN",
    tabLabel: "Renowacja kortu",
    fullName: "Resitop Hard Renowacja",
    subtitle: "Odświeżenie zużytej płyty, naprawa rys i nowy kolor RAL",
    hasItfCertificate: false,
    itfLabel: "Zgodny z wytycznymi ITF i normą EN 14836",
    standardNote:
      "Ekonomiczne odnowienie kortu bez zrywania starego asfaltu lub betonu. Usuwa kałuże i spękania.",
    application: "Korty po min. 5 latach gry, zmiana koloru",
    executionTime: "4–6 dni roboczych",
    substrateRequirement: "Stabilna stara płyta bez dużych zapadlisk",
    lastUpdated: "15.03.2026",
    cushioningScore: 52,
    cushioningLabel: "Zależy od podłoża",
    speedLabel: "Regulowana (Medium)",
    durabilityLabel: "5–8 lat",
    idealFor: "Modernizacja kortów klubowych i gminnych",
    layers: [
      {
        id: "oczyszczenie",
        order: "01",
        name: "Mycie 250 bar i szlifowanie",
        shortName: "Mycie i szlif",
        thickness: "przygotowanie",
        material: "Woda pod ciśnieniem 250 bar + tarcze diamentowe",
        functionDesc: "Usuwa mech, kredowanie i luźne fragmenty starej farby.",
        technicalParams: "Kontrola przyczepności przed nałożeniem nowych warstw.",
        consumption: "Prace mechaniczne",
        svgColor: "#A8A59D",
        svgStroke: "#5E5B54",
        patternType: "concrete",
      },
      {
        id: "naprawa-spekan",
        order: "02",
        name: "Naprawa spękań i zagłębień",
        shortName: "Naprawa rys",
        thickness: "2–5 mm miejscowo",
        material: "Elastyczna masa akrylowo-kwarcowa i taśma",
        functionDesc: "Trwale zamyka rysy termiczne i likwiduje miejsca, gdzie stoi woda.",
        technicalParams: "Cel: brak kałuż po 20 min od opadu (spadek > 0,8%).",
        consumption: "Wg obmiaru rys i niecek",
        svgColor: "#B84A27",
        svgStroke: "#7A2D15",
        patternType: "solid",
      },
      {
        id: "resurfacer-ren",
        order: "03",
        name: "1–2× Resurfacer (wyrównanie)",
        shortName: "1–2× Resurfacer",
        thickness: "0,8–1,2 mm",
        material: "Żywica wyrównująca z kwarcem",
        functionDesc: "Ujednolica strukturę i chłonność naprawionej płyty.",
        technicalParams: "Most sczepny pod nowe warstwy kolorystyczne.",
        consumption: "0,80–1,30 kg/m²",
        svgColor: "#5C6D80",
        svgStroke: "#2E3A47",
        patternType: "solid",
      },
      {
        id: "premix-ren",
        order: "04",
        name: "2× Premix w nowym kolorze",
        shortName: "2× Premix RAL",
        thickness: "ok. 0,8 mm",
        material: "Resitop Premix UV + nowe linie turniejowe",
        functionDesc: "Przywraca antypoślizgowość i zmienia wygląd całego obiektu.",
        technicalParams: "Wyrazisty kontrast białych linii 50 mm na nowym kolorze.",
        consumption: "0,75–0,90 kg/m²",
        svgColor: "#214D39",
        svgStroke: "#112D20",
        patternType: "solid",
        isTopcoat: true,
      },
    ],
  },
};

export const ADDITIONAL_SURFACES = [
  {
    code: "SURF-PADEL",
    name: "Trawa teksturowana do padla",
    standard: "Zgodna z wytycznymi FIP / ITF i EN 14836",
    spec: "Włókno 10–12 mm z zasypem z drobnego piasku kwarcowego 0,3–0,8 mm.",
  },
  {
    code: "SURF-EPDM",
    name: "Nawierzchnia poliuretanowa EPDM",
    standard: "Zgodna z wytycznymi ITF i EN 14836",
    spec: "Boiska wielofunkcyjne i bieżnie. Warstwa SBR + kolorowy natrysk EPDM.",
  },
  {
    code: "SURF-MOD",
    name: "Sztuczna trawa wielofunkcyjna",
    standard: "Zgodna z wytycznymi ITF i EN 14836",
    spec: "Korty i boiska szkolne z liniami wklejanymi systemowo.",
  },
];
