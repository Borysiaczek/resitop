"use client";

import { useEffect, useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Minimize2,
  Printer,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { SYSTEM_VARIANTS, SystemVariantId } from "@/data/systems";
import { COMPANY } from "@/data/company";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

const VARIANT_ORDER: SystemVariantId[] = ["komfort-4mm", "standard-itf", "renowacyjny"];

const TOPCOAT_SWATCHES = [
  { code: "RAL 5013", label: "Granat", hex: "#1F3C61", stroke: "#10243C" },
  { code: "RAL 5015", label: "Błękit", hex: "#3472A6", stroke: "#1C486C" },
  { code: "RAL 6005", label: "Zieleń", hex: "#214D39", stroke: "#112D20" },
  { code: "RAL 8004", label: "Terakota", hex: "#9E5338", stroke: "#63311F" },
];

function shadeHex(hex: string, percent: number): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + Math.round(2.55 * percent)));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + Math.round(2.55 * percent)));
  const b = Math.min(255, Math.max(0, (num & 255) + Math.round(2.55 * percent)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// Rzutowanie punktu (a, b) ∈ [0, 1]² na górną płaszczyznę płyty izometrycznej
// u = (210, -62) oś długości kortu (a), v = (182, 48) oś szerokości kortu (b)
function isoPoint(leftX: number, topY: number, a: number, b: number) {
  return {
    x: leftX + a * 210 + b * 182,
    y: topY + a * -62 + b * 48,
  };
}

function getSlabThickness(
  idx: number,
  layer: { patternType?: "concrete" | "rubber" | "solid"; isLinesLayer?: boolean },
  exploded: boolean
) {
  if (layer.isLinesLayer) return 4;
  if (idx === 0) return 38;
  if (layer.patternType === "rubber") return 22;
  return exploded ? 16 : 13;
}

function CourtLinesGeometry({ leftX, topY }: { leftX: number; topY: number }) {
  // Marginesy wybiegu wokół pola gry
  const a0 = 0.09;
  const a1 = 0.91;
  const b0 = 0.14;
  const b1 = 0.86;
  // Korytarze deblowe (12,5% szerokości z każdej strony)
  const bS0 = 0.23;
  const bS1 = 0.77;
  // Linie serwisowe (23% długości kortu od linii końcowych)
  const aSrv0 = a0 + (a1 - a0) * 0.23;
  const aSrv1 = a1 - (a1 - a0) * 0.23;
  const bMid = 0.5;
  const aMid = 0.5;

  const p = (a: number, b: number) => isoPoint(leftX, topY, a, b);
  const dblOutline = [p(a0, b0), p(a1, b0), p(a1, b1), p(a0, b1)]
    .map((pt) => `${pt.x},${pt.y}`)
    .join(" ");

  const s0Start = p(a0, bS0);
  const s0End = p(a1, bS0);
  const s1Start = p(a0, bS1);
  const s1End = p(a1, bS1);

  const srv0Start = p(aSrv0, bS0);
  const srv0End = p(aSrv0, bS1);
  const srv1Start = p(aSrv1, bS0);
  const srv1End = p(aSrv1, bS1);

  const centerSrvStart = p(aSrv0, bMid);
  const centerSrvEnd = p(aSrv1, bMid);

  const mark0Start = p(a0, bMid);
  const mark0End = p(a0 + 0.035, bMid);
  const mark1Start = p(a1 - 0.035, bMid);
  const mark1End = p(a1, bMid);

  const netStart = p(aMid, b0 - 0.04);
  const netEnd = p(aMid, b1 + 0.04);

  return (
    <>
      <polygon points={dblOutline} fill="none" />
      <line x1={s0Start.x} y1={s0Start.y} x2={s0End.x} y2={s0End.y} />
      <line x1={s1Start.x} y1={s1Start.y} x2={s1End.x} y2={s1End.y} />
      <line x1={srv0Start.x} y1={srv0Start.y} x2={srv0End.x} y2={srv0End.y} />
      <line x1={srv1Start.x} y1={srv1Start.y} x2={srv1End.x} y2={srv1End.y} />
      <line
        x1={centerSrvStart.x}
        y1={centerSrvStart.y}
        x2={centerSrvEnd.x}
        y2={centerSrvEnd.y}
      />
      <line x1={mark0Start.x} y1={mark0Start.y} x2={mark0End.x} y2={mark0End.y} />
      <line x1={mark1Start.x} y1={mark1Start.y} x2={mark1End.x} y2={mark1End.y} />
      {/* Subtelna linia siatki i słupki */}
      <line
        x1={netStart.x}
        y1={netStart.y}
        x2={netEnd.x}
        y2={netEnd.y}
        strokeDasharray="3 3"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <circle cx={netStart.x} cy={netStart.y} r="1.8" opacity="0.7" />
      <circle cx={netEnd.x} cy={netEnd.y} r="1.8" opacity="0.7" />
    </>
  );
}

export function SystemCrossSection() {
  const [activeVariantId, setActiveVariantId] = useState<SystemVariantId>("komfort-4mm");
  const variant = SYSTEM_VARIANTS[activeVariantId];
  const [activeLayerId, setActiveLayerId] = useState<string>(
    variant.layers[variant.layers.length - 1].id
  );
  const [hoveredLayerId, setHoveredLayerId] = useState<string | null>(null);
  const [exploded, setExploded] = useState(true);
  const [topcoatIdx, setTopcoatIdx] = useState(0);

  const selectedTopcoat = TOPCOAT_SWATCHES[topcoatIdx];

  useEffect(() => {
    const cleanupPrint = () => {
      delete document.body.dataset.printMode;
    };
    window.addEventListener("afterprint", cleanupPrint);
    return () => window.removeEventListener("afterprint", cleanupPrint);
  }, []);

  const handleSelectVariant = (id: SystemVariantId) => {
    setActiveVariantId(id);
    const layers = SYSTEM_VARIANTS[id].layers;
    setActiveLayerId(layers[layers.length - 1].id);
    setHoveredLayerId(null);
  };

  const activeLayerIndex = Math.max(
    0,
    variant.layers.findIndex((l) => l.id === activeLayerId)
  );
  const activeLayer = variant.layers[activeLayerIndex] || variant.layers[variant.layers.length - 1];
  const focusedId = hoveredLayerId ?? activeLayer.id;

  const stepLayer = (delta: -1 | 1) => {
    const nextIdx = (activeLayerIndex + delta + variant.layers.length) % variant.layers.length;
    setActiveLayerId(variant.layers[nextIdx].id);
  };

  const handlePrintSpec = () => {
    trackEvent("print_cross_section", { system: variant.id });
    document.body.dataset.printMode = "spec";
    window.print();
    setTimeout(() => {
      delete document.body.dataset.printMode;
    }, 1500);
  };

  const layerGap = exploded ? 56 : 26;
  const baseStartY = exploded ? 392 : 316;

  return (
    <section
      id="przekroj-systemu"
      className="py-14 lg:py-20 border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
    >
      {/* CZĘŚĆ WIDOCZNA NA EKRANIE */}
      <div className="screen-only-spec max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Nagłówek sekcji */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1.5">
              05 / DOKUMENTACJA KONSTRUKCYJNA
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Interaktywny przekrój systemu
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4B5563] dark:text-[#B4BCC6] max-w-2xl">
              Rozsuń warstwy, zmień kolor powłoki i przejdź od podbudowy po linie turniejowe.
            </p>
          </div>
          <button
            type="button"
            onClick={handlePrintSpec}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#141619] dark:border-[#39424E] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#141619] hover:text-white dark:hover:bg-[#F5F5F3] dark:hover:text-[#0E1114] transition-colors cursor-pointer self-start lg:self-auto"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Drukuj kartę A4</span>
          </button>
        </div>

        {/* Zakładki wariantów */}
        <div
          role="tablist"
          aria-label="Warianty systemu nawierzchni"
          className="mt-6 grid grid-cols-1 md:grid-cols-3 border border-[#E2E0DA] dark:border-[#262C34] divide-y md:divide-y-0 md:divide-x divide-[#E2E0DA] dark:divide-[#262C34]"
        >
          {VARIANT_ORDER.map((id) => {
            const item = SYSTEM_VARIANTS[id];
            const isSelected = id === activeVariantId;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleSelectVariant(id)}
                className={`text-left px-5 py-4 transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114]"
                    : "bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] hover:bg-[#EEECE6] dark:hover:bg-[#1B222A]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      isSelected
                        ? "text-white/85 dark:text-[#0E1114]/80"
                        : "text-[#4B5563] dark:text-[#B4BCC6]"
                    }`}
                  >
                    {item.code} • {item.executionTime}
                  </span>
                  {item.hasItfCertificate && (
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border font-semibold ${
                        isSelected
                          ? "border-white text-white dark:border-[#0E1114] dark:text-[#0E1114]"
                          : "border-[#1B5E3A] text-[#1B5E3A] dark:border-[#38A169] dark:text-[#38A169]"
                      }`}
                    >
                      ITF Cat. 3
                    </span>
                  )}
                </div>
                <div className="font-bold text-sm sm:text-base">{item.tabLabel}</div>
              </button>
            );
          })}
        </div>

        {/* 3 wizualne wskaźniki parametrów systemu */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] divide-y md:divide-y-0 md:divide-x divide-[#E2E0DA] dark:divide-[#262C34]">
          <div className="p-4 space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1B5E3A] dark:text-[#38A169]" aria-hidden="true" />
                Amortyzacja stawów
              </span>
              <span className="text-[#141619] dark:text-[#F5F5F3] font-semibold">
                {variant.cushioningLabel}
              </span>
            </div>
            <div className="h-2 w-full bg-[#E2E0DA] dark:bg-[#262C34] overflow-hidden">
              <div
                className="h-full bg-[#1B5E3A] dark:bg-[#38A169] transition-all duration-500"
                style={{ width: `${variant.cushioningScore}%` }}
              />
            </div>
          </div>

          <div className="p-4 flex items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6]">
                <Zap className="w-3.5 h-3.5 text-[#123C69] dark:text-[#4A90D9]" aria-hidden="true" />
                Szybkość gry
              </span>
              <div className="text-sm font-bold text-[#141619] dark:text-[#F5F5F3] mt-0.5">
                {variant.speedLabel}
              </div>
            </div>
            {variant.hasItfCertificate ? (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#1B5E3A] text-white font-mono text-[10px] uppercase font-semibold shrink-0">
                <Award className="w-3 h-3" aria-hidden="true" />
                ITF
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-1 border border-[#123C69] dark:border-[#4A90D9] text-[#123C69] dark:text-[#4A90D9] font-mono text-[10px] uppercase shrink-0">
                <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                EN 14836
              </span>
            )}
          </div>

          <div className="p-4 flex items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6]">
                <Clock className="w-3.5 h-3.5 text-[#B84A27] dark:text-[#D8623B]" aria-hidden="true" />
                Czas i trwałość
              </span>
              <div className="text-sm font-bold text-[#141619] dark:text-[#F5F5F3] mt-0.5">
                {variant.executionTime} • {variant.durabilityLabel}
              </div>
            </div>
          </div>
        </div>

        {/* Główny układ: Rysunek 3D (7 kolumn) + Sterowanie i szczegóły (5 kolumn) */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 border border-[#E2E0DA] dark:border-[#262C34]">
          {/* Lewa strona: Interaktywny przekrój izometryczny 3D */}
          <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#E2E0DA] dark:border-[#262C34] blueprint-grid bg-[#FFFFFF] dark:bg-[#0E1114] flex flex-col justify-between">
            {/* Pasek interaktywnych kontrolek nad rysunkiem */}
            <div className="px-4 sm:px-5 py-3 border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2]/90 dark:bg-[#151A20]/90 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#141619] dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114] text-[#141619] dark:text-[#F5F5F3] font-mono text-[11px] uppercase tracking-wider font-semibold hover:bg-[#123C69] hover:text-white hover:border-[#123C69] transition-colors cursor-pointer"
                >
                  {exploded ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Złóż przekrój</span>
                    </>
                  ) : (
                    <>
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Rozsuń warstwy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Podgląd koloru powłoki górnej */}
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6]">
                  Kolor gry:
                </span>
                <div className="flex items-center gap-1">
                  {TOPCOAT_SWATCHES.map((sw, idx) => (
                    <button
                      key={sw.code}
                      type="button"
                      onClick={() => setTopcoatIdx(idx)}
                      title={`${sw.code} — ${sw.label}`}
                      aria-label={`Ustaw kolor warstwy wierzchniej: ${sw.code} ${sw.label}`}
                      className={`w-6 h-6 border transition-transform cursor-pointer ${
                        idx === topcoatIdx
                          ? "border-[#B84A27] scale-110 ring-1 ring-[#B84A27]"
                          : "border-[#141619]/30 dark:border-white/30 hover:scale-105"
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Rysunek SVG 3D */}
            <div className="p-3 sm:p-5 lg:p-6">
              <svg
                viewBox="0 0 720 455"
                className="w-full h-auto select-none"
                role="img"
                aria-label={`Interaktywny przekrój 3D dla wariantu ${variant.fullName}`}
              >
                <defs>
                  {/* Tekstura kruszywa betonowego */}
                  <pattern
                    id="iso-concrete-pattern"
                    width="14"
                    height="14"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="3" cy="4" r="1.1" fill="#6E6A60" opacity="0.55" />
                    <circle cx="10" cy="3" r="0.8" fill="#4E4B43" opacity="0.4" />
                    <circle cx="8" cy="10" r="1.2" fill="#8C877C" opacity="0.5" />
                    <path d="M2 11 L5 9" stroke="#5A574F" strokeWidth="0.7" opacity="0.4" />
                  </pattern>

                  {/* Tekstura granulatu gumowego SBR */}
                  <pattern
                    id="iso-rubber-pattern"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="8" height="8" fill="#262C33" />
                    <circle cx="2" cy="2" r="1.1" fill="#4F5864" />
                    <circle cx="6" cy="5" r="1.0" fill="#111418" />
                    <circle cx="3" cy="6.5" r="0.8" fill="#6B7480" />
                    <circle cx="6.5" cy="1.8" r="0.7" fill="#3B434D" />
                  </pattern>

                  {/* Delikatne ziarno kwarcowo-akrylowe na górnej płycie */}
                  <filter id="iso-acrylic-grain" x="0%" y="0%" width="100%" height="100%">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.85"
                      numOctaves="2"
                      seed="4"
                      result="noise"
                    />
                    <feColorMatrix
                      type="matrix"
                      values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.16 0"
                      in="noise"
                      result="mono"
                    />
                    <feBlend mode="overlay" in="SourceGraphic" in2="mono" />
                  </filter>

                  {/* Cień rzucany pod całą bryłą */}
                  <radialGradient id="iso-ground-shadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0E1114" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0E1114" stopOpacity="0" />
                  </radialGradient>

                  {/* Subtelny gradient piłki tenisowej */}
                  <radialGradient id="iso-tennis-ball" cx="35%" cy="32%" r="65%">
                    <stop offset="0%" stopColor="#F1FF78" />
                    <stop offset="65%" stopColor="#C9E22B" />
                    <stop offset="100%" stopColor="#8CA412" />
                  </radialGradient>
                </defs>

                {/* Miękki cień pod płytą fundamentową */}
                <ellipse cx="285" cy="402" rx="195" ry="38" fill="url(#iso-ground-shadow)" />

                {/* Oś pionowa z lewej */}
                <line
                  x1="36"
                  y1="72"
                  x2="36"
                  y2="395"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x="19"
                  y="235"
                  transform="rotate(-90 19 235)"
                  textAnchor="middle"
                  className="fill-[#4B5563] dark:fill-[#B4BCC6]"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "9.5px", letterSpacing: "0.1em" }}
                >
                  PRZEKRÓJ OD PODBUDOWY DO GRY
                </text>

                {/* Warstwy izometryczne 3D */}
                {variant.layers.map((layer, idx) => {
                  const isActive = layer.id === activeLayer.id;
                  const isHovered = layer.id === hoveredLayerId;
                  const isFocused = layer.id === focusedId;
                  const liftY = isHovered ? -9 : isActive ? -6 : 0;

                  const baseBottomY = baseStartY - idx * layerGap;
                  const slabThickness = getSlabThickness(idx, layer, exploded);
                  const topY = baseBottomY - slabThickness;

                  const leftX = 76;
                  const frontMidX = 258;
                  const rightX = 468;
                  const backX = 286;

                  const pTopLeft = `${leftX},${topY}`;
                  const pTopBack = `${backX},${topY - 62}`;
                  const pTopRight = `${rightX},${topY - 14}`;
                  const pTopFront = `${frontMidX},${topY + 48}`;

                  const pBotLeft = `${leftX},${topY + slabThickness}`;
                  const pBotFront = `${frontMidX},${topY + 48 + slabThickness}`;
                  const pBotRight = `${rightX},${topY - 14 + slabThickness}`;

                  const baseHex = layer.isTopcoat ? selectedTopcoat.hex : layer.svgColor;
                  const strokeHex = layer.isTopcoat ? selectedTopcoat.stroke : layer.svgStroke;
                  const topColor = shadeHex(baseHex, 10);
                  const leftColor = shadeHex(baseHex, -4);
                  const rightColor = shadeHex(baseHex, -20);
                  const isLinesLayer = Boolean(layer.isLinesLayer);

                  const anchorX = rightX;
                  const anchorY = topY - 14 + slabThickness / 2;
                  const labelY = 382 - idx * (exploded ? 70 : 54);

                  return (
                    <g
                      key={layer.id}
                      onClick={() => setActiveLayerId(layer.id)}
                      onMouseEnter={() => setHoveredLayerId(layer.id)}
                      onMouseLeave={() => setHoveredLayerId(null)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Warstwa ${layer.order}: ${layer.name}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveLayerId(layer.id);
                        }
                      }}
                      style={{
                        cursor: "pointer",
                        outline: "none",
                        opacity: isFocused || !hoveredLayerId ? 1 : 0.72,
                        transition: "opacity 220ms ease",
                      }}
                    >
                      <g
                        style={{
                          transform: `translateY(${liftY}px)`,
                          transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      >
                        {/* Górna płaszczyzna */}
                        <polygon
                          points={`${pTopLeft} ${pTopBack} ${pTopRight} ${pTopFront}`}
                          fill={isLinesLayer ? selectedTopcoat.hex : topColor}
                          fillOpacity={isLinesLayer ? 0.14 : 1}
                          filter={layer.isTopcoat ? "url(#iso-acrylic-grain)" : undefined}
                          stroke={isFocused ? "#B84A27" : strokeHex}
                          strokeWidth={isFocused ? 2.2 : isLinesLayer ? 1 : 1.1}
                          strokeDasharray={isLinesLayer && !isFocused ? "5 3" : undefined}
                        />

                        {/* Lewa przednia ścianka */}
                        <polygon
                          points={`${pTopLeft} ${pTopFront} ${pBotFront} ${pBotLeft}`}
                          fill={isLinesLayer ? selectedTopcoat.stroke : leftColor}
                          fillOpacity={isLinesLayer ? 0.28 : 1}
                          stroke={isFocused ? "#B84A27" : strokeHex}
                          strokeWidth={isFocused ? (isLinesLayer ? 1.8 : 2.2) : isLinesLayer ? 0.8 : 1}
                        />
                        {layer.patternType === "concrete" && (
                          <polygon
                            points={`${pTopLeft} ${pTopFront} ${pBotFront} ${pBotLeft}`}
                            fill="url(#iso-concrete-pattern)"
                            pointerEvents="none"
                          />
                        )}
                        {layer.patternType === "rubber" && (
                          <polygon
                            points={`${pTopLeft} ${pTopFront} ${pBotFront} ${pBotLeft}`}
                            fill="url(#iso-rubber-pattern)"
                            pointerEvents="none"
                          />
                        )}

                        {/* Prawa przednia ścianka (ciemniejszy cień) */}
                        <polygon
                          points={`${pTopFront} ${pTopRight} ${pBotRight} ${pBotFront}`}
                          fill={isLinesLayer ? selectedTopcoat.stroke : rightColor}
                          fillOpacity={isLinesLayer ? 0.28 : 1}
                          stroke={isFocused ? "#B84A27" : strokeHex}
                          strokeWidth={isFocused ? (isLinesLayer ? 1.8 : 2.2) : isLinesLayer ? 0.8 : 1}
                        />
                        {layer.patternType === "concrete" && (
                          <polygon
                            points={`${pTopFront} ${pTopRight} ${pBotRight} ${pBotFront}`}
                            fill="url(#iso-concrete-pattern)"
                            opacity="0.7"
                            pointerEvents="none"
                          />
                        )}
                        {layer.patternType === "rubber" && (
                          <polygon
                            points={`${pTopFront} ${pTopRight} ${pBotRight} ${pBotFront}`}
                            fill="url(#iso-rubber-pattern)"
                            opacity="0.8"
                            pointerEvents="none"
                          />
                        )}

                        {/* Pełne linie kortowe na najwyższej warstwie */}
                        {idx === variant.layers.length - 1 && (
                          <g pointerEvents="none" strokeLinejoin="miter" strokeLinecap="square">
                            {isLinesLayer && (
                              <g
                                transform="translate(0, 1.4)"
                                stroke="#141619"
                                strokeOpacity="0.45"
                                strokeWidth="3.6"
                                fill="#141619"
                              >
                                <CourtLinesGeometry leftX={leftX} topY={topY} />
                              </g>
                            )}
                            <g
                              stroke="#FFFFFF"
                              strokeWidth="2.4"
                              fill="#FFFFFF"
                              opacity={isLinesLayer ? 1 : 0.96}
                            >
                              <CourtLinesGeometry leftX={leftX} topY={topY} />
                            </g>
                          </g>
                        )}
                      </g>

                      {/* Odnośnik i etykieta po prawej */}
                      <polyline
                        points={`${anchorX},${anchorY + liftY} 496,${anchorY + liftY} 516,${labelY}`}
                        fill="none"
                        stroke={isFocused ? "#B84A27" : "#9CA3AF"}
                        strokeWidth={isFocused ? 1.8 : 1}
                        style={{ transition: "all 260ms ease" }}
                      />
                      <circle
                        cx={anchorX}
                        cy={anchorY + liftY}
                        r={isFocused ? 4.5 : 3}
                        fill={isFocused ? "#B84A27" : "#123C69"}
                      />

                      <rect
                        x="516"
                        y={labelY - 20}
                        width="192"
                        height="40"
                        fill={isActive ? "#123C69" : "#F6F5F2"}
                        stroke={isFocused ? "#B84A27" : isActive ? "#123C69" : "#C8C4BA"}
                        strokeWidth={isFocused ? 1.8 : 1}
                      />
                      <text
                        x="526"
                        y={labelY - 3}
                        fill={isActive ? "#FFFFFF" : "#141619"}
                        style={{ fontFamily: "var(--font-mono)", fontSize: "10.5px", fontWeight: 700 }}
                      >
                        {layer.order} / {layer.shortName}
                      </text>
                      <text
                        x="526"
                        y={labelY + 12}
                        fill={isActive ? "#DCE9F7" : "#4B5563"}
                        style={{ fontFamily: "var(--font-mono)", fontSize: "9.5px" }}
                      >
                        {layer.thickness}
                      </text>
                    </g>
                  );
                })}

                {/* Stylizowana piłka tenisowa nad najwyższą warstwą */}
                {(() => {
                  const topIdx = variant.layers.length - 1;
                  const topLayer = variant.layers[topIdx];
                  const topLayerTopY =
                    baseStartY - topIdx * layerGap - getSlabThickness(topIdx, topLayer, exploded);
                  const ballSpot = isoPoint(76, topLayerTopY, 0.62, 0.62);
                  return (
                    <g pointerEvents="none">
                      <ellipse
                        cx={ballSpot.x}
                        cy={ballSpot.y}
                        rx="14"
                        ry="4.5"
                        fill="#0E1114"
                        opacity="0.22"
                      />
                      <g transform={`translate(${ballSpot.x}, ${ballSpot.y - 26})`}>
                        <circle
                          cx="0"
                          cy="0"
                          r="14"
                          fill="url(#iso-tennis-ball)"
                          stroke="#6F840B"
                          strokeWidth="1"
                        />
                        <path
                          d="M -10 -9 Q -2 0 -10 9"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.6"
                          opacity="0.9"
                        />
                        <path
                          d="M 10 -9 Q 2 0 10 9"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.6"
                          opacity="0.9"
                        />
                      </g>
                    </g>
                  );
                })()}
              </svg>
            </div>

            {/* Pasek nawigacji krok po kroku */}
            <div className="px-4 sm:px-5 py-3 border-t border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span className="text-[#4B5563] dark:text-[#B4BCC6]">
                Krok {activeLayerIndex + 1} z {variant.layers.length} •{" "}
                <strong className="text-[#141619] dark:text-[#F5F5F3]">
                  {selectedTopcoat.code} ({selectedTopcoat.label})
                </strong>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepLayer(-1)}
                  aria-label="Poprzednia warstwa"
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] text-[#141619] dark:text-[#F5F5F3] hover:border-[#123C69] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>W dół</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepLayer(1)}
                  aria-label="Następna warstwa"
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] text-[#141619] dark:text-[#F5F5F3] hover:border-[#123C69] cursor-pointer"
                >
                  <span>W górę</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Prawa strona: Lista warstw + karta wybranej warstwy */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F6F5F2] dark:bg-[#151A20]">
            <div>
              <div className="px-5 py-3 border-b border-[#E2E0DA] dark:border-[#262C34] font-mono text-[11px] uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6] flex items-center justify-between">
                <span>Warstwy (od podbudowy)</span>
                <span>Kliknij, aby zbadać</span>
              </div>

              <ol className="divide-y divide-[#E2E0DA] dark:divide-[#262C34]">
                {variant.layers.map((layer) => {
                  const isActive = layer.id === activeLayer.id;
                  const swatch = layer.isTopcoat ? selectedTopcoat.hex : layer.svgColor;
                  return (
                    <li key={layer.id}>
                      <button
                        type="button"
                        onClick={() => setActiveLayerId(layer.id)}
                        onMouseEnter={() => setHoveredLayerId(layer.id)}
                        onMouseLeave={() => setHoveredLayerId(null)}
                        className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#FFFFFF] dark:bg-[#0E1114] border-l-4 border-l-[#B84A27] dark:border-l-[#D8623B]"
                            : "hover:bg-[#EEECE6] dark:hover:bg-[#1B222A] border-l-4 border-l-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`font-mono text-xs font-bold ${
                              isActive
                                ? "text-[#B84A27] dark:text-[#D8623B]"
                                : "text-[#4B5563] dark:text-[#B4BCC6]"
                            }`}
                          >
                            {layer.order}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#141619] dark:text-[#F5F5F3] truncate">
                              {layer.name}
                            </div>
                            <div className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
                              {layer.thickness}
                            </div>
                          </div>
                        </div>
                        <span
                          className="w-4 h-4 shrink-0 border border-[#141619]/30 dark:border-white/30"
                          style={{ backgroundColor: swatch }}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Szczegóły aktywnej warstwy */}
            <div className="border-t border-[#141619] dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#B84A27] dark:text-[#D8623B] font-bold">
                  WARSTWA {activeLayer.order}
                </span>
                <span className="px-2 py-0.5 bg-[#123C69]/10 dark:bg-[#4A90D9]/15 font-mono text-[11px] font-semibold text-[#123C69] dark:text-[#4A90D9]">
                  {activeLayer.thickness}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                  {activeLayer.name}
                </h3>
                <p className="mt-1 text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                  {activeLayer.functionDesc}
                </p>
              </div>

              <dl className="space-y-2 border-t border-[#E2E0DA] dark:border-[#262C34] pt-3 font-mono text-xs">
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[#4B5563] dark:text-[#B4BCC6]">Materiał:</dt>
                  <dd className="col-span-8 text-[#141619] dark:text-[#F5F5F3]">
                    {activeLayer.material}
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[#4B5563] dark:text-[#B4BCC6]">Zużycie:</dt>
                  <dd className="col-span-8 text-[#141619] dark:text-[#F5F5F3]">
                    {activeLayer.consumption}
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[#4B5563] dark:text-[#B4BCC6]">Parametr:</dt>
                  <dd className="col-span-8 text-[#141619] dark:text-[#F5F5F3]">
                    {activeLayer.technicalParams}
                  </dd>
                </div>
              </dl>

              <div className="pt-2 border-t border-[#E2E0DA] dark:border-[#262C34] text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
                <strong className="text-[#141619] dark:text-[#F5F5F3]">Dla kogo:</strong>{" "}
                {variant.idealFor}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DEDYKOWANA KARTA PRZETARGOWA A4 (WIDOCZNA WYŁĄCZNIE W DRUKU) */}
      <div className="print-only-sheet">
        <div style={{ borderBottom: "2px solid #000", paddingBottom: "8pt", marginBottom: "10pt" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: "8pt", fontFamily: "monospace", textTransform: "uppercase" }}>
                KARTA SPECYFIKACJI TECHNICZNEJ / DOKUMENTACJA PRZETARGOWA
              </div>
              <div style={{ fontSize: "16pt", fontWeight: 700, marginTop: "2pt" }}>
                {variant.fullName}
              </div>
              <div style={{ fontSize: "10pt", marginTop: "2pt" }}>{variant.subtitle}</div>
            </div>
            <div style={{ textAlign: "right", fontSize: "8.5pt", fontFamily: "monospace" }}>
              <div><strong>{COMPANY.name}</strong></div>
              <div>{COMPANY.address.full}</div>
              <div>NIP: {COMPANY.legal.nip} | KRS: {COMPANY.legal.krs}</div>
              <div>Tel: {COMPANY.contact.phoneDisplay} | {COMPANY.contact.email}</div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: "9pt", marginBottom: "8pt" }}>
          <strong>Status normatywny:</strong> {variant.itfLabel}
          {variant.itfCategory ? ` (${variant.itfCategory})` : ""}
          <br />
          <strong>Zastosowanie:</strong> {variant.application}
          <br />
          <strong>Wymagania podbudowy:</strong> {variant.substrateRequirement}
          <br />
          <strong>Czas wykonania (1 kort):</strong> {variant.executionTime}
        </div>

        <div style={{ margin: "10pt 0", border: "1px solid #000", padding: "8pt" }}>
          <div style={{ fontSize: "8pt", fontFamily: "monospace", marginBottom: "4pt" }}>
            SCHEMAT UKŁADU WARSTW (OD GÓRY DO PODBUDOWY)
          </div>
          {[...variant.layers].reverse().map((layer) => (
            <div
              key={layer.id}
              style={{
                border: "1px solid #000",
                padding: "4pt 6pt",
                marginBottom: "3pt",
                display: "flex",
                justifyContent: "space-between",
                fontSize: "8.5pt",
                fontFamily: "monospace",
              }}
            >
              <span>
                [{layer.order}] {layer.name}
              </span>
              <span>{layer.thickness}</span>
            </div>
          ))}
        </div>

        <table>
          <thead>
            <tr>
              <th style={{ width: "6%" }}>Poz.</th>
              <th style={{ width: "24%" }}>Warstwa</th>
              <th style={{ width: "16%" }}>Grubość</th>
              <th style={{ width: "26%" }}>Materiał i zużycie</th>
              <th style={{ width: "28%" }}>Parametry wykonawcze</th>
            </tr>
          </thead>
          <tbody>
            {variant.layers.map((layer) => (
              <tr key={layer.id}>
                <td>{layer.order}</td>
                <td>
                  <strong>{layer.name}</strong>
                  <div style={{ fontSize: "8pt", marginTop: "2pt" }}>{layer.functionDesc}</div>
                </td>
                <td>{layer.thickness}</td>
                <td>
                  {layer.material}
                  <div style={{ fontSize: "8pt", marginTop: "2pt" }}>Zużycie: {layer.consumption}</div>
                </td>
                <td>{layer.technicalParams}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div
          style={{
            marginTop: "12pt",
            paddingTop: "6pt",
            borderTop: "1px solid #000",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "8pt",
            fontFamily: "monospace",
          }}
        >
          <span>Karta systemu: {variant.code} | Wydruk z serwisu resitop.pl</span>
          <span>Ostatnia aktualizacja dokumentacji: {variant.lastUpdated}</span>
        </div>
      </div>
    </section>
  );
}
