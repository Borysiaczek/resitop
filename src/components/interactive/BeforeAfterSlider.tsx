"use client";

import { useRef, useState } from "react";
import { ArrowLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  location: string;
  system: string;
  summary: string;
}

export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
  location,
  system,
  summary,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, Math.round(pct))));
  };

  return (
    <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
      <div className="px-4 sm:px-5 py-3 border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="font-mono text-xs text-[#141619] dark:text-[#F5F5F3]">
          PORÓWNANIE RENOWACYJNE: {location}
        </div>
        <div className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
          {system}
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative w-full aspect-[16/9] overflow-hidden select-none touch-none cursor-ew-resize"
        onPointerDown={(e) => {
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            updateFromClientX(e.clientX);
          }
        }}
      >
        {/* Warstwa PO (pełna szerokość w tle) */}
        <img
          src={afterImage}
          alt={afterAlt}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Warstwa PRZED (przycięta od lewej do position%) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeAlt}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Etykiety Przed / Po */}
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#141619] text-white font-mono text-[11px] uppercase tracking-wider pointer-events-none">
          PRZED RENOWACJĄ
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#1B5E3A] text-white font-mono text-[11px] uppercase tracking-wider pointer-events-none">
          PO RENOWACJI
        </span>

        {/* Ostra pionowa linia podziału + uchwyt */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-[#FFFFFF]"
          style={{ left: `${position}%` }}
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label="Suwak porównania nawierzchni przed i po renowacji"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={position}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 4));
              if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 4));
            }}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#141619] border-2 border-[#FFFFFF] text-white flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A27]"
          >
            <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-5 py-3.5 border-t border-[#E2E0DA] dark:border-[#262C34] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#B4BCC6]">{summary}</p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPosition(15)}
            className="px-2.5 py-1 border border-[#E2E0DA] dark:border-[#262C34] font-mono text-[11px] hover:bg-[#141619] hover:text-white dark:hover:bg-[#F5F5F3] dark:hover:text-[#0E1114] cursor-pointer"
          >
            Pokaż PO
          </button>
          <button
            type="button"
            onClick={() => setPosition(85)}
            className="px-2.5 py-1 border border-[#E2E0DA] dark:border-[#262C34] font-mono text-[11px] hover:bg-[#141619] hover:text-white dark:hover:bg-[#F5F5F3] dark:hover:text-[#0E1114] cursor-pointer"
          >
            Pokaż PRZED
          </button>
        </div>
      </div>
    </div>
  );
}
