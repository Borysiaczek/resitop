"use client";

import { useEffect, useState } from "react";
import { Award, CheckCircle2, Printer } from "lucide-react";
import { SYSTEM_VARIANTS, SystemVariantId } from "@/data/systems";
import { COMPANY } from "@/data/company";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";
import { ClientNoteCard } from "@/components/ui/ClientNoteCard";

const VARIANT_ORDER: SystemVariantId[] = ["komfort-4mm", "standard-itf", "renowacyjny"];

export function SystemCrossSection() {
  const [activeVariantId, setActiveVariantId] = useState<SystemVariantId>("komfort-4mm");
  const variant = SYSTEM_VARIANTS[activeVariantId];
  // Domyślnie aktywna najwyższa warstwa wykończeniowa
  const [activeLayerId, setActiveLayerId] = useState<string>(variant.layers[variant.layers.length - 1].id);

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
  };

  const activeLayer =
    variant.layers.find((l) => l.id === activeLayerId) || variant.layers[variant.layers.length - 1];

  const handlePrintSpec = () => {
    trackEvent("print_cross_section", { system: variant.id });
    document.body.dataset.printMode = "spec";
    window.print();
    // Zabezpieczenie dla środowisk bez zdarzenia afterprint
    setTimeout(() => {
      delete document.body.dataset.printMode;
    }, 1500);
  };

  // Warstwy w SVG rysujemy od dołu (index 0 = podbudowa) ku górze (index n-1 = warstwa wierzchnia)
  const layersCount = variant.layers.length;

  return (
    <section
      id="przekroj-systemu"
      className="py-16 lg:py-24 border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
    >
      {/* CZĘŚĆ WIDOCZNA NA EKRANIE */}
      <div className="screen-only-spec max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Nagłówek sekcji */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
              03 / DOKUMENTACJA KONSTRUKCYJNA
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Interaktywny przekrój techniczny systemu
            </h2>
            <p className="mt-3 text-base text-[#4B5563] dark:text-[#B4BCC6] max-w-2xl">
              Przełącz wariant nawierzchni i kliknij wybraną warstwę na rysunku izometrycznym lub liście obok, aby sprawdzić grubość, materiał oraz zużycie na 1 m2.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end lg:items-end">
            <button
              type="button"
              onClick={handlePrintSpec}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#141619] dark:border-[#39424E] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#141619] hover:text-white dark:hover:bg-[#F5F5F3] dark:hover:text-[#0E1114] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Drukuj kartę przekroju</span>
            </button>
          </div>
        </div>

        {/* Przełącznik wariantów */}
        <div
          role="tablist"
          aria-label="Warianty systemu nawierzchni"
          className="mt-8 grid grid-cols-1 md:grid-cols-3 border border-[#E2E0DA] dark:border-[#262C34] divide-y md:divide-y-0 md:divide-x divide-[#E2E0DA] dark:divide-[#262C34]"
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
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      isSelected ? "text-white/90 dark:text-[#0E1114]/90" : "text-[#4B5563] dark:text-[#B4BCC6]"
                    }`}
                  >
                    {item.code}
                  </span>
                  {item.hasItfCertificate && (
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border ${
                        isSelected
                          ? "border-white text-white dark:border-[#0E1114] dark:text-[#0E1114]"
                          : "border-[#1B5E3A] text-[#1B5E3A] dark:border-[#38A169] dark:text-[#38A169]"
                      }`}
                    >
                      Certyfikat ITF
                    </span>
                  )}
                </div>
                <div className="font-bold text-sm sm:text-base">{item.tabLabel}</div>
              </button>
            );
          })}
        </div>

        {/* Pasek statusu certyfikacji i parametrów ogólnych */}
        <div className="mt-4 p-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
            {variant.hasItfCertificate ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1B5E3A] text-white font-mono text-xs font-semibold uppercase tracking-wider sm:shrink-0 max-w-full">
                <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{variant.itfLabel}</span>
              </span>
            ) : (
              <span className="inline-flex items-start sm:items-center gap-1.5 px-2.5 py-1 border border-[#123C69] dark:border-[#4A90D9] text-[#123C69] dark:text-[#4A90D9] font-mono text-xs font-medium max-w-full">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span>{variant.itfLabel}</span>
              </span>
            )}
            <span className="text-xs sm:text-sm text-[#4B5563] dark:text-[#B4BCC6]">
              {variant.itfCategory ? `${variant.itfCategory} | ` : ""}
              Czas wykonania: <strong className="text-[#141619] dark:text-[#F5F5F3]">{variant.executionTime}</strong>
            </span>
          </div>
          <div className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] shrink-0">
            Karta nr {variant.code}
          </div>
        </div>

        {/* Główny układ: Rysunek SVG (7 kolumn) + Lista i parametry warstw (5 kolumn) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 border border-[#E2E0DA] dark:border-[#262C34]">
          {/* Lewa część: Izometryczny Blueprint SVG */}
          <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-[#E2E0DA] dark:border-[#262C34] blueprint-grid bg-[#FFFFFF] dark:bg-[#0E1114] flex flex-col justify-between">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mb-4">
              <span>RYS. IZOMETRYCZNY WARSTW (SKALA POGLĄDOWA)</span>
              <span>{variant.fullName}</span>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 680 420"
                className="w-full h-auto max-w-[660px] mx-auto select-none"
                role="img"
                aria-label={`Izometryczny przekrój warstw dla wariantu ${variant.fullName}`}
              >
                <defs>
                  <pattern
                    id="concrete-hatch"
                    width="12"
                    height="12"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="3" cy="3" r="0.9" fill="#6B685E" opacity="0.55" />
                    <circle cx="9" cy="8" r="0.8" fill="#6B685E" opacity="0.45" />
                    <path d="M5 10 L7 8" stroke="#6B685E" strokeWidth="0.6" opacity="0.5" />
                  </pattern>
                  <pattern
                    id="rubber-granules"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="8" height="8" fill="#2B3036" />
                    <circle cx="2" cy="2" r="1" fill="#4B5563" />
                    <circle cx="6" cy="5" r="1" fill="#141619" />
                    <circle cx="3" cy="7" r="0.7" fill="#6B7280" />
                  </pattern>
                </defs>

                {/* Oś pionowa wymiarowania z lewej */}
                <line x1="48" y1="68" x2="48" y2="368" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="3 3" />
                <text
                  x="22"
                  y="222"
                  transform="rotate(-90 22 222)"
                  textAnchor="middle"
                  className="fill-[#4B5563] dark:fill-[#B4BCC6]"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "10px", letterSpacing: "0.08em" }}
                >
                  UKŁAD WARSTW OD PODBUDOWY DO POWŁOKI RAL
                </text>

                {/* Warstwy rysowane schodkowo w izometrii od spodu (idx=0) do góry (idx=layersCount-1) */}
                {variant.layers.map((layer, idx) => {
                  const isActive = layer.id === activeLayer.id;
                  const baseBottomY = 355 - idx * 46;
                  const slabThickness = idx === 0 ? 36 : idx === 2 && variant.id === "komfort-4mm" ? 20 : 14;
                  const topY = baseBottomY - slabThickness;

                  // Każda kolejna warstwa jest lekko cofnięta w głąb (efekt schodkowy ujawniający przekrój)
                  const stepInset = idx * 24;
                  const leftX = 90 + stepInset * 0.45;
                  const frontMidX = 250 + stepInset * 0.25;
                  const rightX = 460 - stepInset * 0.15;

                  const frontYOffset = 34;
                  const backYOffset = 54;

                  // Wierzchołki płyty izometrycznej
                  const pTopLeft = `${leftX},${topY}`;
                  const pTopBack = `${leftX + 185},${topY - backYOffset}`;
                  const pTopRight = `${rightX},${topY - 20}`;
                  const pTopFront = `${frontMidX},${topY + frontYOffset}`;

                  const pBotLeft = `${leftX},${topY + slabThickness}`;
                  const pBotFront = `${frontMidX},${topY + frontYOffset + slabThickness}`;
                  const pBotRight = `${rightX},${topY - 20 + slabThickness}`;

                  const fillTop =
                    layer.patternType === "concrete"
                      ? layer.svgColor
                      : layer.patternType === "rubber"
                      ? "#343A42"
                      : layer.svgColor;

                  const fillFrontLeft =
                    layer.patternType === "concrete"
                      ? "url(#concrete-hatch)"
                      : layer.patternType === "rubber"
                      ? "url(#rubber-granules)"
                      : layer.svgColor;

                  // Punkt odnośnika z prawej strony
                  const anchorX = rightX;
                  const anchorY = topY - 20 + slabThickness / 2;
                  const labelY = 345 - idx * 58;

                  return (
                    <g
                      key={layer.id}
                      onClick={() => setActiveLayerId(layer.id)}
                      className="cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
                      style={{ outline: "none" }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Warstwa ${layer.order}: ${layer.name}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveLayerId(layer.id);
                        }
                      }}
                    >
                      {/* Podbudowa betonowa ma dodatkowe tło pod kreskowaniem */}
                      {layer.patternType === "concrete" && (
                        <>
                          <polygon
                            points={`${pTopLeft} ${pTopFront} ${pBotFront} ${pBotLeft}`}
                            fill="#B8B4AA"
                          />
                          <polygon
                            points={`${pTopFront} ${pTopRight} ${pBotRight} ${pBotFront}`}
                            fill="#A7A399"
                          />
                        </>
                      )}

                      {/* Górna płaszczyzna warstwy */}
                      <polygon
                        points={`${pTopLeft} ${pTopBack} ${pTopRight} ${pTopFront}`}
                        fill={fillTop}
                        stroke={isActive ? "#B84A27" : layer.svgStroke}
                        strokeWidth={isActive ? 2.4 : 1.1}
                      />

                      {/* Lewa przednia ścianka przekroju */}
                      <polygon
                        points={`${pTopLeft} ${pTopFront} ${pBotFront} ${pBotLeft}`}
                        fill={fillFrontLeft}
                        fillOpacity={layer.patternType === "concrete" ? 1 : 0.92}
                        stroke={isActive ? "#B84A27" : layer.svgStroke}
                        strokeWidth={isActive ? 2.4 : 1.1}
                      />

                      {/* Prawa przednia ścianka przekroju */}
                      <polygon
                        points={`${pTopFront} ${pTopRight} ${pBotRight} ${pBotFront}`}
                        fill={fillFrontLeft}
                        fillOpacity={layer.patternType === "concrete" ? 0.85 : 0.78}
                        stroke={isActive ? "#B84A27" : layer.svgStroke}
                        strokeWidth={isActive ? 2.4 : 1.1}
                      />

                      {/* Biała linia kortowa na samej górnej warstwie wykończeniowej */}
                      {idx === layersCount - 1 && (
                        <line
                          x1={leftX + 35}
                          y1={topY + 6}
                          x2={leftX + 195}
                          y2={topY - 38}
                          stroke="#FFFFFF"
                          strokeWidth="3.5"
                        />
                      )}

                      {/* Linia odniesienia do etykiety po prawej */}
                      <polyline
                        points={`${anchorX},${anchorY} 495,${anchorY} 512,${labelY}`}
                        fill="none"
                        stroke={isActive ? "#B84A27" : "#6B7280"}
                        strokeWidth={isActive ? 1.8 : 1}
                      />
                      <circle
                        cx={anchorX}
                        cy={anchorY}
                        r={isActive ? 4 : 2.5}
                        fill={isActive ? "#B84A27" : "#123C69"}
                      />

                      {/* Etykieta warstwy po prawej stronie rysunku */}
                      <rect
                        x="512"
                        y={labelY - 15}
                        width="160"
                        height="30"
                        fill={isActive ? "#123C69" : "#F6F5F2"}
                        stroke={isActive ? "#123C69" : "#C8C4BA"}
                        strokeWidth="1"
                      />
                      <text
                        x="520"
                        y={labelY + 4}
                        fill={isActive ? "#FFFFFF" : "#141619"}
                        style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "10px", fontWeight: 600 }}
                      >
                        {layer.order} {layer.name.length > 20 ? `${layer.name.slice(0, 19)}…` : layer.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E2E0DA] dark:border-[#262C34] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
              <span>Wymagania podłoża: {variant.substrateRequirement}</span>
              <span>Ostatnia aktualizacja karty: {variant.lastUpdated}</span>
            </div>
          </div>

          {/* Prawa część: Interaktywna lista warstw + Szczegóły wybranej warstwy */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F6F5F2] dark:bg-[#151A20]">
            <div>
              <div className="px-5 py-3.5 border-b border-[#E2E0DA] dark:border-[#262C34] font-mono text-xs uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6] flex items-center justify-between">
                <span>Kolejność warstw (od spodu)</span>
                <span>Kliknij warstwę</span>
              </div>

              <ol className="divide-y divide-[#E2E0DA] dark:divide-[#262C34]">
                {variant.layers.map((layer) => {
                  const isActive = layer.id === activeLayer.id;
                  return (
                    <li key={layer.id}>
                      <button
                        type="button"
                        onClick={() => setActiveLayerId(layer.id)}
                        className={`w-full text-left px-5 py-3.5 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#FFFFFF] dark:bg-[#0E1114] border-l-4 border-l-[#B84A27] dark:border-l-[#D8623B]"
                            : "hover:bg-[#EEECE6] dark:hover:bg-[#1B222A] border-l-4 border-l-transparent"
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            className={`font-mono text-xs font-semibold pt-0.5 ${
                              isActive
                                ? "text-[#B84A27] dark:text-[#D8623B]"
                                : "text-[#4B5563] dark:text-[#B4BCC6]"
                            }`}
                          >
                            {layer.order}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#141619] dark:text-[#F5F5F3]">
                              {layer.name}
                            </div>
                            <div className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mt-0.5">
                              Grubość: {layer.thickness}
                            </div>
                          </div>
                        </div>
                        <span
                          className="w-3.5 h-3.5 mt-1 shrink-0 border border-[#141619]/40"
                          style={{ backgroundColor: layer.svgColor }}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Karta szczegółów aktualnie podświetlonej warstwy */}
            <div className="border-t border-[#141619] dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114] p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#B84A27] dark:text-[#D8623B] font-semibold">
                  PARAMETRY WARSTWY {activeLayer.order}
                </span>
                <span className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
                  {activeLayer.thickness}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#141619] dark:text-[#F5F5F3] mb-2">
                {activeLayer.name}
              </h3>
              <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] mb-4">
                {activeLayer.functionDesc}
              </p>

              <dl className="space-y-2 border-t border-[#E2E0DA] dark:border-[#262C34] pt-3 font-mono text-xs">
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[#4B5563] dark:text-[#B4BCC6]">Materiał:</dt>
                  <dd className="col-span-8 text-[#141619] dark:text-[#F5F5F3]">{activeLayer.material}</dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[#4B5563] dark:text-[#B4BCC6]">Zużycie:</dt>
                  <dd className="col-span-8 text-[#141619] dark:text-[#F5F5F3]">{activeLayer.consumption}</dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[#4B5563] dark:text-[#B4BCC6]">Wytyczne:</dt>
                  <dd className="col-span-8 text-[#141619] dark:text-[#F5F5F3]">{activeLayer.technicalParams}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <ClientNoteCard
          className="mt-6"
          title="Dokumentacja PDF i karty techniczne przy przekroju warstw"
          whatWeAdd="Obok przycisku drukowania karty przekroju podepniemy pliki PDF do bezpośredniego pobrania przez architektów i inwestorów: oficjalny Certyfikat ITF dla systemu Resitop Hard Standard oraz karty techniczne materiałów (Resurfacer, Premix, mata gumowa 4 mm)."
          whatWeNeed="Skan lub PDF aktualnego certyfikatu ITF, karty katalogowe lub atesty materiałów oraz ewentualną korektę normatywnych zużyć w kg/m2, jeśli dla którejś warstwy stosują Państwo inne wartości."
        />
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
