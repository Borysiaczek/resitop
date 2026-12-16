export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Doradztwo techniczne i wizja lokalna",
    duration: "Dzień 1–2",
    description:
      "Oceniamy stan istniejącego podłoża (równość, spadki, wilgotność) lub weryfikujemy projekt nowej płyty betonowej/asfaltowej oraz lokalizację hali i klatek do padla.",
    deliverable: "Dobór wariantu systemu i wytyczne dla podbudowy",
  },
  {
    step: "02",
    title: "Przygotowanie oferty i harmonogramu",
    duration: "Do 24h roboczych",
    description:
      "Opracowujemy precyzyjny kosztorys rozbity na etapy prac, dobieramy kody RAL oraz przedstawiamy gwarantowany termin wykonania.",
    deliverable: "Specyfikacja techniczna i kosztorys ryczałtowy",
  },
  {
    step: "03",
    title: "Logistyka i dostawa materiałów",
    duration: "Przed wejściem brygady",
    description:
      "Kompletujemy żywice, kruszywa, maty gumowe lub elementy stalowe hal i klatek padlowych bezpośrednio z magazynu na plac budowy.",
    deliverable: "Dostawa z atestami i kartami technicznymi",
  },
  {
    step: "04",
    title: "Wykonawstwo przez własne brygady",
    duration: "Maks. 10 dni roboczych / kort",
    description:
      "Aplikacja wielowarstwowa zgodnie z reżimem technologicznym, pomiary grubości i malowanie linii turniejowych o dokładności do 1 mm.",
    deliverable: "Protokół odbioru końcowego i geometrii",
  },
  {
    step: "05",
    title: "Serwis gwarancyjny i wyposażenie",
    duration: "Po odbiorze",
    description:
      "Montaż słupków, siatek, ławek oraz teł kortowych, a także okresowe przeglądy powłok i dostawy materiałów eksploatacyjnych bez minimum logistycznego.",
    deliverable: "Karta gwarancyjna i instrukcja utrzymania",
  },
  {
    step: "06",
    title: "Zabiegi renowacyjne i odnowa koloru",
    duration: "Co 5–8 lat eksploatacji",
    description:
      "Mycie ciśnieniowe, miejscowe naprawy dylatacji, nałożenie odświeżających warstw Premix RAL oraz ponowne wytrasowanie linii gry.",
    deliverable: "Pełne przywrócenie parametrów użytkowych",
  },
];
