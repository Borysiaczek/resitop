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
    category: "Realizacja",
    question: "Czy rzeczywiście nawierzchnię jednego kortu można wykonać w maksymalnie 10 dni roboczych?",
    answer:
      "Tak. W sprzyjających warunkach pogodowych (lub w obiekcie halowym) aplikacja systemu Resitop Hard Standard trwa 5 do 7 dni roboczych, a wariantu z matą gumową 4 mm (Komfort) od 8 do 10 dni roboczych na jeden kort. Warunkiem dotrzymania terminu jest przygotowana i wysezonowana podbudowa o właściwej wilgotności.",
  },
  {
    id: "podbudowa-betonowa",
    code: "02",
    category: "Technologia",
    question: "Jakie wymagania musi spełniać podbudowa betonowa pod nawierzchnię akrylową?",
    answer:
      "Płyta betonowa powinna być wykonana z betonu minimum C25/30 na odpowiedniej podbudowie mrozoodpornej i izolacji przeciwwilgociowej. Wymagany spadek powierzchni to 0,8 do 1,0% w jednym kierunku, a dopuszczalna odchyłka równości wynosi maksymalnie 3 mm pod łatą 3-metrową. Przed aplikacją wilgotność betonu musi spaść poniżej 4% CM (zwykle po min. 28 dniach pielęgnacji).",
  },
  {
    id: "certyfikat-itf",
    code: "03",
    category: "Certyfikacja",
    question: "Które systemy Resitop posiadają oficjalny Certyfikat ITF?",
    answer:
      "Oficjalny Certyfikat ITF (Court Pace Category 3 - Medium) posiada nasz jeden, flagowy system turniejowy Resitop Hard Standard. Wszystkie pozostałe warianty (w tym system Komfort z matą gumową 4 mm oraz system Renowacyjny) są opracowane zgodnie z wytycznymi ITF oraz normą EN 14836.",
  },
  {
    id: "renowacja-kortow",
    code: "04",
    category: "Renowacja",
    question: "Czy można wyremontować stary kort bez zrywania asfaltu lub betonu i zmienić jego kolor?",
    answer:
      "W większości przypadków tak. Jeśli konstrukcja płyty nośnej jest stabilna, wykonujemy mycie ciśnieniowe 250 bar, frezujemy i mostkujemy rysy termiczne elastyczną masą naprawczą, wyrównujemy lokalne zastoiska wody i nakładamy nowe warstwy Resurfacer oraz Premix w dowolnie wybranym kolorze z palety 200+ RAL.",
  },
  {
    id: "minimum-logistyczne",
    code: "05",
    category: "Materiały",
    question: "Czy sprzedajecie same materiały (żywice, farbę do linii, słupki, siatki) i jakie jest minimum?",
    answer:
      "Tak. Prowadzimy bezpośrednią sprzedaż żywic Resurfacer, powłok Premix barwionych wg RAL, mas naprawczych oraz pełnego wyposażenia kortowego (słupki, siatki, ławki, tła kortowe). Obowiązuje zasada 0 zł minimum logistycznego: realizujemy nawet pojedyncze zamówienia na jedno wiadro farby czy jeden komplet siatki.",
  },
  {
    id: "padel-i-hale",
    code: "06",
    category: "Padel i hale",
    question: "Czy realizujecie klatki do padla i hale łukowe kompleksowo wraz z płytą fundamentową?",
    answer:
      "Tak. Pracujemy w modelu od A do Z: dostarczamy wytyczne i projekty podbudowy, budujemy lub nadzorujemy wykonanie płyty żelbetowej, stawiamy halę łukową z drewna klejonego BSH lub stali, montujemy klatki do padla ze szkłem hartowanym 10–12 mm oraz instalujemy oświetlenie LED.",
  },
  {
    id: "trwalosc-kolorow-ral",
    code: "07",
    category: "Kolorystyka",
    question: "Czy kolory z palety RAL na zewnętrznym korcie nie blakną od słońca?",
    answer:
      "Powłoki wykończeniowe Resitop Premix wykorzystują stabilizowane pigmenty mineralne i dyspersje odporne na promieniowanie UV oraz cykle mrozowe. Odporność kolorystyczna pozwala na zachowanie wyraźnego kontrastu między polem gry, wybiegiem a białymi liniami przez 5 do 8 lat intensywnego użytkowania.",
  },
];
