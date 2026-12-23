export interface ServicePillar {
  slug: string;
  href: string;
  code: string;
  title: string;
  shortTitle: string;
  lead: string;
  summary: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  itfStatus: string;
  seoTitle: string;
  seoDescription: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "nawierzchnie",
    href: "/oferta/nawierzchnie",
    code: "OF-01",
    title: "Nawierzchnie sportowe Resitop Hard",
    shortTitle: "Nawierzchnie sportowe",
    lead: "Akrylowe korty twarde i amortyzowane (Certyfikat ITF Cat. 3).",
    summary:
      "Korty tenisowe, boiska wielofunkcyjne, EPDM i trawy syntetyczne. Flagowy system Resitop Hard Standard posiada oficjalny Certyfikat ITF Category 3.",
    highlights: [
      "Certyfikat ITF Cat. 3 (Standard) lub mata 4 mm (Komfort)",
      "Realizacja 1 kortu: 5–10 dni roboczych",
      "Dowolna konfiguracja z palety 200+ RAL",
    ],
    specs: [
      { label: "Flagowy system ITF", value: "Resitop Hard Standard (ITF Cat. 3)" },
      { label: "Wariant amortyzowany", value: "Mata gumowa min. 4 mm + 2× Resurfacer + 2× Premix" },
      { label: "Czas wykonania (1 kort)", value: "5 do 10 dni roboczych" },
      { label: "Wymagana równość podłoża", value: "≤ 3 mm pod łatą 3 m, spadek 0,8–1,0%" },
    ],
    itfStatus:
      "Oficjalny Certyfikat ITF dotyczy systemu Resitop Hard Standard; pozostałe systemy spełniają wytyczne ITF / EN 14836.",
    seoTitle: "Nawierzchnie sportowe i korty akrylowe Resitop Hard",
    seoDescription:
      "Wykonawstwo nawierzchni tenisowych Resitop Hard (Certyfikat ITF), systemów z matą gumową 4 mm, boisk EPDM i traw syntetycznych w całej Polsce.",
  },
  {
    slug: "padel",
    href: "/oferta/padel",
    code: "OF-02",
    title: "Klatki i boiska do padla pod klucz",
    shortTitle: "Klatki do padla",
    lead: "Stal ocynkowana, szkło hartowane 10–12 mm i trawa teksturowana.",
    summary:
      "Pełnowymiarowe korty do padla (20 × 10 m) Standard oraz Panoramic. Konstrukcja stalowa RAL, przeszklenia, oświetlenie LED i zasyp kwarcowy.",
    highlights: [
      "Wymiary turniejowe 20 × 10 m (FIP)",
      "Szkło hartowane 10–12 mm (wariant panoramiczny)",
      "Zintegrowane maszty LED 200–300 lux",
    ],
    specs: [
      { label: "Wymiary pola gry", value: "20,00 m × 10,00 m" },
      { label: "Zabezpieczenie antykorozyjne", value: "Ocynk ogniowy + lakier proszkowy RAL" },
      { label: "Przeszklenia", value: "Szkło hartowane 10 mm / 12 mm wg EN 12150" },
      { label: "Nawierzchnia", value: "Trawa teksturowana lub monofilamentowa 10–12 mm" },
    ],
    itfStatus: "Konstrukcja i nawierzchnia zgodne z wytycznymi FIP / ITF i normą EN 14836.",
    seoTitle: "Budowa kortów i klatek do padla pod klucz",
    seoDescription:
      "Kompleksowa budowa kortów do padla w Polsce: klatki ze stali ocynkowanej, szkło hartowane 10-12 mm, trawa teksturowana i oświetlenie LED.",
  },
  {
    slug: "hale-lukowe",
    href: "/oferta/hale-lukowe",
    code: "OF-03",
    title: "Hale łukowe tenisowe i padlowe",
    shortTitle: "Hale łukowe",
    lead: "Całoroczne obiekty na dźwigarach z drewna klejonego BSH lub stali.",
    summary:
      "Hale łukowe na 1–4 korty tenisowe lub 2–4 klatki do padla. Podwójna membrana PVC zmniejsza koszty ogrzewania i dobrze doświetla obiekt.",
    highlights: [
      "Drewno klejone BSH lub stal S355",
      "Podwójna membrana PVC z poduszką termiczną",
      "Rozsuwane boki i oświetlenie liniowe LED",
    ],
    specs: [
      { label: "Konstrukcja nośna", value: "Drewno klejone BSH kl. GL24h lub stal S355" },
      { label: "Poszycie dachowe", value: "Podwójna membrana PVC z poduszką termiczną" },
      { label: "Wysokość w kalenicy", value: "min. 9,0 m – 11,5 m (wg wymogów turniejowych)" },
      { label: "Konfiguracje", value: "1, 2, 3 lub 4 korty tenisowe / 2–4 korty padlowe" },
    ],
    itfStatus: "Parametry świetlne i skrajnia zgodne z wytycznymi ITF dla hal.",
    seoTitle: "Hale łukowe tenisowe i zadaszenia kortów do padla",
    seoDescription:
      "Całoroczne hale łukowe na korty tenisowe i do padla. Dźwigary z drewna klejonego BSH, podwójna membrana PVC, oświetlenie LED i podbudowa.",
  },
  {
    slug: "renowacje",
    href: "/oferta/renowacje",
    code: "OF-04",
    title: "Renowacje i naprawy spękań",
    shortTitle: "Renowacje kortów",
    lead: "Naprawa rys, likwidacja zastoisk i zmiana koloru RAL w 4–6 dni.",
    summary:
      "Regeneracja starych kortów akrylowych, asfaltowych i betonowych bez zrywania płyty. Mycie 250 bar, mostkowanie rys i nowe powłoki Premix.",
    highlights: [
      "Mycie 250 bar i szlifowanie diamentowe",
      "Mostkowanie rys i niwelacja niecek",
      "Zmiana koloru z palety 200+ RAL",
    ],
    specs: [
      { label: "Czas renowacji (1 kort)", value: "4 do 6 dni roboczych" },
      { label: "Technologia spękań", value: "Frezowanie + gruntowanie + masa naprawcza + taśma" },
      { label: "Nowe powłoki", value: "1–2× Resurfacer + 2× Premix RAL + linie" },
      { label: "Przeglądy okresowe", value: "Wiosenny i posezonowy serwis nawierzchni" },
    ],
    itfStatus: "Technologia naprawcza zgodna z wytycznymi ITF / normą EN 14836.",
    seoTitle: "Renowacja, naprawa spękań i malowanie kortów tenisowych",
    seoDescription:
      "Profesjonalna renowacja kortów tenisowych i boisk: naprawa spękań, usuwanie zastoisk wody, zmiana koloru RAL i malowanie linii w 4-6 dni roboczych.",
  },
  {
    slug: "materialy",
    href: "/oferta/materialy",
    code: "OF-05",
    title: "Materiały i wyposażenie kortów",
    shortTitle: "Materiały i sprzęt",
    lead: "Żywice akrylowe, farby RAL i sprzęt kortowy — 0 zł min. logistycznego.",
    summary:
      "Bezpośrednia dystrybucja Resurfacer, Premix RAL, mat gumowych, klejów PU oraz słupków, siatek, ławek i teł kortowych. Wysyłka od 1 sztuki.",
    highlights: [
      "0 zł minimum logistycznego",
      "Wysyłka w 24–72h w całej Polsce",
      "Słupki, siatki, blendy, ławki i narzędzia",
    ],
    specs: [
      { label: "Minimum logistyczne", value: "0 zł (brak minimalnej wartości zamówienia)" },
      { label: "Konfekcja żywic", value: "Pojemniki 15 kg / 30 kg / 50 kg" },
      { label: "Czas wysyłki", value: "24–48h dla kolorów standardowych, 72h dla RAL" },
      { label: "Wyposażenie", value: "Słupki, siatki, taśmy centralne, tła, szczotki, ściągacze" },
    ],
    itfStatus: "Materiały i osprzęt zgodne z wytycznymi ITF / normą EN 14836.",
    seoTitle: "Materiały do nawierzchni akrylowych i wyposażenie kortów",
    seoDescription:
      "Sprzedaż żywic akrylowych Resurfacer i Premix RAL, mat gumowych, słupków, siatek i akcesoriów tenisowych. Brak minimum logistycznego (0 zł).",
  },
];

export function getServiceBySlug(slug: string): ServicePillar | undefined {
  return SERVICE_PILLARS.find((s) => s.slug === slug);
}
