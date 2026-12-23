"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Award, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import type { HeroSlide, PricingConfig } from "@/lib/cms-types";
import { COMPANY } from "@/data/company";

interface HeroCarouselProps {
  slides: HeroSlide[];
  pricing: PricingConfig;
}

export function HeroCarousel({ slides, pricing }: HeroCarouselProps) {
  const safeSlides = slides.length > 0 ? slides : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const currentIdx = safeSlides.length > 0 ? activeIndex % safeSlides.length : 0;
  const slide = safeSlides[currentIdx];

  useEffect(() => {
    if (safeSlides.length <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [safeSlides.length, paused]);

  if (!slide) return null;

  const prev = () => setActiveIndex((i) => (i - 1 + safeSlides.length) % safeSlides.length);
  const next = () => setActiveIndex((i) => (i + 1) % safeSlides.length);

  return (
    <section
      className="no-print relative overflow-hidden border-b border-[#141619] bg-[#0E1114] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Prezentacja główna Resitop Polska"
    >
      {/* Pełnoekranowe tło fotograficzne (styl layoutu panoramaos.pl) */}
      <div className="absolute inset-0">
        {safeSlides.map((s, idx) => (
          <img
            key={s.id}
            src={s.image}
            alt={s.imageAlt}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              idx === currentIdx ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        ))}
        {/* Ciemny gradient dla doskonałego kontrastu tekstu */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B111A]/95 via-[#0B111A]/75 to-[#0B111A]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B111A]/80 via-transparent to-[#0B111A]/35"
          aria-hidden="true"
        />
      </div>

      {/* Zawartość Hero */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] py-14 lg:py-20 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
          {/* Lewa kolumna: duży nagłówek uppercase + krótki podtytuł + CTA */}
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7FB5EE]">
              <span className="w-8 h-[2px] bg-[#D8623B]" aria-hidden="true" />
              <span>{slide.kicker}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold uppercase tracking-tight leading-[1.03] text-white">
              {slide.title}
            </h1>

            <p className="text-base sm:text-xl leading-relaxed text-[#E2E6EC] max-w-xl font-normal">
              {slide.subtitle}
            </p>

            {/* CTA: główny przycisk Resitop + liniowy link w stylu panoramaos.pl */}
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={slide.ctaHref || "#kalkulator"}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#B84A27] hover:bg-[#D8623B] text-white font-mono text-xs font-semibold uppercase tracking-wider border border-[#B84A27] hover:border-[#D8623B] transition-colors group"
              >
                <span>{slide.ctaLabel || "Wyceń kort"}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>

              <a
                href="#oferta"
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-white/90 hover:text-white transition-colors group"
              >
                <span className="w-10 h-[1px] bg-white/75 group-hover:w-14 group-hover:bg-[#7FB5EE] transition-all" aria-hidden="true" />
                <span>Zobacz ofertę</span>
              </a>
            </div>
          </div>

          {/* Prawa kolumna: kompaktowa karta parametrów (żywe dane z CMS) */}
          <div className="lg:col-span-4">
            <div className="border border-white/20 bg-[#0E1520]/85 backdrop-blur-sm p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#7FB5EE]">
                  Parametry realizacji
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#6EE7A8] font-semibold">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{slide.badge}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-white/60">
                    Cena od
                  </span>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                    {pricing.basePricePerM2}
                    <span className="text-xs font-mono font-normal text-white/75 ml-1">zł/m²</span>
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-white/60">
                    Czas (1 kort)
                  </span>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                    do {pricing.maxDaysPerCourt}
                    <span className="text-xs font-mono font-normal text-white/75 ml-1">dni</span>
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/15 space-y-2 text-xs text-white/85 font-mono">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#D8623B] shrink-0" aria-hidden="true" />
                  <span>{pricing.headlineDurationText}</span>
                </div>
                <div className="text-[11px] text-white/70">{COMPANY.sla}</div>
              </div>

              <a
                href="#kalkulator"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 bg-white/10 hover:bg-[#123C69] border border-white/25 font-mono text-[11px] uppercase tracking-wider text-white transition-colors"
              >
                <span>Kalkulator m² i czasu</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Paginacja w stylu panoramaos.pl: < 1/3 > w lewym dolnym rogu */}
        {safeSlides.length > 1 && (
          <div className="pt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-xs text-white">
              <button
                type="button"
                onClick={prev}
                aria-label="Poprzedni slajd"
                className="w-9 h-9 border border-white/30 bg-[#0B111A]/60 hover:bg-[#123C69] hover:border-[#123C69] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="min-w-[44px] text-center tracking-widest">
                {currentIdx + 1} / {safeSlides.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Następny slajd"
                className="w-9 h-9 border border-white/30 bg-[#0B111A]/60 hover:bg-[#123C69] hover:border-[#123C69] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="hidden sm:flex items-center gap-1.5 ml-2">
                {safeSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Przejdź do slajdu ${idx + 1}`}
                    className={`h-1 transition-all cursor-pointer ${
                      idx === currentIdx ? "w-8 bg-[#D8623B]" : "w-4 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="hidden md:block font-mono text-[11px] uppercase tracking-widest text-white/65">
              Cała Polska • Rzeszów
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
