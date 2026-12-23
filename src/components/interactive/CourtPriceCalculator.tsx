"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Calculator, Clock } from "lucide-react";
import type { PricingConfig, PricingSystemOption } from "@/lib/cms-types";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

interface CourtPriceCalculatorProps {
  pricing: PricingConfig;
}

const AREA_PRESETS = [
  { label: "1 kort tenisowy", m2: 670 },
  { label: "2 korty", m2: 1340 },
  { label: "3 korty", m2: 2010 },
  { label: "1 kort padla", m2: 200 },
];

function formatPln(amount: number): string {
  return new Intl.NumberFormat("pl-PL", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

function estimateDays(system: PricingSystemOption, areaM2: number): { min: number; max: number } {
  const baseArea = Math.max(100, system.defaultAreaM2 || 670);
  const courts = Math.max(0.5, areaM2 / baseArea);

  if (courts <= 1.05) {
    return {
      min: Math.max(1, Math.round(system.daysMinPerCourt * Math.max(0.75, courts))),
      max: Math.max(2, Math.round(system.daysMaxPerCourt * Math.max(0.75, courts))),
    };
  }

  // Przy kilku kortach brygada pracuje równolegle — czas rośnie wolniej niż liniowo
  const min = Math.max(
    system.daysMinPerCourt,
    Math.round(system.daysMinPerCourt * (1 + (courts - 1) * 0.55))
  );
  const max = Math.max(
    min + 1,
    Math.round(system.daysMaxPerCourt * (1 + (courts - 1) * 0.6))
  );
  return { min, max };
}

export function CourtPriceCalculator({ pricing }: CourtPriceCalculatorProps) {
  const systems = pricing.systems;
  const [selectedId, setSelectedId] = useState<string>(systems[0]?.id ?? "");
  const [areaM2, setAreaM2] = useState<number>(
    systems[0]?.defaultAreaM2 ?? pricing.standardCourtAreaM2 ?? 670
  );

  const selectedSystem = useMemo(
    () => systems.find((s) => s.id === selectedId) ?? systems[0],
    [systems, selectedId]
  );

  const safeArea = Number.isFinite(areaM2) && areaM2 > 0 ? Math.min(20000, Math.round(areaM2)) : 0;

  const estimatedPrice = selectedSystem ? safeArea * selectedSystem.pricePerM2 : 0;
  const estimatedDays = selectedSystem
    ? estimateDays(selectedSystem, Math.max(50, safeArea))
    : { min: 5, max: 10 };

  if (!selectedSystem) return null;

  const handleSystemChange = (sys: PricingSystemOption) => {
    setSelectedId(sys.id);
    // Przy przełączeniu na padel podpowiedz 200 m², a dla kortu tenisowego 670 m²
    if (sys.id.includes("padel") && areaM2 >= 600) {
      setAreaM2(sys.defaultAreaM2 || 200);
    } else if (!sys.id.includes("padel") && areaM2 <= 250) {
      setAreaM2(sys.defaultAreaM2 || 670);
    }
  };

  const handleTransferToForm = () => {
    const summary = {
      systemName: selectedSystem.name,
      areaM2: safeArea,
      pricePerM2: selectedSystem.pricePerM2,
      estimatedPrice,
      daysRange: `${estimatedDays.min}–${estimatedDays.max} dni roboczych`,
    };

    trackEvent("apply_calculator_to_quote", {
      system: selectedSystem.id,
      area_m2: safeArea,
    });

    window.dispatchEvent(new CustomEvent("resitop-calc-applied", { detail: summary }));

    const el = document.getElementById("wycena");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="kalkulator"
      className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1.5">
              07 / KALKULATOR ORIENTACYJNY
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Wyceń swój kort (m² × stawka) i czas prac
            </h2>
          </div>
          <div className="font-mono text-xs text-[#4B5563] dark:text-[#B4BCC6]">
            Ceny netto — wycena wiążąca w 24h
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 border border-[#E2E0DA] dark:border-[#262C34]">
          {/* Lewa kolumna: wybór systemu i metrażu */}
          <div className="lg:col-span-7 p-5 sm:p-7 space-y-6 bg-[#F6F5F2] dark:bg-[#151A20]">
            {/* 1. Wybór systemu */}
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider font-semibold text-[#141619] dark:text-[#F5F5F3] mb-3">
                1. Wybierz rodzaj nawierzchni / usługi
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {systems.map((sys) => {
                  const active = sys.id === selectedSystem.id;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => handleSystemChange(sys)}
                      className={`text-left p-3.5 border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] border-[#123C69] dark:border-[#4A90D9]"
                          : "bg-[#FFFFFF] dark:bg-[#0E1114] text-[#141619] dark:text-[#F5F5F3] border-[#E2E0DA] dark:border-[#262C34] hover:border-[#123C69] dark:hover:border-[#4A90D9]"
                      }`}
                    >
                      <div className="font-bold text-sm">{sys.shortLabel}</div>
                      <div
                        className={`mt-1 flex items-center justify-between font-mono text-[11px] ${
                          active ? "text-white/90 dark:text-[#0E1114]/90" : "text-[#4B5563] dark:text-[#B4BCC6]"
                        }`}
                      >
                        <span>{formatPln(sys.pricePerM2)} zł/m²</span>
                        <span>
                          {sys.daysMinPerCourt}–{sys.daysMaxPerCourt} dni / kort
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                {selectedSystem.note}
              </p>
            </div>

            {/* 2. Powierzchnia m² */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label
                  htmlFor="calc-area-input"
                  className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#141619] dark:text-[#F5F5F3]"
                >
                  2. Powierzchnia inwestycji (m²)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {AREA_PRESETS.map((p) => (
                    <button
                      key={p.m2}
                      type="button"
                      onClick={() => setAreaM2(p.m2)}
                      className={`px-2.5 py-1 font-mono text-[10px] uppercase border cursor-pointer transition-colors ${
                        safeArea === p.m2
                          ? "bg-[#141619] dark:bg-[#F5F5F3] text-white dark:text-[#0E1114] border-[#141619] dark:border-[#F5F5F3]"
                          : "bg-[#FFFFFF] dark:bg-[#0E1114] text-[#4B5563] dark:text-[#B4BCC6] border-[#E2E0DA] dark:border-[#262C34] hover:border-[#141619]"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center border border-[#141619] dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114] shrink-0 sm:w-44">
                  <input
                    id="calc-area-input"
                    type="number"
                    min={50}
                    max={20000}
                    step={10}
                    value={areaM2 || ""}
                    onChange={(e) => setAreaM2(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 font-mono text-base font-bold bg-transparent text-[#141619] dark:text-[#F5F5F3] focus:outline-none"
                  />
                  <span className="px-3 py-2.5 border-l border-[#E2E0DA] dark:border-[#262C34] font-mono text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                    m²
                  </span>
                </div>

                <input
                  type="range"
                  min={100}
                  max={4000}
                  step={10}
                  value={Math.min(4000, Math.max(100, safeArea))}
                  onChange={(e) => setAreaM2(Number(e.target.value))}
                  aria-label="Suwak powierzchni w metrach kwadratowych"
                  className="w-full accent-[#123C69] dark:accent-[#4A90D9] cursor-pointer"
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#4B5563] dark:text-[#B4BCC6]">
                <span>100 m²</span>
                <span>1 kort ≈ 670 m²</span>
                <span>4 000 m²</span>
              </div>
            </div>
          </div>

          {/* Prawa kolumna: wynik wyceny */}
          <div className="lg:col-span-5 bg-[#123C69] dark:bg-[#0E243B] text-white p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#123C69]">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/20 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/80">
                  <Calculator className="w-3.5 h-3.5 text-[#F4A582]" aria-hidden="true" />
                  <span>Szacunkowy wynik</span>
                </span>
                <span className="font-mono text-[11px] text-white/75">
                  {selectedSystem.shortLabel}
                </span>
              </div>

              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-white/70">
                  Orientacyjny koszt netto
                </span>
                <div className="mt-1 text-3xl sm:text-5xl font-extrabold tracking-tight">
                  {formatPln(estimatedPrice)}{" "}
                  <span className="text-lg font-mono font-normal text-white/80">zł</span>
                </div>
                <div className="mt-1.5 font-mono text-xs text-white/75">
                  {formatPln(safeArea)} m² × {formatPln(selectedSystem.pricePerM2)} zł/m² netto
                </div>
              </div>

              <div className="p-4 border border-white/20 bg-white/10">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#F4A582]">
                  <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Oczekiwany czas realizacji</span>
                </div>
                <div className="mt-1 text-xl sm:text-2xl font-bold">
                  ok. {estimatedDays.min}–{estimatedDays.max} dni roboczych
                </div>
                <div className="mt-1 text-xs text-white/75">
                  Na przygotowanej, równej podbudowie.
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-white/70">
                Wycena ma charakter orientacyjny (bez kosztów ewentualnej podbudowy, transportu i VAT). Dokładny kosztorys przygotujemy w 24h robocze.
              </p>
            </div>

            <button
              type="button"
              onClick={handleTransferToForm}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#B84A27] hover:bg-[#D8623B] text-white font-mono text-xs font-semibold uppercase tracking-wider border border-[#B84A27] hover:border-[#D8623B] transition-colors cursor-pointer group"
            >
              <span>Przenieś wycenę do formularza</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
