export interface StatItem {
  id: string;
  code: string;
  value: string;
  unit?: string;
  label: string;
  detail: string;
  isPlaceholder?: boolean;
}

/**
 * KONFIGURACJA STATYSTYK (RESITOP POLSKA)
 * Aby zaktualizować liczby na stronie głównej, edytuj wyłącznie wartości w tej tablicy.
 */
export const COMPANY_STATS: StatItem[] = [
  {
    id: "years",
    code: "01",
    value: "10+",
    unit: "lat",
    label: "Doświadczenia na rynku",
    detail: "Działalność nieprzerwanie od 2016 r. w całej Polsce.",
  },
  {
    id: "execution-time",
    code: "02",
    value: "10",
    unit: "dni roboczych",
    label: "Maksymalny czas wykonania",
    detail: "Kompletny układ nawierzchni na jednym korcie tenisowym.",
  },
  {
    id: "ral-colors",
    code: "03",
    value: "200+",
    unit: "kolorów",
    label: "Pełna paleta RAL",
    detail: "Dowolna konfiguracja pola gry, wybiegu i linii.",
  },
  {
    id: "logistics-min",
    code: "04",
    value: "0 zł",
    unit: "min. logistycznego",
    label: "Zamówienia materiałów",
    detail: "Wysyłka komponentów i akcesoriów już od 1 opakowania.",
  },
  {
    id: "total-courts",
    code: "05",
    // EDYTUJ: Łączna liczba wykonanych kortów (placeholder do uzupełnienia przez klienta)
    value: "120+",
    unit: "kortów",
    label: "Wykonanych obiektów",
    detail: "Obiekty klubowe, miejskie i prywatne w Polsce (wartość robocza).",
    isPlaceholder: true,
  },
  {
    id: "projects-2026",
    code: "06",
    // EDYTUJ: Liczba inwestycji zrealizowanych w 2026 r. (placeholder do uzupełnienia)
    value: "18",
    unit: "inwestycji",
    label: "Realizacje w 2026 r.",
    detail: "Nowe korty, klatki padlowe i renowacje w roku bieżącym (wartość robocza).",
    isPlaceholder: true,
  },
];
