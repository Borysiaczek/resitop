export type SystemVariantId = "komfort-4mm" | "standard-itf" | "renowacyjny";

export interface SystemLayer {
  id: string;
  order: string;
  name: string;
  thickness: string;
  material: string;
  functionDesc: string;
  technicalParams: string;
  consumption: string;
  svgColor: string;
  svgStroke: string;
  patternType?: "concrete" | "rubber" | "solid";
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
    tabLabel: "System z matą 4 mm (Komfort)",
    fullName: "Resitop Hard Komfort (Mata 4 mm)",
    subtitle: "Wielowarstwowy system amortyzowany na podbudowie betonowej",
    hasItfCertificate: false,
    itfLabel: "Opracowany zgodnie z wytycznymi ITF / normą EN 14836",
    standardNote:
      "System o podwyższonej amortyzacji przeznaczony do akademii tenisowych, hal i klubów komercyjnych. Redukuje obciążenie stawów przy zachowaniu powtarzalnego odbicia piłki.",
    application: "Korty halowe i zewnętrzne, akademie tenisowe, obiekty wielofunkcyjne",
    executionTime: "8 do 10 dni roboczych (1 kort)",
    substrateRequirement: "Płyta betonowa C25/30 lub asfaltowa, równość ≤ 3 mm na łacie 3 m",
    lastUpdated: "15.03.2026",
    layers: [
      {
        id: "podbudowa",
        order: "01",
        name: "Podbudowa betonowa",
        thickness: "min. 120–150 mm",
        material: "Beton konstrukcyjny C25/30 (zbrojony włóknem lub siatką)",
        functionDesc:
          "Baza konstrukcyjna przenosząca obciążenia statyczne i dynamiczne oraz gwarantująca geometrię spadków.",
        technicalParams: "Spadek poprzeczny 0,8–1,0%, wilgotność podłoża < 4% CM, dylatacje cięte i uszczelnione.",
        consumption: "Wykonanie wg projektu konstrukcyjnego",
        svgColor: "#C9C6BE",
        svgStroke: "#7E7A70",
        patternType: "concrete",
      },
      {
        id: "klej-systemowy",
        order: "02",
        name: "Klej systemowy",
        thickness: "ok. 0,8 mm",
        material: "Dwuskładnikowy klej poliuretanowy (PU)",
        functionDesc:
          "Warstwa wiążąca łącząca matę gumową z zagruntowaną płytą betonową na całej powierzchni.",
        technicalParams: "Przyczepność do betonu > 1,5 MPa, pełna odporność na wilgoć gruntową po utwardzeniu.",
        consumption: "0,90–1,10 kg/m2",
        svgColor: "#D9A441",
        svgStroke: "#8C6314",
        patternType: "solid",
      },
      {
        id: "mata-gumowa",
        order: "03",
        name: "Mata gumowa (min. 4 mm)",
        thickness: "min. 4,0 mm (opcjonalnie 6 mm / 8 mm)",
        material: "Prefabrykowany granulat gumowy SBR łączony poliuretanem",
        functionDesc:
          "Warstwa amortyzująca pochłaniająca energię uderzenia i chroniąca stawy zawodników podczas długiej gry.",
        technicalParams: "Gęstość ok. 750 kg/m3, redukcja siły wg normy EN 14808, spoiny docinane na styk.",
        consumption: "1,05 m2/m2 (rolki szer. 1,25 m)",
        svgColor: "#2B3036",
        svgStroke: "#141619",
        patternType: "rubber",
      },
      {
        id: "resurfacer",
        order: "04",
        name: "2× RESURFACER",
        thickness: "2 warstwy (ok. 1,2 mm)",
        material: "Żywica akrylowa z wyselekcjonowanym kruszywem kwarcowym",
        functionDesc:
          "Warstwa wyrównująco-zamykająca zamykająca pory maty gumowej i stabilizująca mikrostrukturę przed malowaniem.",
        technicalParams: "Aplikacja raklem gumowym na krzyż w dwóch prostopadłych przejściach.",
        consumption: "1,20–1,50 kg/m2 łącznie (2 warstwy)",
        svgColor: "#58687A",
        svgStroke: "#2B3745",
        patternType: "solid",
      },
      {
        id: "premix-ral",
        order: "05",
        name: "2× PREMIX w dowolnym kolorze RAL",
        thickness: "2 warstwy (ok. 0,8 mm)",
        material: "Powłoka akrylowa z pigmentacją mineralną i mikrowypełniaczem",
        functionDesc:
          "Warstwa wykończeniowa o kontrolowanej szorstkości, antypoślizgowa, odporna na promieniowanie UV i ścieranie.",
        technicalParams: "Dowolny kolor z palety 200+ RAL. Linie malowane farbą akrylową z zachowaniem tolerancji ITF.",
        consumption: "0,70–0,90 kg/m2 łącznie (2 warstwy)",
        svgColor: "#123C69",
        svgStroke: "#0B2440",
        patternType: "solid",
      },
    ],
  },
  "standard-itf": {
    id: "standard-itf",
    code: "SYS-ITF3",
    tabLabel: "System Standard (Certyfikat ITF)",
    fullName: "Resitop Hard Standard (ITF Category 3)",
    subtitle: "Flagowy, certyfikowany system turniejowy bez maty gumowej",
    hasItfCertificate: true,
    itfLabel: "Oficjalny Certyfikat ITF",
    itfCategory: "ITF Court Pace Category 3 (Medium)",
    standardNote:
      "Najpopularniejszy w ofercie system turniejowy posiadający oficjalną klasyfikację i Certyfikat ITF. Bezpośrednia aplikacja żywic na podbudowę gwarantuje szybkie i precyzyjne odbicie piłki.",
    application: "Korty turniejowe, obiekty klubowe PZT/ITF, korty miejskie i osiedlowe",
    executionTime: "5 do 7 dni roboczych (1 kort)",
    substrateRequirement: "Asfalt bez spękań lub płyta betonowa z warstwą sczepną",
    lastUpdated: "15.03.2026",
    layers: [
      {
        id: "podbudowa-std",
        order: "01",
        name: "Podbudowa betonowa lub asfaltowa",
        thickness: "min. 100–150 mm",
        material: "Asfalt drobnoziarnisty AC 8 S lub beton zacierany C25/30",
        functionDesc:
          "Sztywna płyta nośna zapewniająca równość powierzchni i odprowadzenie wód opadowych.",
        technicalParams: "Spadek jednokierunkowy 0,8–1,0%, odchylenia na łacie 3 m ≤ 3 mm.",
        consumption: "Wykonanie wg dokumentacji podbudowy",
        svgColor: "#C9C6BE",
        svgStroke: "#7E7A70",
        patternType: "concrete",
      },
      {
        id: "grunt-std",
        order: "02",
        name: "Grunt systemowy (Primer)",
        thickness: "ok. 0,2 mm",
        material: "Wodorozcieńczalna dyspersja gruntująca lub grunt epoksydowy",
        functionDesc:
          "Zamyka kapilary podłoża betonowego i zwiększa przyczepność międzywarstwową żywic akrylowych.",
        technicalParams: "Na betonie stosowany w systemie przeciwwilgociowym; na świeżym asfalcie po min. 14 dniach od ułożenia.",
        consumption: "0,15–0,25 kg/m2",
        svgColor: "#8EA0B5",
        svgStroke: "#4E5F73",
        patternType: "solid",
      },
      {
        id: "resurfacer-std",
        order: "03",
        name: "2× RESURFACER",
        thickness: "2 warstwy (ok. 1,0 mm)",
        material: "Koncentrat akrylowy z kruszywem kwarcowym o uziarnieniu 0,1–0,3 mm",
        functionDesc:
          "Wypełnia mikroubytki podbudowy i nadaje nawierzchni jednolitą chropowatość roboczą.",
        technicalParams: "Koryguje prędkość kortu (Medium) zgodnie z wymogiem klasyfikacji ITF Category 3.",
        consumption: "1,00–1,30 kg/m2 łącznie",
        svgColor: "#58687A",
        svgStroke: "#2B3745",
        patternType: "solid",
      },
      {
        id: "premix-std",
        order: "04",
        name: "2× PREMIX w dowolnym kolorze RAL",
        thickness: "2 warstwy (ok. 0,8 mm)",
        material: "Certyfikowana powłoka akrylowa Resitop Hard",
        functionDesc:
          "Finalna powłoka turniejowa o wysokiej odporności na ścieranie, promieniowanie UV i zmienne warunki atmosferyczne.",
        technicalParams: "Pełna paleta RAL, tekstura antypoślizgowa na mokro i sucho, stabilność koloru.",
        consumption: "0,70–0,90 kg/m2 łącznie",
        svgColor: "#123C69",
        svgStroke: "#0B2440",
        patternType: "solid",
      },
      {
        id: "linie-std",
        order: "05",
        name: "Linie turniejowe",
        thickness: "ok. 0,2 mm",
        material: "Specjalistyczna farba akrylowa do linii boiskowych",
        functionDesc:
          "Wyznaczenie pola gry o szerokości 50 mm (oraz 100 mm dla linii końcowej wg wytycznych) z ostrymi krawędziami.",
        technicalParams: "Maskowanie taśmą niskoprzesiąkową i uszczelniaczem krawędziowym, wymiary wg ITF.",
        consumption: "ok. 12 kg / kort tenisowy",
        svgColor: "#F6F5F2",
        svgStroke: "#141619",
        patternType: "solid",
      },
    ],
  },
  renowacyjny: {
    id: "renowacyjny",
    code: "SYS-REN",
    tabLabel: "System Renowacyjny",
    fullName: "Resitop Hard Renowacja",
    subtitle: "Odtworzenie parametrów użytkowych i zmiana kolorystyki istniejącego kortu",
    hasItfCertificate: false,
    itfLabel: "Opracowany zgodnie z wytycznymi ITF / normą EN 14836",
    standardNote:
      "Technologia naprawcza dla zużytych nawierzchni akrylowych, asfaltowych i betonowych. Pozwala na zmianę koloru kortu, usunięcie zastoisk wody i zabezpieczenie spękań.",
    application: "Korty klubowe i gminne po min. 5 latach eksploatacji, zmiana kolorystyki",
    executionTime: "4 do 6 dni roboczych (1 kort)",
    substrateRequirement: "Istniejąca nawierzchnia nośna bez rozległych zapadlisk konstrukcyjnych",
    lastUpdated: "15.03.2026",
    layers: [
      {
        id: "oczyszczenie",
        order: "01",
        name: "Istniejąca płyta po myciu i szlifowaniu",
        thickness: "przygotowanie podłoża",
        material: "Mycie wysokociśnieniowe 250 bar oraz mechaniczne szlifowanie diamentowe",
        functionDesc:
          "Usunięcie kredowania, mchów, olejów oraz luźnych fragmentów starej powłoki akrylowej.",
        technicalParams: "Badanie przyczepności metodą pull-off przed rozpoczęciem aplikacji kolejnych warstw.",
        consumption: "Prace mechaniczne i ciśnieniowe",
        svgColor: "#A6A39B",
        svgStroke: "#5E5B54",
        patternType: "concrete",
      },
      {
        id: "naprawa-spekan",
        order: "02",
        name: "Naprawa spękań i mostkowanie rys",
        thickness: "miejscowo 2–5 mm",
        material: "Elastyczna masa naprawcza akrylowo-kwarcowa i taśma dylatacyjna",
        functionDesc:
          "Rozcięcie, oczyszczenie i trwałe wypełnienie pęknięć termicznych oraz wyrównanie lokalnych zagłębień (kałuż).",
        technicalParams: "Dopuszczalne zastoisko wodne po wyrównaniu: 0 mm po 20 min od opadu (przy spadku > 0,8%).",
        consumption: "Wg obmiaru powykonawczego rys i niecek",
        svgColor: "#B84A27",
        svgStroke: "#7A2D15",
        patternType: "solid",
      },
      {
        id: "resurfacer-ren",
        order: "03",
        name: "1–2× RESURFACER",
        thickness: "ok. 0,8–1,2 mm",
        material: "Żywica wyrównująca z kruszywem kwarcowym",
        functionDesc:
          "Ujednolicenie chłonności i tekstury między miejscami naprawianymi a starą powłoką.",
        technicalParams: "Tworzy jednorodny most sczepny pod nowe warstwy kolorystyczne.",
        consumption: "0,80–1,30 kg/m2",
        svgColor: "#58687A",
        svgStroke: "#2B3745",
        patternType: "solid",
      },
      {
        id: "premix-ren",
        order: "04",
        name: "2× PREMIX w nowym kolorze RAL",
        thickness: "ok. 0,8 mm",
        material: "Kryjąca powłoka wykończeniowa Resitop Premix + nowe linie",
        functionDesc:
          "Pełne przywrócenie właściwości antypoślizgowych oraz zmiana kolorystyki (np. z zieleni na granat turniejowy).",
        technicalParams: "Odporność UV, wyraźny kontrast linii białych 50 mm na nowym kolorze pola gry.",
        consumption: "0,75–0,90 kg/m2",
        svgColor: "#1B5E3A",
        svgStroke: "#103D25",
        patternType: "solid",
      },
    ],
  },
};

export const ADDITIONAL_SURFACES = [
  {
    code: "SURF-PADEL",
    name: "Trawa syntetyczna teksturowana do padla",
    standard: "Opracowany zgodnie z wytycznymi ITF / normą EN 14836",
    spec: "Włókno monofilamentowe lub teksturowane 10–12 mm, zasyp piaskiem kwarcowym 0,3–0,8 mm.",
  },
  {
    code: "SURF-EPDM",
    name: "Nawierzchnia poliuretanowa natryskowa (EPDM)",
    standard: "Opracowany zgodnie z wytycznymi ITF / normą EN 14836",
    spec: "Boiska wielofunkcyjne i bieżnie. Warstwa stabilizująca SBR + natrysk poliuretanowy z granulatem EPDM.",
  },
  {
    code: "SURF-MOD",
    name: "Nawierzchnie trawiaste wielofunkcyjne",
    standard: "Opracowany zgodnie z wytycznymi ITF / normą EN 14836",
    spec: "Sztuczna trawa tenisowa i wielofunkcyjna z liniami wklejanymi systemowo.",
  },
];
