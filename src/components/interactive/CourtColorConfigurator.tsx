"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  COURT_PRESETS,
  RAL_INNER_COLORS,
  RAL_LINE_COLORS,
  RAL_OUTER_COLORS,
  RalColorOption,
} from "@/data/ralColors";
import { CopyButton } from "@/components/ui/CopyButton";
import { useQuoteConfig } from "@/components/context/QuoteConfigContext";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

export function CourtColorConfigurator() {
  const { applyRalToQuote } = useQuoteConfig();

  const [inner, setInner] = useState<RalColorOption>(RAL_INNER_COLORS[0]); // RAL 5015
  const [outer, setOuter] = useState<RalColorOption>(RAL_OUTER_COLORS[0]); // RAL 5013
  const [lines, setLines] = useState<RalColorOption>(RAL_LINE_COLORS[0]); // RAL 9016
  const [activePresetId, setActivePresetId] = useState<string>("melbourne-blue");

  const [customInnerCode, setCustomInnerCode] = useState("");
  const [customOuterCode, setCustomOuterCode] = useState("");

  const effectiveInnerCode = customInnerCode.trim() ? customInnerCode.trim().toUpperCase() : inner.code;
  const effectiveInnerName = customInnerCode.trim() ? "Własny RAL z palety 200+" : inner.name;
  const effectiveOuterCode = customOuterCode.trim() ? customOuterCode.trim().toUpperCase() : outer.code;
  const effectiveOuterName = customOuterCode.trim() ? "Własny RAL z palety 200+" : outer.name;

  const ralSummary = useMemo(
    () =>
      `Pole gry: ${effectiveInnerCode} (${effectiveInnerName}) | Wybieg: ${effectiveOuterCode} (${effectiveOuterName}) | Linie: ${lines.code} (${lines.name})`,
    [effectiveInnerCode, effectiveInnerName, effectiveOuterCode, effectiveOuterName, lines]
  );

  const applyPreset = (presetId: string) => {
    const preset = COURT_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setCustomInnerCode("");
    setCustomOuterCode("");
    const foundInner = RAL_INNER_COLORS.find((c) => c.code === preset.innerCode);
    const foundOuter = RAL_OUTER_COLORS.find((c) => c.code === preset.outerCode);
    const foundLine = RAL_LINE_COLORS.find((c) => c.code === preset.lineCode);
    if (foundInner) setInner(foundInner);
    if (foundOuter) setOuter(foundOuter);
    if (foundLine) setLines(foundLine);
  };

  const handleTransferToQuote = () => {
    trackEvent("apply_ral_to_quote", {
      inner: effectiveInnerCode,
      outer: effectiveOuterCode,
      lines: lines.code,
    });
    applyRalToQuote({
      innerCode: effectiveInnerCode,
      innerName: effectiveInnerName,
      outerCode: effectiveOuterCode,
      outerName: effectiveOuterName,
      lineCode: lines.code,
      lineName: lines.name,
      summary: ralSummary,
    });
  };

  return (
    <section
      id="konfigurator-ral"
      className="no-print py-16 lg:py-24 border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Nagłówek sekcji */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
              04 / KONFIGURATOR KOLORYSTYKI RAL
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Dobierz kolorystykę kortu z palety 200+ RAL
            </h2>
            <p className="mt-3 text-base text-[#4B5563] dark:text-[#B4BCC6] max-w-2xl">
              Niezależny dobór barwy pola gry, wybiegu i linii na rzucie kortu w proporcjach turniejowych ITF. Wybrany zestaw skopiujesz jednym kliknięciem lub przeniesiesz wprost do wyceny.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:items-end lg:justify-end">
            <div className="font-mono text-xs text-[#4B5563] dark:text-[#B4BCC6] border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] px-3 py-2">
              WYMIAR CAŁKOWITY KORTU: 36,57 m × 18,29 m
            </div>
          </div>
        </div>

        {/* Presety jednym kliknięciem */}
        <div className="mt-8">
          <div className="font-mono text-xs uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6] mb-3">
            Gotowe konfiguracje turniejowe:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {COURT_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className={`text-left p-4 border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#141619] dark:bg-[#F5F5F3] text-white dark:text-[#0E1114] border-[#141619] dark:border-[#F5F5F3]"
                      : "bg-[#FFFFFF] dark:bg-[#0E1114] text-[#141619] dark:text-[#F5F5F3] border-[#E2E0DA] dark:border-[#262C34] hover:border-[#123C69] dark:hover:border-[#4A90D9]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-sm">{preset.name}</span>
                    <span className="font-mono text-[10px] opacity-80">
                      {preset.innerCode} / {preset.outerCode}
                    </span>
                  </div>
                  <p
                    className={`text-xs ${
                      isSelected ? "text-white/80 dark:text-[#0E1114]/80" : "text-[#4B5563] dark:text-[#B4BCC6]"
                    }`}
                  >
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rzut kortu SVG (7 kolumn) + Kontrolki kolorów (5 kolumn) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
          {/* Widok kortu z góry (proporcje ITF: 36.57 x 18.29 => 2:1) */}
          <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-[#E2E0DA] dark:border-[#262C34] flex flex-col justify-between">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mb-4">
              <span>RZUT KORTU Z GÓRY (PROPORCJE ITF)</span>
              <span>DEBEL: 23,77 m × 10,97 m</span>
            </div>

            <div className="w-full">
              <svg
                viewBox="0 0 800 440"
                className="w-full h-auto border border-[#E2E0DA] dark:border-[#262C34]"
                role="img"
                aria-label={`Wizualizacja kolorów kortu: pole gry ${effectiveInnerCode}, wybieg ${effectiveOuterCode}, linie ${lines.code}`}
              >
                {/* Tło techniczne wokół ogrodzenia */}
                <rect x="0" y="0" width="800" height="440" fill="#EAE8E1" />

                {/* Wybieg (Outer court area): 36.57m x 18.29m => przeskalowane na 700 x 350 od x=50, y=45 */}
                <rect
                  x="50"
                  y="45"
                  width="700"
                  height="350"
                  fill={outer.hex}
                  stroke="#141619"
                  strokeWidth="2"
                />

                {/* Pole gry (Inner court): 23.77m x 10.97m => szer: 700*(23.77/36.57)=455, wys: 350*(10.97/18.29)=210 */}
                {/* Wycentrowane na x=172.5, y=115 */}
                <rect x="172.5" y="115" width="455" height="210" fill={inner.hex} />

                {/* Linie kortu tenisowego */}
                <g stroke={lines.hex} fill="none" strokeWidth="3.2">
                  {/* Zewnętrzny obrys debla */}
                  <rect x="172.5" y="115" width="455" height="210" />
                  {/* Korytarze deblowe: singiel 8.23m => 210*(8.23/10.97)=157.5 => odsunięcie 26.25 z góry i z dołu */}
                  <line x1="172.5" y1="141.25" x2="627.5" y2="141.25" />
                  <line x1="172.5" y1="298.75" x2="627.5" y2="298.75" />
                  {/* Linie serwisowe: 6.40m od siatki => 455*(6.40/23.77)=122.5 */}
                  <line x1="277.5" y1="141.25" x2="277.5" y2="298.75" />
                  <line x1="522.5" y1="141.25" x2="522.5" y2="298.75" />
                  {/* Środkowa linia serwisowa */}
                  <line x1="277.5" y1="220" x2="522.5" y2="220" />
                  {/* Znaczniki środka linii końcowych */}
                  <line x1="172.5" y1="220" x2="184" y2="220" />
                  <line x1="616" y1="220" x2="627.5" y2="220" />
                </g>

                {/* Siatka tenisowa w osi kortu (x = 400) */}
                <line
                  x1="400"
                  y1="100"
                  x2="400"
                  y2="340"
                  stroke="#141619"
                  strokeWidth="4"
                  strokeDasharray="6 3"
                />
                <circle cx="400" cy="100" r="4.5" fill="#141619" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx="400" cy="340" r="4.5" fill="#141619" stroke="#FFFFFF" strokeWidth="1.5" />

                {/* Linie wymiarowe architektoniczne */}
                <g stroke="#141619" strokeWidth="1">
                  {/* Wymiar poziomy 36,57 m */}
                  <line x1="50" y1="26" x2="750" y2="26" />
                  <line x1="50" y1="20" x2="50" y2="32" />
                  <line x1="750" y1="20" x2="750" y2="32" />
                  {/* Wymiar pionowy 18,29 m */}
                  <line x1="26" y1="45" x2="26" y2="395" />
                  <line x1="20" y1="45" x2="32" y2="45" />
                  <line x1="20" y1="395" x2="32" y2="395" />
                </g>
                <rect x="355" y="16" width="90" height="18" fill="#EAE8E1" />
                <text
                  x="400"
                  y="29"
                  textAnchor="middle"
                  fill="#141619"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "11px", fontWeight: 600 }}
                >
                  36,57 m
                </text>
                <text
                  x="19"
                  y="220"
                  transform="rotate(-90 19 220)"
                  textAnchor="middle"
                  fill="#141619"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "11px", fontWeight: 600 }}
                >
                  18,29 m
                </text>

                {/* Dolne oznaczenia wybranych RAL */}
                <rect x="50" y="406" width="700" height="24" fill="#FFFFFF" stroke="#C8C4BA" strokeWidth="1" />
                <text
                  x="62"
                  y="422"
                  fill="#141619"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "10.5px" }}
                >
                  POLE: {effectiveInnerCode} | WYBIEG: {effectiveOuterCode} | LINIE: {lines.code}
                </text>
              </svg>
            </div>

            {/* Pasek podsumowania i kopiowania RAL */}
            <div className="mt-5 p-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="font-mono text-xs text-[#141619] dark:text-[#F5F5F3]">
                {ralSummary}
              </div>
              <CopyButton
                value={ralSummary}
                label="Kopiuj kody RAL"
                ariaLabel="Skopiuj wybrane kody RAL"
                className="shrink-0"
              />
            </div>
          </div>

          {/* Prawa kolumna: Niezależny wybór 3 stref */}
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* 1. Pole gry */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#141619] dark:text-[#F5F5F3]">
                    01 / Kolor pola gry
                  </span>
                  <span className="font-mono text-xs text-[#123C69] dark:text-[#4A90D9]">
                    {effectiveInnerCode}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {RAL_INNER_COLORS.map((color) => {
                    const selected = !customInnerCode && inner.code === color.code;
                    return (
                      <button
                        key={color.code}
                        type="button"
                        onClick={() => {
                          setInner(color);
                          setCustomInnerCode("");
                          setActivePresetId("");
                        }}
                        title={`${color.code} ${color.name}`}
                        aria-label={`Pole gry ${color.code} ${color.name}`}
                        className={`p-1.5 border text-left transition-colors cursor-pointer ${
                          selected
                            ? "border-[#141619] dark:border-[#F5F5F3] bg-[#F6F5F2] dark:bg-[#151A20]"
                            : "border-[#E2E0DA] dark:border-[#262C34] hover:border-[#123C69]"
                        }`}
                      >
                        <div
                          className="h-6 w-full flex items-center justify-center mb-1"
                          style={{ backgroundColor: color.hex }}
                        >
                          {selected && <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />}
                        </div>
                        <span className="block font-mono text-[10px] text-[#141619] dark:text-[#F5F5F3]">
                          {color.code}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2">
                  <input
                    type="text"
                    value={customInnerCode}
                    onChange={(e) => {
                      setCustomInnerCode(e.target.value);
                      setActivePresetId("");
                    }}
                    placeholder="Lub wpisz dowolny kod z 200+ RAL (np. RAL 5022)"
                    aria-label="Własny kod RAL dla pola gry"
                    className="w-full px-3 py-1.5 font-mono text-xs border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] placeholder:text-[#6B7280] focus:border-[#123C69] focus:outline-none"
                  />
                </div>
              </div>

              {/* 2. Wybieg */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#141619] dark:text-[#F5F5F3]">
                    02 / Kolor wybiegu
                  </span>
                  <span className="font-mono text-xs text-[#123C69] dark:text-[#4A90D9]">
                    {effectiveOuterCode}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {RAL_OUTER_COLORS.map((color) => {
                    const selected = !customOuterCode && outer.code === color.code;
                    return (
                      <button
                        key={color.code}
                        type="button"
                        onClick={() => {
                          setOuter(color);
                          setCustomOuterCode("");
                          setActivePresetId("");
                        }}
                        title={`${color.code} ${color.name}`}
                        aria-label={`Wybieg ${color.code} ${color.name}`}
                        className={`p-1.5 border text-left transition-colors cursor-pointer ${
                          selected
                            ? "border-[#141619] dark:border-[#F5F5F3] bg-[#F6F5F2] dark:bg-[#151A20]"
                            : "border-[#E2E0DA] dark:border-[#262C34] hover:border-[#123C69]"
                        }`}
                      >
                        <div
                          className="h-6 w-full flex items-center justify-center mb-1"
                          style={{ backgroundColor: color.hex }}
                        >
                          {selected && <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />}
                        </div>
                        <span className="block font-mono text-[10px] text-[#141619] dark:text-[#F5F5F3]">
                          {color.code}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2">
                  <input
                    type="text"
                    value={customOuterCode}
                    onChange={(e) => {
                      setCustomOuterCode(e.target.value);
                      setActivePresetId("");
                    }}
                    placeholder="Lub wpisz dowolny kod z 200+ RAL (np. RAL 7035)"
                    aria-label="Własny kod RAL dla wybiegu"
                    className="w-full px-3 py-1.5 font-mono text-xs border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] placeholder:text-[#6B7280] focus:border-[#123C69] focus:outline-none"
                  />
                </div>
              </div>

              {/* 3. Linie */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#141619] dark:text-[#F5F5F3]">
                    03 / Kolor linii gry
                  </span>
                  <span className="font-mono text-xs text-[#123C69] dark:text-[#4A90D9]">
                    {lines.code}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {RAL_LINE_COLORS.map((color) => {
                    const selected = lines.code === color.code;
                    return (
                      <button
                        key={color.code}
                        type="button"
                        onClick={() => {
                          setLines(color);
                          setActivePresetId("");
                        }}
                        title={`${color.code} ${color.name}`}
                        aria-label={`Linie ${color.code} ${color.name}`}
                        className={`p-1.5 border text-left transition-colors cursor-pointer ${
                          selected
                            ? "border-[#141619] dark:border-[#F5F5F3] bg-[#F6F5F2] dark:bg-[#151A20]"
                            : "border-[#E2E0DA] dark:border-[#262C34] hover:border-[#123C69]"
                        }`}
                      >
                        <div
                          className="h-5 w-full border border-[#C8C4BA] flex items-center justify-center mb-1"
                          style={{ backgroundColor: color.hex }}
                        >
                          {selected && (
                            <Check
                              className={`w-3 h-3 ${color.isLightText ? "text-white" : "text-[#141619]"}`}
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <span className="block font-mono text-[10px] text-[#141619] dark:text-[#F5F5F3]">
                          {color.code}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CTA Przenieś kolory do wyceny */}
            <div className="pt-4 border-t border-[#E2E0DA] dark:border-[#262C34]">
              <button
                type="button"
                onClick={handleTransferToQuote}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#B84A27] dark:bg-[#D8623B] text-white font-mono text-xs font-semibold uppercase tracking-wider border border-[#B84A27] dark:border-[#D8623B] hover:bg-[#123C69] hover:border-[#123C69] dark:hover:bg-[#4A90D9] dark:hover:border-[#4A90D9] dark:hover:text-[#0E1114] transition-colors cursor-pointer group"
              >
                <span>Przenieś kolory do wyceny</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
