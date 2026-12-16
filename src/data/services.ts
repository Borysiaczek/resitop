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
    title: "Nawierzchnie sportowe i systemy Resitop Hard",
    shortTitle: "Nawierzchnie sportowe",
    lead: "Flagowe nawierzchnie akrylowe twarde i amortyzowane na podbudowach betonowych oraz asfaltowych.",
    summary:
      "Wykonujemy kompletne nawierzchnie tenisowe, boiska wielofunkcyjne, nawierzchnie poliuretanowe EPDM oraz trawy syntetyczne. Nasz flagowy system Resitop Hard Standard posiada oficjalny Certyfikat ITF Category 3.",
    highlights: [
      "Resitop Hard Standard z oficjalnym Certyfikatem ITF Category 3",
      "Resitop Hard Komfort z matą gumową 4 mm (lub 6–8 mm)",
      "Czas aplikacji na 1 korcie do 10 dni roboczych",
      "Dowolna konfiguracja z pełnej palety 200+ kolorów RAL",
    ],
    specs: [
      { label: "Flagowy system ITF", value: "Resitop Hard Standard (ITF Cat. 3)" },
      { label: "Wariant amortyzowany", value: "Mata gumowa min. 4 mm + 2× Resurfacer + 2× Premix" },
      { label: "Czas wykonania (1 kort)", value: "5 do 10 dni roboczych" },
      { label: "Wymagana równość podłoża", value: "≤ 3 mm pod łatą 3 m, spadek 0,8–1,0%" },
    ],
    itfStatus:
      "Oficjalny Certyfikat ITF dotyczy systemu Resitop Hard Standard; pozostałe systemy są opracowane zgodnie z wytycznymi ITF / normą EN 14836.",
    seoTitle: "Nawierzchnie sportowe i korty akrylowe Resitop Hard",
    seoDescription:
      "Wykonawstwo nawierzchni tenisowych Resitop Hard (Certyfikat ITF), systemów z matą gumową 4 mm, boisk EPDM i traw syntetycznych w całej Polsce.",
  },
  {
    slug: "padel",
    href: "/oferta/padel",
    code: "OF-02",
    title: "Klatki i boiska do padla pod klucz",
    shortTitle: "Klatki i boiska do padla",
    lead: "Stalowe konstrukcje ocynkowane, szkło hartowane 10–12 mm oraz dedykowane nawierzchnie do padla.",
    summary:
      "Realizujemy pełnowymiarowe korty do padla (20 m × 10 m) w wariantach Standard oraz Panoramicznych. Zapewniamy przygotowanie fundamentów, montaż konstrukcji stalowej malowanej proszkowo, przeszklenia, oświetlenie LED i trawę teksturowaną.",
    highlights: [
      "Wymiary turniejowe 20 × 10 m zgodne z wytycznymi FIP",
      "Stal ocynkowana ogniowo malowana w dowolnym kolorze RAL",
      "Szkło hartowane 10 mm lub 12 mm (wariant panoramiczny)",
      "Zintegrowane maszty oświetleniowe LED 200–300 lux",
    ],
    specs: [
      { label: "Wymiary pola gry", value: "20,00 m × 10,00 m" },
      { label: "Zabezpieczenie antykorozyjne", value: "Ocynk ogniowy + lakier proszkowy RAL" },
      { label: "Przeszklenia", value: "Szkło hartowane 10 mm / 12 mm wg EN 12150" },
      { label: "Nawierzchnia", value: "Trawa teksturowana lub monofilamentowa 10–12 mm" },
    ],
    itfStatus: "Konstrukcja i nawierzchnia opracowane zgodnie z wytycznymi FIP / ITF i normą EN 14836.",
    seoTitle: "Budowa kortów i klatek do padla pod klucz",
    seoDescription:
      "Kompleksowa budowa kortów do padla w Polsce: klatki ze stali ocynkowanej, szkło hartowane 10-12 mm, trawa teksturowana i oświetlenie LED.",
  },
  {
    slug: "hale-lukowe",
    href: "/oferta/hale-lukowe",
    code: "OF-03",
    title: "Hale łukowe tenisowe i hale do padla",
    shortTitle: "Hale łukowe i obiekty kryte",
    lead: "Całoroczne obiekty sportowe oparte na dźwigarach z drewna klejonego BSH lub profilach stalowych.",
    summary:
      "Projektujemy i wznosimy hale łukowe mieszczące od 1 do 4 kortów tenisowych oraz zadaszenia nad klatkami do padla. Konstrukcje łączą niskie koszty ogrzewania (podwójna membrana z poduszką powietrzną) z bardzo dobrą akustyką i naturalnym doświetleniem.",
    highlights: [
      "Dźwigary z drewna klejonego warstwowo BSH lub stali",
      "Podwójna membrana PVC termoizolacyjna o wysokiej przepuszczalności światła",
      "Rozsuwane ściany boczne umożliwiające grę na otwartym powietrzu latem",
      "Integracja z systemami grzewczymi i oświetleniem liniowym LED",
    ],
    specs: [
      { label: "Konstrukcja nośna", value: "Drewno klejone BSH kl. GL24h lub stal S355" },
      { label: "Poszycie dachowe", value: "Podwójna membrana PVC z poduszką termiczną" },
      { label: "Wysokość w kalenicy", value: "min. 9,0 m – 11,5 m (wg wymogów turniejowych)" },
      { label: "Konfiguracje", value: "1, 2, 3 lub 4 korty tenisowe / 2–4 korty padlowe" },
    ],
    itfStatus: "Parametry świetlne i skrajnia wysokościowa zgodne z wytycznymi ITF dla obiektów halowych.",
    seoTitle: "Hale łukowe tenisowe i zadaszenia kortów do padla",
    seoDescription:
      "Całoroczne hale łukowe na korty tenisowe i do padla. Dźwigary z drewna klejonego BSH, podwójna membrana PVC, oświetlenie LED i podbudowa.",
  },
  {
    slug: "renowacje",
    href: "/oferta/renowacje",
    code: "OF-04",
    title: "Renowacje, naprawy spękań i serwis kortów",
    shortTitle: "Renowacje i serwis kortów",
    lead: "Przywrócenie fabrycznych parametrów nawierzchni, likwidacja spękań oraz zmiana koloru w palecie RAL.",
    summary:
      "Zamiast kosztownej wymiany całej płyty wykonujemy profesjonalną regenerację istniejących kortów akrylowych, asfaltowych i betonowych. Zamykamy rysy termiczne, niwelujemy zagłębienia tworzące zastoiska wody i nakładamy nowe warstwy Resurfacer oraz Premix.",
    highlights: [
      "Mycie wysokociśnieniowe 250 bar i szlifowanie diamentowe podłoża",
      "Mostkowanie rys i naprawa spękań elastycznymi masami akrylowymi",
      "Możliwość całkowitej zmiany koloru pola gry i wybiegu",
      "Odtworzenie linii turniejowych oraz serwis akcesoriów kortowych",
    ],
    specs: [
      { label: "Czas renowacji (1 kort)", value: "4 do 6 dni roboczych" },
      { label: "Technologia spękań", value: "Frezowanie + gruntowanie + masa naprawcza + taśma" },
      { label: "Nowe powłoki", value: "1–2× Resurfacer + 2× Premix RAL + linie" },
      { label: "Przeglądy okresowe", value: "Wiosenny i posezonowy serwis nawierzchni" },
    ],
    itfStatus: "Technologia naprawcza opracowana zgodnie z wytycznymi ITF / normą EN 14836.",
    seoTitle: "Renowacja, naprawa spękań i malowanie kortów tenisowych",
    seoDescription:
      "Profesjonalna renowacja kortów tenisowych i boisk: naprawa spękań, usuwanie zastoisk wody, zmiana koloru RAL i malowanie linii w 4-6 dni roboczych.",
  },
  {
    slug: "materialy",
    href: "/oferta/materialy",
    code: "OF-05",
    title: "Materiały do nawierzchni i wyposażenie kortów",
    shortTitle: "Materiały i wyposażenie",
    lead: "Bezpośrednia sprzedaż żywic akrylowych, mas naprawczych i kompletnego osprzętu kortowego z 0 zł minimum logistycznego.",
    summary:
      "Zaopatrujemy kluby, samorządy oraz ekipy wykonawcze w oryginalne komponenty Resitop: żywice Resurfacer i Premix w dowolnym kolorze RAL, kleje PU, maty gumowe oraz certyfikowane wyposażenie kortowe (słupki, siatki, ławki, tła kortowe).",
    highlights: [
      "0 zł minimum logistycznego: wysyłamy już od 1 wiadra lub elementu",
      "Wsparcie technologiczne i karty aplikacji dla własnych ekip klubowych",
      "Słupki aluminiowe i stalowe z mechanizmem ślimakowym",
      "Siatki turniejowe, blendy wiatrowe, ławki sędziowskie i zawieszenia",
    ],
    specs: [
      { label: "Minimum logistyczne", value: "0 zł (brak minimalnej wartości zamówienia)" },
      { label: "Konfekcja żywic", value: "Pojemniki 15 kg / 30 kg / 50 kg" },
      { label: "Czas wysyłki", value: "24–48h dla kolorów standardowych, 72h dla RAL" },
      { label: "Wyposażenie", value: "Słupki, siatki, taśmy centralne, tła, szczotki, ściągacze" },
    ],
    itfStatus: "Materiały i osprzęt opracowane zgodnie z wytycznymi ITF / normą EN 14836.",
    seoTitle: "Materiały do nawierzchni akrylowych i wyposażenie kortów",
    seoDescription:
      "Sprzedaż żywic akrylowych Resurfacer i Premix RAL, mat gumowych, słupków, siatek i akcesoriów tenisowych. Brak minimum logistycznego (0 zł).",
  },
];

export function getServiceBySlug(slug: string): ServicePillar | undefined {
  return SERVICE_PILLARS.find((s) => s.slug === slug);
}
