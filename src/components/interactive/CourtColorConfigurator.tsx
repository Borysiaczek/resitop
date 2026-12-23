"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, Lightbulb, Sun } from "lucide-react";
import {
  COURT_PRESETS,
  findRalColor,
  RAL_CLASSIC_COLORS,
  RAL_INNER_COLORS,
  RAL_LINE_COLORS,
  RAL_OUTER_COLORS,
  RalColorOption,
  searchRalColors,
} from "@/data/ralColors";
import { CopyButton } from "@/components/ui/CopyButton";
import { useQuoteConfig } from "@/components/context/QuoteConfigContext";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

type LightingMode = "daylight" | "led";

interface ZoneInputProps {
  id: string;
  label: string;
  activeColor: RalColorOption;
  quickColors: RalColorOption[];
  customValue: string;
  onCustomChange: (val: string) => void;
  onPickColor: (color: RalColorOption) => void;
  placeholder: string;
  lineStyle?: boolean;
}

function RalZoneControl({
  id,
  label,
  activeColor,
  quickColors,
  customValue,
  onCustomChange,
  onPickColor,
  placeholder,
  lineStyle = false,
}: ZoneInputProps) {
  const [focused, setFocused] = useState(false);

  const matched = customValue.trim() ? findRalColor(customValue) : null;
  const suggestions = useMemo(
    () => (customValue.trim() ? searchRalColors(customValue, 6) : []),
    [customValue]
  );
  const showNotFound = customValue.trim().length >= 4 && !matched && suggestions.length === 0;

  return (
    <div className="p-4 sm:p-5 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#141619] dark:text-[#F5F5F3]">
          {label}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#123C69] dark:text-[#4A90D9]">
          <span
            className="w-3 h-3 border border-[#141619]/30 dark:border-white/30 shrink-0"
            style={{ backgroundColor: activeColor.hex }}
          />
          <span className="font-semibold">{activeColor.code}</span>
        </span>
      </div>

      {/* Szybkie próbki */}
      <div className="grid grid-cols-4 gap-1.5">
        {quickColors.map((color) => {
          const selected = activeColor.code === color.code;
          return (
            <button
              key={color.code}
              type="button"
              onClick={() => onPickColor(color)}
              title={`${color.code} ${color.name}`}
              aria-label={`${label} ${color.code} ${color.name}`}
              className={`p-1 border text-left transition-colors cursor-pointer ${
                selected
                  ? "border-[#141619] dark:border-[#F5F5F3] bg-[#F6F5F2] dark:bg-[#151A20]"
                  : "border-[#E2E0DA] dark:border-[#262C34] hover:border-[#123C69]"
              }`}
            >
              <div
                className={`${lineStyle ? "h-5 border border-[#C8C4BA]" : "h-6"} w-full flex items-center justify-center mb-1`}
                style={{ backgroundColor: color.hex }}
              >
                {selected && (
                  <Check
                    className={`w-3 h-3 ${color.isLightText ? "text-white" : "text-[#141619]"}`}
                    aria-hidden="true"
                  />
                )}
              </div>
              <span className="block font-mono text-[10px] text-[#141619] dark:text-[#F5F5F3] leading-none">
                {color.code.replace("RAL ", "")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Własny kod RAL z działającym podglądem i autouzupełnianiem */}
      <div className="relative">
        <div className="flex items-center border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] focus-within:border-[#123C69] dark:focus-within:border-[#4A90D9]">
          <span
            className="w-8 h-9 shrink-0 border-r border-[#E2E0DA] dark:border-[#262C34]"
            style={{ backgroundColor: matched ? matched.hex : activeColor.hex }}
            aria-hidden="true"
          />
          <input
            id={id}
            type="text"
            value={customValue}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            onChange={(e) => onCustomChange(e.target.value)}
            placeholder={placeholder}
            aria-label={`Wpisz dowolny kod RAL (${label})`}
            className="w-full px-3 py-2 font-mono text-xs bg-transparent text-[#141619] dark:text-[#F5F5F3] placeholder:text-[#6B7280] focus:outline-none"
          />
        </div>

        {/* Autocomplete */}
        {focused && suggestions.length > 0 && (
          <ul
            role="listbox"
            className="absolute z-20 left-0 right-0 mt-1 border border-[#141619] dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114] max-h-48 overflow-y-auto divide-y divide-[#E2E0DA] dark:divide-[#262C34]"
          >
            {suggestions.map((opt) => (
              <li key={opt.code}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onPickColor(opt);
                    setFocused(false);
                  }}
                  className="w-full px-3 py-2 flex items-center gap-2.5 text-left hover:bg-[#F6F5F2] dark:hover:bg-[#151A20] cursor-pointer"
                >
                  <span
                    className="w-4 h-4 border border-[#141619]/25 shrink-0"
                    style={{ backgroundColor: opt.hex }}
                  />
                  <span className="font-mono text-xs font-semibold text-[#141619] dark:text-[#F5F5F3]">
                    {opt.code}
                  </span>
                  <span className="text-xs text-[#4B5563] dark:text-[#B4BCC6] truncate">
                    {opt.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-1.5 min-h-[16px] text-[11px] font-mono">
          {matched ? (
            <span className="text-[#1B5E3A] dark:text-[#38A169]">
              Aktywny: {matched.code} — {matched.name}
            </span>
          ) : showNotFound ? (
            <span className="text-[#B84A27] dark:text-[#E47854]">
              Nieznany kod — np. 5015, 6005, 8004, 7035
            </span>
          ) : (
            <span className="text-[#4B5563] dark:text-[#B4BCC6]">
              {activeColor.name} ({RAL_CLASSIC_COLORS.length} kolorów RAL)
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function CourtColorConfigurator() {
  const { applyRalToQuote } = useQuoteConfig();

  const [inner, setInner] = useState<RalColorOption>(RAL_INNER_COLORS[0]); // RAL 5015
  const [outer, setOuter] = useState<RalColorOption>(RAL_OUTER_COLORS[0]); // RAL 5013
  const [lines, setLines] = useState<RalColorOption>(RAL_LINE_COLORS[0]); // RAL 9016
  const [activePresetId, setActivePresetId] = useState<string>("melbourne-blue");
  const [lighting, setLighting] = useState<LightingMode>("daylight");

  const [customInnerInput, setCustomInnerInput] = useState("");
  const [customOuterInput, setCustomOuterInput] = useState("");
  const [customLineInput, setCustomLineInput] = useState("");

  const ralSummary = useMemo(
    () =>
      `Pole gry: ${inner.code} (${inner.name}) | Wybieg: ${outer.code} (${outer.name}) | Linie: ${lines.code} (${lines.name})`,
    [inner, outer, lines]
  );

  const handleCustomInner = (val: string) => {
    setCustomInnerInput(val);
    setActivePresetId("");
    const found = findRalColor(val);
    if (found) setInner(found);
  };

  const handleCustomOuter = (val: string) => {
    setCustomOuterInput(val);
    setActivePresetId("");
    const found = findRalColor(val);
    if (found) setOuter(found);
  };

  const handleCustomLine = (val: string) => {
    setCustomLineInput(val);
    setActivePresetId("");
    const found = findRalColor(val);
    if (found) setLines(found);
  };

  const applyPreset = (presetId: string) => {
    const preset = COURT_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setCustomInnerInput("");
    setCustomOuterInput("");
    setCustomLineInput("");
    const foundInner = findRalColor(preset.innerCode);
    const foundOuter = findRalColor(preset.outerCode);
    const foundLine = findRalColor(preset.lineCode);
    if (foundInner) setInner(foundInner);
    if (foundOuter) setOuter(foundOuter);
    if (foundLine) setLines(foundLine);
  };

  const handleTransferToQuote = () => {
    trackEvent("apply_ral_to_quote", {
      inner: inner.code,
      outer: outer.code,
      lines: lines.code,
    });
    applyRalToQuote({
      innerCode: inner.code,
      innerName: inner.name,
      outerCode: outer.code,
      outerName: outer.name,
      lineCode: lines.code,
      lineName: lines.name,
      summary: ralSummary,
    });
  };

  return (
    <section
      id="konfigurator-ral"
      className="no-print py-14 lg:py-20 border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Nagłówek sekcji */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1.5">
              02 / KONFIGURATOR KOLORÓW RAL
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Dobierz kolory kortu z pełnej palety {RAL_CLASSIC_COLORS.length} RAL
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4B5563] dark:text-[#B4BCC6]">
              Kliknij próbkę lub wpisz dowolny kod RAL (np. <code className="font-mono">6005</code>, <code className="font-mono">RAL 5022</code>) — kolor zmieni się natychmiast.
            </p>
          </div>

          {/* Przełącznik oświetlenia */}
          <div className="inline-flex border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setLighting("daylight")}
              aria-pressed={lighting === "daylight"}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider cursor-pointer transition-colors ${
                lighting === "daylight"
                  ? "bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114]"
                  : "text-[#4B5563] dark:text-[#B4BCC6] hover:text-[#141619]"
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Dzień</span>
            </button>
            <button
              type="button"
              onClick={() => setLighting("led")}
              aria-pressed={lighting === "led"}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider cursor-pointer transition-colors border-l border-[#E2E0DA] dark:border-[#262C34] ${
                lighting === "led"
                  ? "bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114]"
                  : "text-[#4B5563] dark:text-[#B4BCC6] hover:text-[#141619]"
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hala LED</span>
            </button>
          </div>
        </div>

        {/* Gotowe presety */}
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {COURT_PRESETS.map((preset) => {
            const isSelected = activePresetId === preset.id;
            const pInner = findRalColor(preset.innerCode);
            const pOuter = findRalColor(preset.outerCode);
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`text-left p-3 border transition-colors cursor-pointer flex items-center gap-3 ${
                  isSelected
                    ? "bg-[#141619] dark:bg-[#F5F5F3] text-white dark:text-[#0E1114] border-[#141619] dark:border-[#F5F5F3]"
                    : "bg-[#FFFFFF] dark:bg-[#0E1114] text-[#141619] dark:text-[#F5F5F3] border-[#E2E0DA] dark:border-[#262C34] hover:border-[#123C69] dark:hover:border-[#4A90D9]"
                }`}
              >
                <span className="flex w-8 h-8 shrink-0 border border-white/30 overflow-hidden">
                  <span className="w-1/2 h-full" style={{ backgroundColor: pInner?.hex || "#3472A6" }} />
                  <span className="w-1/2 h-full" style={{ backgroundColor: pOuter?.hex || "#1F3C61" }} />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-xs sm:text-sm truncate">{preset.name}</span>
                  <span className="block font-mono text-[10px] opacity-75">
                    {preset.innerCode.replace("RAL ", "")} / {preset.outerCode.replace("RAL ", "")}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* DUŻY, REALISTYCZNY RZUT KORTU (pełna szerokość) */}
        <div className="mt-5 border border-[#141619]/20 dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114] p-3 sm:p-5 lg:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mb-3">
            <span>PODGLĄD NAWIERZCHNI AKRYLOWEJ (MAT + ZIARNO KWARCOWE)</span>
            <span>ITF: 36,57 m × 18,29 m | DEBEL: 23,77 m × 10,97 m</span>
          </div>

          <div className="w-full overflow-hidden border border-[#E2E0DA] dark:border-[#262C34]">
            <svg
              viewBox="0 0 1000 540"
              className="w-full h-auto block"
              role="img"
              aria-label={`Wizualizacja kolorów kortu: pole gry ${inner.code}, wybieg ${outer.code}, linie ${lines.code}`}
            >
              <defs>
                {/* Naturalne ziarno mineralno-akrylowe (kwarcowe) */}
                <filter id="ral-acrylic-grain" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.72"
                    numOctaves="3"
                    seed="7"
                    result="noise"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.22 0"
                    in="noise"
                    result="monoNoise"
                  />
                  <feBlend mode="overlay" in="SourceGraphic" in2="monoNoise" />
                </filter>

                {/* Drobna tekstura podłoża betonowego wokół kortu */}
                <filter id="ral-apron-grain" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.55"
                    numOctaves="2"
                    seed="12"
                    result="n"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.14 0"
                  />
                </filter>

                {/* Naturalne światło dzienne — lekki gradient kątowy */}
                <linearGradient id="ral-daylight-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.03" />
                  <stop offset="100%" stopColor="#0E1114" stopOpacity="0.20" />
                </linearGradient>

                {/* Hala LED — skupione oświetlenie z opraw sufitowych */}
                <radialGradient id="ral-led-left" cx="30%" cy="50%" r="48%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
                  <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.03" />
                  <stop offset="100%" stopColor="#0A0E14" stopOpacity="0.30" />
                </radialGradient>
                <radialGradient id="ral-led-right" cx="70%" cy="50%" r="48%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
                  <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.03" />
                  <stop offset="100%" stopColor="#0A0E14" stopOpacity="0.30" />
                </radialGradient>

                {/* Cień rzucany przez siatkę */}
                <linearGradient id="ral-net-shadow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0E1114" stopOpacity="0.36" />
                  <stop offset="100%" stopColor="#0E1114" stopOpacity="0" />
                </linearGradient>

                {/* Delikatna winieta matująca */}
                <linearGradient id="ral-outer-depth" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0E1114" stopOpacity="0.10" />
                  <stop offset="12%" stopColor="#0E1114" stopOpacity="0" />
                  <stop offset="88%" stopColor="#0E1114" stopOpacity="0" />
                  <stop offset="100%" stopColor="#0E1114" stopOpacity="0.14" />
                </linearGradient>

                {/* Wzór siatki tenisowej */}
                <pattern id="ral-net-mesh" width="6" height="6" patternUnits="userSpaceOnUse">
                  <path d="M 6 0 L 0 0 0 6" fill="none" stroke="#1F2429" strokeWidth="0.6" opacity="0.55" />
                </pattern>
              </defs>

              {/* Otoczenie betonowe / opaska zewnętrzna */}
              <rect x="0" y="0" width="1000" height="540" fill="#DCD9D0" />
              <rect x="0" y="0" width="1000" height="540" fill="#8C8980" opacity="0.16" filter="url(#ral-apron-grain)" />

              {/* Cień krawężnika wokół kortu */}
              <rect x="66" y="56" width="880" height="440" fill="#0E1114" opacity="0.16" />

              {/* Obramowanie stalowo-betonowe / linia ogrodzenia */}
              <rect x="58" y="48" width="884" height="444" fill="#C9C5BA" stroke="#4B5563" strokeWidth="1.5" />

              {/* WYBIEG (Outer area): 880 × 440 px => dokładnie 2:1 (36,57 m × 18,29 m) */}
              <g filter="url(#ral-acrylic-grain)">
                <rect x="60" y="50" width="880" height="440" fill={outer.hex} />
                {/* POLE GRY (Inner area): 23.77/36.57*880=572, 10.97/18.29*440=264 */}
                <rect x="214" y="138" width="572" height="264" fill={inner.hex} />
              </g>

              {/* Naturalna warstwa matująca (lekko tłumi nasycenie jak prawdziwy pigment akrylowy) */}
              <rect x="60" y="50" width="880" height="440" fill="#E8E4DA" opacity="0.06" />

              {/* Warstwa oświetlenia */}
              {lighting === "daylight" ? (
                <>
                  <rect x="60" y="50" width="880" height="440" fill="url(#ral-daylight-sheen)" />
                  <rect x="60" y="50" width="880" height="440" fill="url(#ral-outer-depth)" />
                </>
              ) : (
                <>
                  <rect x="60" y="50" width="880" height="440" fill="#0B1118" opacity="0.16" />
                  <rect x="60" y="50" width="880" height="440" fill="url(#ral-led-left)" />
                  <rect x="60" y="50" width="880" height="440" fill="url(#ral-led-right)" />
                </>
              )}

              {/* Subtelne cieniowanie przy krawędziach pola gry */}
              <rect
                x="214"
                y="138"
                width="572"
                height="264"
                fill="none"
                stroke="#0E1114"
                strokeOpacity="0.16"
                strokeWidth="3"
              />

              {/* Linie kortu tenisowego (dokładne proporcje ITF) */}
              <g stroke={lines.hex} fill="none" strokeWidth="4" strokeLinecap="square">
                {/* Zewnętrzny obrys debla */}
                <rect x="214" y="138" width="572" height="264" />
                {/* Linie singlowe: 8.23/10.97*264 = 198 => margines 33 px */}
                <line x1="214" y1="171" x2="786" y2="171" />
                <line x1="214" y1="369" x2="786" y2="369" />
                {/* Linie serwisowe: 6.40/23.77*572 = 154 px od siatki (x=500) */}
                <line x1="346" y1="171" x2="346" y2="369" />
                <line x1="654" y1="171" x2="654" y2="369" />
                {/* Środkowa linia serwisowa */}
                <line x1="346" y1="270" x2="654" y2="270" />
                {/* Znaczniki środka linii końcowych */}
                <line x1="214" y1="270" x2="229" y2="270" />
                <line x1="771" y1="270" x2="786" y2="270" />
              </g>

              {/* Cień siatki na nawierzchni */}
              <rect
                x="500"
                y="122"
                width={lighting === "daylight" ? "26" : "10"}
                height="296"
                fill="url(#ral-net-shadow)"
              />

              {/* Siatka tenisowa */}
              <rect x="497" y="120" width="6" height="300" fill="url(#ral-net-mesh)" />
              <line x1="500" y1="120" x2="500" y2="420" stroke="#F4F3EE" strokeWidth="3.5" />
              <line x1="498" y1="120" x2="498" y2="420" stroke="#181A1D" strokeWidth="1" opacity="0.55" />
              {/* Środkowy pas naciągowy */}
              <rect x="496" y="267" width="8" height="6" fill="#F4F3EE" stroke="#141619" strokeWidth="0.6" />
              {/* Słupki siatki z cieniami */}
              <circle cx="504" cy="123" r="6" fill="#0E1114" opacity="0.3" />
              <circle cx="504" cy="423" r="6" fill="#0E1114" opacity="0.3" />
              <circle cx="500" cy="120" r="6" fill="#1F242A" stroke="#F5F5F3" strokeWidth="1.5" />
              <circle cx="500" cy="420" r="6" fill="#1F242A" stroke="#F5F5F3" strokeWidth="1.5" />

              {/* Linie wymiarowe architektoniczne */}
              <g stroke="#2C3035" strokeWidth="1">
                <line x1="60" y1="28" x2="940" y2="28" />
                <line x1="60" y1="20" x2="60" y2="36" />
                <line x1="940" y1="20" x2="940" y2="36" />
                <line x1="28" y1="50" x2="28" y2="490" />
                <line x1="20" y1="50" x2="36" y2="50" />
                <line x1="20" y1="490" x2="36" y2="490" />
              </g>
              <rect x="448" y="16" width="104" height="22" fill="#DCD9D0" />
              <text
                x="500"
                y="31"
                textAnchor="middle"
                fill="#141619"
                style={{ fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700 }}
              >
                36,57 m
              </text>
              <text
                x="19"
                y="270"
                transform="rotate(-90 19 270)"
                textAnchor="middle"
                fill="#141619"
                style={{ fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700 }}
              >
                18,29 m
              </text>

              {/* Dolny pasek legendy na rysunku */}
              <rect x="60" y="502" width="880" height="26" fill="#141619" />
              <text
                x="76"
                y="519"
                fill="#F5F5F3"
                style={{ fontFamily: "var(--font-mono)", fontSize: "11px" }}
              >
                POLE: {inner.code} ({inner.name})   |   WYBIEG: {outer.code} ({outer.name})   |   LINIE: {lines.code}
              </text>
              <text
                x="924"
                y="519"
                textAnchor="end"
                fill="#9CA3AF"
                style={{ fontFamily: "var(--font-mono)", fontSize: "10px" }}
              >
                {lighting === "daylight" ? "ŚWIATŁO DZIENNE" : "HALA LED"}
              </text>
            </svg>
          </div>

          {/* 3 kolumny kontrolek kolorów pod kortem */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <RalZoneControl
              id="ral-input-inner"
              label="01 / Pole gry"
              activeColor={inner}
              quickColors={RAL_INNER_COLORS}
              customValue={customInnerInput}
              onCustomChange={handleCustomInner}
              onPickColor={(c) => {
                setInner(c);
                setCustomInnerInput(c.code);
                setActivePresetId("");
              }}
              placeholder="Wpisz kod, np. 5022 lub zieleń"
            />

            <RalZoneControl
              id="ral-input-outer"
              label="02 / Wybieg"
              activeColor={outer}
              quickColors={RAL_OUTER_COLORS}
              customValue={customOuterInput}
              onCustomChange={handleCustomOuter}
              onPickColor={(c) => {
                setOuter(c);
                setCustomOuterInput(c.code);
                setActivePresetId("");
              }}
              placeholder="Wpisz kod, np. 7035 lub 6009"
            />

            <RalZoneControl
              id="ral-input-lines"
              label="03 / Linie gry"
              activeColor={lines}
              quickColors={RAL_LINE_COLORS}
              customValue={customLineInput}
              onCustomChange={handleCustomLine}
              onPickColor={(c) => {
                setLines(c);
                setCustomLineInput(c.code);
                setActivePresetId("");
              }}
              placeholder="Wpisz kod, np. 9016 lub 1023"
              lineStyle
            />
          </div>

          {/* Pasek podsumowania i akcji */}
          <div className="mt-4 p-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="font-mono text-xs text-[#141619] dark:text-[#F5F5F3]">
              {ralSummary}
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <CopyButton
                value={ralSummary}
                label="Kopiuj RAL"
                ariaLabel="Skopiuj wybrane kody RAL"
              />
              <button
                type="button"
                onClick={handleTransferToQuote}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#B84A27] dark:bg-[#D8623B] text-white font-mono text-xs font-semibold uppercase tracking-wider border border-[#B84A27] dark:border-[#D8623B] hover:bg-[#123C69] hover:border-[#123C69] dark:hover:bg-[#4A90D9] dark:hover:border-[#4A90D9] dark:hover:text-[#0E1114] transition-colors cursor-pointer group"
              >
                <span>Przenieś kolory do wyceny</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
