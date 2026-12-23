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

/**
 * Pełna paleta RAL Classic (213 kolorów) z przybliżonymi, naturalnymi wartościami sRGB
 * oraz polskimi nazwami handlowymi.
 */
const RAW_RAL_CLASSIC: ReadonlyArray<[string, string, string]> = [
  // 1xxx Żółte i beże
  ["RAL 1000", "Beżowozielony", "#BEBD7F"],
  ["RAL 1001", "Beżowy", "#C2B078"],
  ["RAL 1002", "Żółty piaskowy", "#C6A664"],
  ["RAL 1003", "Żółty sygnałowy", "#E5BE01"],
  ["RAL 1004", "Żółty złoty", "#CDA434"],
  ["RAL 1005", "Żółty miodowy", "#A98307"],
  ["RAL 1006", "Żółty kukurydziany", "#E4A010"],
  ["RAL 1007", "Żółty żonkilowy", "#DC9D00"],
  ["RAL 1011", "Beżowobrązowy", "#8A6642"],
  ["RAL 1012", "Żółty cytrynowy", "#C7B446"],
  ["RAL 1013", "Biały perłowy", "#EAE6CA"],
  ["RAL 1014", "Kość słoniowa", "#E1CC4F"],
  ["RAL 1015", "Jasna kość słoniowa", "#E6D690"],
  ["RAL 1016", "Żółty siarkowy", "#EDFF21"],
  ["RAL 1017", "Żółty szafranowy", "#F5D033"],
  ["RAL 1018", "Żółty cynkowy", "#F8F32B"],
  ["RAL 1019", "Beżowoszary", "#9E9764"],
  ["RAL 1020", "Żółty oliwkowy", "#999950"],
  ["RAL 1021", "Żółty rzepakowy", "#F3DA0B"],
  ["RAL 1023", "Żółty drogowy", "#E8B900"],
  ["RAL 1024", "Żółty ochrowy", "#BA8F4C"],
  ["RAL 1026", "Żółty świetlisty", "#FFFF00"],
  ["RAL 1027", "Żółty curry", "#9D9101"],
  ["RAL 1028", "Żółty melonowy", "#F4A900"],
  ["RAL 1032", "Żółty janowcowy", "#D6AE01"],
  ["RAL 1033", "Żółty daliowy", "#F3A505"],
  ["RAL 1034", "Żółty pastelowy", "#EFA94A"],
  ["RAL 1035", "Beżowy perłowy", "#6A5D4D"],
  ["RAL 1036", "Złoty perłowy", "#705335"],
  ["RAL 1037", "Żółty słoneczny", "#F39F18"],

  // 2xxx Pomarańczowe
  ["RAL 2000", "Pomarańczowy żółtawy", "#ED760E"],
  ["RAL 2001", "Pomarańczowy czerwonawy", "#C93C20"],
  ["RAL 2002", "Cynober", "#CB2821"],
  ["RAL 2003", "Pomarańczowy pastelowy", "#FF7514"],
  ["RAL 2004", "Pomarańczowy czysty", "#F44611"],
  ["RAL 2005", "Pomarańczowy świetlisty", "#FF2301"],
  ["RAL 2007", "Pomarańczowy jasny świetlisty", "#FFA420"],
  ["RAL 2008", "Jasnopomarańczowy", "#F75E25"],
  ["RAL 2009", "Pomarańczowy drogowy", "#F54021"],
  ["RAL 2010", "Pomarańczowy sygnałowy", "#D84B20"],
  ["RAL 2011", "Pomarańczowy głęboki", "#EC7C26"],
  ["RAL 2012", "Łososiowy", "#E55137"],
  ["RAL 2013", "Pomarańczowy perłowy", "#C35831"],

  // 3xxx Czerwone
  ["RAL 3000", "Czerwony ognisty", "#AF2B1E"],
  ["RAL 3001", "Czerwony sygnałowy", "#A52019"],
  ["RAL 3002", "Karminowy", "#A2231D"],
  ["RAL 3003", "Rubinowy", "#9B111E"],
  ["RAL 3004", "Purpurowy", "#75151E"],
  ["RAL 3005", "Winna czerwień", "#5E2129"],
  ["RAL 3007", "Czarnoczerwony", "#412227"],
  ["RAL 3009", "Tlenkowa czerwień", "#6D342D"],
  ["RAL 3011", "Czerwony brązowy", "#781F19"],
  ["RAL 3012", "Beżowoczerwony", "#C1876B"],
  ["RAL 3013", "Pomidorowy", "#A12312"],
  ["RAL 3014", "Stary róż", "#D36E70"],
  ["RAL 3015", "Różowy jasny", "#EA899A"],
  ["RAL 3016", "Koralowy", "#B32821"],
  ["RAL 3017", "Różany", "#E63244"],
  ["RAL 3018", "Truskawkowy", "#D53032"],
  ["RAL 3020", "Czerwony drogowy", "#CC0605"],
  ["RAL 3022", "Łososioworóżowy", "#D95030"],
  ["RAL 3024", "Czerwony świetlisty", "#F80000"],
  ["RAL 3026", "Jasnoczerwony świetlisty", "#FE0000"],
  ["RAL 3027", "Malinowy", "#C51D34"],
  ["RAL 3028", "Czerwony czysty", "#CB3234"],
  ["RAL 3031", "Czerwony orientalny", "#B32428"],
  ["RAL 3032", "Rubinowy perłowy", "#721422"],
  ["RAL 3033", "Różowy perłowy", "#B44C43"],

  // 4xxx Fioletowe
  ["RAL 4001", "Liliowoczerwony", "#6D3F5B"],
  ["RAL 4002", "Fioletowoczerwony", "#922B3E"],
  ["RAL 4003", "Wrzosowy", "#DE4C8A"],
  ["RAL 4004", "Bordowofioletowy", "#641C34"],
  ["RAL 4005", "Liliowoniebieski", "#6C4675"],
  ["RAL 4006", "Purpurowy drogowy", "#A03472"],
  ["RAL 4007", "Purpurowofioletowy", "#4A192C"],
  ["RAL 4008", "Fioletowy sygnałowy", "#924E7D"],
  ["RAL 4009", "Fioletowy pastelowy", "#A18594"],
  ["RAL 4010", "Telemagenta", "#CF3476"],
  ["RAL 4011", "Fioletowy perłowy", "#8673A1"],
  ["RAL 4012", "Jeżynowy perłowy", "#6C6874"],

  // 5xxx Niebieskie (naturalne odcienie kortowe)
  ["RAL 5000", "Niebieskofioletowy", "#354D73"],
  ["RAL 5001", "Niebieskozielony", "#1F3438"],
  ["RAL 5002", "Ultramaryna", "#2A366E"],
  ["RAL 5003", "Szafirowy", "#20344A"],
  ["RAL 5004", "Czarnoniebieski", "#18171C"],
  ["RAL 5005", "Niebieski sygnałowy", "#1E4C8A"],
  ["RAL 5007", "Niebieski brylantowy", "#3E5F8A"],
  ["RAL 5008", "Niebieskoszary", "#26252D"],
  ["RAL 5009", "Lazurowy", "#2E5978"],
  ["RAL 5010", "Gencjanowy", "#1B4B7A"],
  ["RAL 5011", "Niebieski stalowy", "#232C3F"],
  ["RAL 5012", "Jasnoniebieski", "#4682B4"],
  ["RAL 5013", "Kortowy granat / kobaltowy", "#1F3C61"],
  ["RAL 5014", "Gołębi niebieski", "#607D96"],
  ["RAL 5015", "Błękit nieba / Melbourne", "#3472A6"],
  ["RAL 5017", "Niebieski drogowy", "#1A5F94"],
  ["RAL 5018", "Turkusowy", "#3F888F"],
  ["RAL 5019", "Capri niebieski", "#22618A"],
  ["RAL 5020", "Niebieski oceaniczny", "#1D4A54"],
  ["RAL 5021", "Niebieski wodny", "#2B6E75"],
  ["RAL 5022", "Nocny niebieski", "#2A3256"],
  ["RAL 5023", "Daleki niebieski", "#49678D"],
  ["RAL 5024", "Niebieski pastelowy", "#5D9B9B"],
  ["RAL 5025", "Gencjanowy perłowy", "#2A6478"],
  ["RAL 5026", "Nocny niebieski perłowy", "#102C54"],

  // 6xxx Zielone (naturalne odcienie kortowe)
  ["RAL 6000", "Patynowa zieleń", "#3A6E5C"],
  ["RAL 6001", "Szmaragdowy", "#2E6A3E"],
  ["RAL 6002", "Zieleń liściasta", "#365C32"],
  ["RAL 6003", "Zieleń oliwkowa", "#495439"],
  ["RAL 6004", "Zieleń niebieska", "#1F4240"],
  ["RAL 6005", "Zieleń mchu / Wimbledon", "#214D39"],
  ["RAL 6006", "Oliwkowy szary", "#3C392E"],
  ["RAL 6007", "Zieleń butelkowa", "#2C3828"],
  ["RAL 6008", "Zieleń brązowa", "#37342A"],
  ["RAL 6009", "Ciemna jodła", "#293A2E"],
  ["RAL 6010", "Zieleń trawiasta", "#3C6E3B"],
  ["RAL 6011", "Zieleń rezedowa", "#637F5C"],
  ["RAL 6012", "Zieleń czarna", "#2D3C3A"],
  ["RAL 6013", "Zieleń trzcinowa", "#75785B"],
  ["RAL 6014", "Oliwkowy żółty", "#47402E"],
  ["RAL 6015", "Oliwkowy czarny", "#3B3C36"],
  ["RAL 6016", "Zieleń turkusowa", "#1F6852"],
  ["RAL 6017", "Zieleń majowa", "#4E8242"],
  ["RAL 6018", "Żółtozielony", "#5A9446"],
  ["RAL 6019", "Zieleń pastelowa", "#B7D0B1"],
  ["RAL 6020", "Zieleń chromowa", "#354733"],
  ["RAL 6021", "Zieleń blada", "#8A9A7B"],
  ["RAL 6022", "Oliwkowy brązowy", "#3E3B2B"],
  ["RAL 6024", "Zieleń drogowa", "#2D8053"],
  ["RAL 6025", "Zieleń paprociowa", "#566E3D"],
  ["RAL 6026", "Zieleń opalowa", "#1F594E"],
  ["RAL 6027", "Jasnozielony", "#7EB8B5"],
  ["RAL 6028", "Zieleń sosnowa", "#2E5442"],
  ["RAL 6029", "Zieleń miętowa", "#1F6B43"],
  ["RAL 6032", "Zieleń sygnałowa", "#2D8052"],
  ["RAL 6033", "Miętowy turkus", "#478A84"],
  ["RAL 6034", "Turkus pastelowy", "#7BAEB0"],
  ["RAL 6035", "Zieleń perłowa", "#194D25"],
  ["RAL 6036", "Zieleń opalowa perłowa", "#04574B"],
  ["RAL 6037", "Zieleń czysta", "#1B8F41"],
  ["RAL 6038", "Zieleń świetlista", "#00B51A"],

  // 7xxx Szare
  ["RAL 7000", "Szary wiewiórczy", "#78858B"],
  ["RAL 7001", "Srebrnoszary", "#8A9597"],
  ["RAL 7002", "Oliwkowoszary", "#7E7B52"],
  ["RAL 7003", "Mszanoszary", "#6C7059"],
  ["RAL 7004", "Szary sygnałowy", "#969992"],
  ["RAL 7005", "Szary mysi", "#646B63"],
  ["RAL 7006", "Beżowoszary", "#6D6552"],
  ["RAL 7008", "Szary khaki", "#6A5F31"],
  ["RAL 7009", "Zielonoszary", "#4D5645"],
  ["RAL 7010", "Szary brezentowy", "#4C514A"],
  ["RAL 7011", "Szary żelazowy", "#434B4D"],
  ["RAL 7012", "Szary bazaltowy", "#4E5754"],
  ["RAL 7013", "Brązowoszary", "#464531"],
  ["RAL 7015", "Szary łupkowy", "#4B525A"],
  ["RAL 7016", "Szary antracytowy", "#3B4248"],
  ["RAL 7021", "Czarnoszary", "#2F3234"],
  ["RAL 7022", "Szary umbrowy", "#4B4D46"],
  ["RAL 7023", "Szary betonowy", "#818479"],
  ["RAL 7024", "Szary grafitowy", "#474A51"],
  ["RAL 7026", "Szary granitowy", "#374345"],
  ["RAL 7030", "Szary kamienny", "#8B8C7A"],
  ["RAL 7031", "Niebieskoszary", "#4F5B63"],
  ["RAL 7032", "Szary żwirowy", "#B8B799"],
  ["RAL 7033", "Szary cementowy", "#7D8471"],
  ["RAL 7034", "Żółtoszary", "#8F8B66"],
  ["RAL 7035", "Jasnoszary", "#C9CCC8"],
  ["RAL 7036", "Szary platynowy", "#9A9795"],
  ["RAL 7037", "Szary pyłowy / betonowy", "#7D807F"],
  ["RAL 7038", "Szary agatowy", "#B5B8B1"],
  ["RAL 7039", "Szary kwarcowy", "#6B695F"],
  ["RAL 7040", "Szary okienny", "#9EA3A5"],
  ["RAL 7042", "Szary drogowy A", "#8F9695"],
  ["RAL 7043", "Szary drogowy B", "#4E5452"],
  ["RAL 7044", "Szary jedwabisty", "#BDBDB2"],
  ["RAL 7045", "Teleszary 1", "#91969A"],
  ["RAL 7046", "Teleszary 2", "#82898F"],
  ["RAL 7047", "Teleszary 4", "#CFD1CE"],
  ["RAL 7048", "Szary mysi perłowy", "#898176"],

  // 8xxx Brązowe i terakoty
  ["RAL 8000", "Zielonobrązowy", "#826C34"],
  ["RAL 8001", "Ochra brązowa", "#955F20"],
  ["RAL 8002", "Brązowy sygnałowy", "#6C3B2A"],
  ["RAL 8003", "Gliniasty brązowy", "#734222"],
  ["RAL 8004", "Ceglany / miedziany brąz", "#9E5338"],
  ["RAL 8007", "Brązowy sarni", "#59351F"],
  ["RAL 8008", "Oliwkowobrązowy", "#6F4F28"],
  ["RAL 8011", "Orzechowy", "#5B3A29"],
  ["RAL 8012", "Czerwonobrązowy", "#592321"],
  ["RAL 8014", "Sepia", "#382C1E"],
  ["RAL 8015", "Kasztanowy", "#633A34"],
  ["RAL 8016", "Mahoniowy", "#4C2F27"],
  ["RAL 8017", "Czekoladowy", "#45322E"],
  ["RAL 8019", "Szary brązowy", "#403A3A"],
  ["RAL 8022", "Czarnobrązowy", "#212121"],
  ["RAL 8023", "Pomarańczowobrązowy", "#A65E2E"],
  ["RAL 8024", "Beżowobrązowy", "#79553D"],
  ["RAL 8025", "Bladobrązowy", "#755C48"],
  ["RAL 8028", "Ziemnobrązowy", "#4E3B31"],
  ["RAL 8029", "Miedziany perłowy", "#763C28"],

  // 9xxx Białe i czarne
  ["RAL 9001", "Kremowobiały", "#F1ECE0"],
  ["RAL 9002", "Szary biały", "#DDDED4"],
  ["RAL 9003", "Biel sygnałowa", "#ECECE7"],
  ["RAL 9004", "Czerń sygnałowa", "#282828"],
  ["RAL 9005", "Głęboka czerń", "#181818"],
  ["RAL 9006", "Białe aluminium", "#A5A5A5"],
  ["RAL 9007", "Szare aluminium", "#8F8F8F"],
  ["RAL 9010", "Czysta biel", "#F4F1E8"],
  ["RAL 9011", "Grafitowa czerń", "#1E2124"],
  ["RAL 9016", "Biel turniejowa / drogowa", "#F5F5F0"],
  ["RAL 9017", "Czerń drogowa", "#292C2E"],
  ["RAL 9018", "Biały papirusowy", "#D2D5D0"],
  ["RAL 9022", "Jasnoszary perłowy", "#9C9C9C"],
  ["RAL 9023", "Ciemnoszary perłowy", "#7E8182"],
];

function isDarkHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return true;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.6;
}

export const RAL_CLASSIC_COLORS: RalColorOption[] = RAW_RAL_CLASSIC.map(([code, name, hex]) => ({
  code,
  name,
  hex,
  isLightText: isDarkHex(hex),
}));

export function normalizeRalQuery(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

export function findRalColor(input: string): RalColorOption | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 4) {
    const byDigits = RAL_CLASSIC_COLORS.find((c) => c.code.endsWith(digits));
    if (byDigits) return byDigits;
  }

  const norm = normalizeRalQuery(trimmed);
  const exactCode = RAL_CLASSIC_COLORS.find((c) => normalizeRalQuery(c.code) === norm);
  if (exactCode) return exactCode;

  const exactName = RAL_CLASSIC_COLORS.find((c) => normalizeRalQuery(c.name) === norm);
  if (exactName) return exactName;

  if (norm.length >= 4) {
    const partialName = RAL_CLASSIC_COLORS.find((c) => normalizeRalQuery(c.name).includes(norm));
    if (partialName) return partialName;
  }

  return null;
}

export function searchRalColors(input: string, limit = 8): RalColorOption[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  const norm = normalizeRalQuery(trimmed);
  const digits = trimmed.replace(/\D/g, "");

  return RAL_CLASSIC_COLORS.filter((c) => {
    const codeDigits = c.code.replace(/\D/g, "");
    const codeNorm = normalizeRalQuery(c.code);
    const nameNorm = normalizeRalQuery(c.name);
    if (digits && codeDigits.startsWith(digits)) return true;
    return codeNorm.includes(norm) || nameNorm.includes(norm);
  }).slice(0, limit);
}

function pickByCode(code: string): RalColorOption {
  const found = RAL_CLASSIC_COLORS.find((c) => c.code === code);
  if (found) return found;
  return { code, name: code, hex: "#3472A6", isLightText: true };
}

export const RAL_INNER_COLORS: RalColorOption[] = [
  pickByCode("RAL 5015"),
  pickByCode("RAL 5002"),
  pickByCode("RAL 5013"),
  pickByCode("RAL 6005"),
  pickByCode("RAL 8004"),
  pickByCode("RAL 7016"),
  pickByCode("RAL 6018"),
  pickByCode("RAL 3009"),
];

export const RAL_OUTER_COLORS: RalColorOption[] = [
  pickByCode("RAL 5013"),
  pickByCode("RAL 6005"),
  pickByCode("RAL 6009"),
  pickByCode("RAL 7016"),
  pickByCode("RAL 7037"),
  pickByCode("RAL 8004"),
  pickByCode("RAL 5003"),
  pickByCode("RAL 6002"),
];

export const RAL_LINE_COLORS: RalColorOption[] = [
  pickByCode("RAL 9016"),
  pickByCode("RAL 9003"),
  pickByCode("RAL 1023"),
  pickByCode("RAL 5012"),
];

export const COURT_PRESETS: CourtPreset[] = [
  {
    id: "melbourne-blue",
    name: "Melbourne Blue",
    description: "Naturalny błękit i głęboki granat wybiegu",
    innerCode: "RAL 5015",
    outerCode: "RAL 5013",
    lineCode: "RAL 9016",
  },
  {
    id: "us-open-classic",
    name: "US Open Classic",
    description: "Ultramaryna w polu gry i zieleń mchu na wybiegu",
    innerCode: "RAL 5002",
    outerCode: "RAL 6005",
    lineCode: "RAL 9016",
  },
  {
    id: "wimbledon-green",
    name: "Wimbledon Green",
    description: "Klasyczna zieleń z ciemnym wybiegiem",
    innerCode: "RAL 6005",
    outerCode: "RAL 6009",
    lineCode: "RAL 9016",
  },
  {
    id: "ceglany-akryl",
    name: "Ceglany Akryl",
    description: "Matowa terakota bez wałowania mączki",
    innerCode: "RAL 8004",
    outerCode: "RAL 6005",
    lineCode: "RAL 9016",
  },
];
