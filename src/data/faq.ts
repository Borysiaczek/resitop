export interface FaqItem {
  id: string;
  code: string;
  question: string;
  answer: string;
  category: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "czas-realizacji",
    code: "01",
    category: "Termin",
    question: "Ile trwa wykonanie jednego kortu?",
    answer:
      "5–7 dni roboczych dla systemu Resitop Hard Standard i 8–10 dni dla wariantu Komfort z matą 4 mm — na gotowej, suchej podbudowie.",
  },
  {
    id: "podbudowa-betonowa",
    code: "02",
    category: "Podłoże",
    question: "Jakiej podbudowy wymaga nawierzchnia akrylowa?",
    answer:
      "Beton min. C25/30 lub asfalt AC 8 S. Spadek 0,8–1,0%, równość ≤ 3 mm pod łatą 3 m oraz wilgotność betonu poniżej 4% CM.",
  },
  {
    id: "certyfikat-itf",
    code: "03",
    category: "Certyfikat",
    question: "Który system ma oficjalny Certyfikat ITF?",
    answer:
      "Flagowy system Resitop Hard Standard posiada oficjalny Certyfikat ITF Category 3 (Medium). Pozostałe spełniają wytyczne ITF i EN 14836.",
  },
  {
    id: "renowacja-kortow",
    code: "04",
    category: "Renowacja",
    question: "Czy da się odnowić stary kort i zmienić jego kolor?",
    answer:
      "Tak. Jeśli płyta jest stabilna: myjemy 250 bar, naprawiamy rysy, wyrównujemy zastoiska i nakładamy nowe warstwy w dowolnym kolorze RAL w 4–6 dni.",
  },
  {
    id: "minimum-logistyczne",
    code: "05",
    category: "Materiały",
    question: "Czy sprzedajecie same materiały i od jakiej kwoty?",
    answer:
      "Tak — 0 zł minimum logistycznego. Wysyłamy żywice, farby do linii, słupki i siatki nawet od jednego opakowania.",
  },
  {
    id: "padel-i-hale",
    code: "06",
    category: "Padel / Hale",
    question: "Czy budujecie klatki do padla i hale pod klucz?",
    answer:
      "Tak. Od wytycznych pod płytę, przez halę z drewna BSH lub stali i klatki ze szkłem 10–12 mm, po oświetlenie LED.",
  },
];
