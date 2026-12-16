export interface RalColorOption {
  code: string;
  name: string;
  hex: string;
  isLightText?: boolean;
}

export interface CourtPreset {
  id: string;
  name: string;
  description: string;
  innerCode: string;
  outerCode: string;
  lineCode: string;
}

export const RAL_INNER_COLORS: RalColorOption[] = [
  { code: "RAL 5015", name: "Melbourne Błękit", hex: "#2271B3", isLightText: true },
  { code: "RAL 5002", name: "US Open Ultramaryna", hex: "#20214F", isLightText: true },
  { code: "RAL 5013", name: "Kortowy Granat", hex: "#123C69", isLightText: true },
  { code: "RAL 6005", name: "Wimbledon Zieleń", hex: "#1B5E3A", isLightText: true },
  { code: "RAL 8004", name: "Ceglany Akryl", hex: "#B84A27", isLightText: true },
  { code: "RAL 7016", name: "Antracyt Turniejowy", hex: "#383E42", isLightText: true },
  { code: "RAL 6018", name: "Żółtozielony", hex: "#4E8F43", isLightText: true },
  { code: "RAL 3009", name: "Tlenkowa Czerwień", hex: "#6D342D", isLightText: true },
];

export const RAL_OUTER_COLORS: RalColorOption[] = [
  { code: "RAL 5013", name: "Kortowy Granat", hex: "#123C69", isLightText: true },
  { code: "RAL 6005", name: "Zieleń Klasyczna", hex: "#1B5E3A", isLightText: true },
  { code: "RAL 6009", name: "Ciemna Jodła", hex: "#263829", isLightText: true },
  { code: "RAL 7016", name: "Szary Antracyt", hex: "#383E42", isLightText: true },
  { code: "RAL 7037", name: "Szary Betonowy", hex: "#7A7B7A", isLightText: true },
  { code: "RAL 8004", name: "Terakota Zewnętrzna", hex: "#B84A27", isLightText: true },
  { code: "RAL 5003", name: "Szafirowy", hex: "#1D334A", isLightText: true },
  { code: "RAL 6002", name: "Zieleń Liściasta", hex: "#2D572C", isLightText: true },
];

export const RAL_LINE_COLORS: RalColorOption[] = [
  { code: "RAL 9016", name: "Biel Turniejowa", hex: "#F6F5F2", isLightText: false },
  { code: "RAL 9003", name: "Biel Sygnałowa", hex: "#ECECE7", isLightText: false },
  { code: "RAL 1023", name: "Żółty Drogowy (linie pomocnicze)", hex: "#F0CA00", isLightText: false },
  { code: "RAL 5012", name: "Jasny Błękit (linie mini-tenis)", hex: "#3B83BD", isLightText: true },
];

export const COURT_PRESETS: CourtPreset[] = [
  {
    id: "melbourne-blue",
    name: "Melbourne Blue",
    description: "Wysoki kontrast piłki w tonacji turniejowej",
    innerCode: "RAL 5015",
    outerCode: "RAL 5013",
    lineCode: "RAL 9016",
  },
  {
    id: "us-open-classic",
    name: "US Open Classic",
    description: "Klasyczny kortowy granat i zieleń wybiegu",
    innerCode: "RAL 5002",
    outerCode: "RAL 6005",
    lineCode: "RAL 9016",
  },
  {
    id: "wimbledon-green",
    name: "Wimbledon Green",
    description: "Stonowana zieleń z ciemnym wybiegiem",
    innerCode: "RAL 6005",
    outerCode: "RAL 6009",
    lineCode: "RAL 9016",
  },
  {
    id: "ceglany-akryl",
    name: "Ceglany Akryl",
    description: "Estetyka mączki bez konieczności codziennego wałowania",
    innerCode: "RAL 8004",
    outerCode: "RAL 6005",
    lineCode: "RAL 9016",
  },
];
