"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/services";
import { COMPANY } from "@/data/company";
import { useTheme } from "@/components/layout/ThemeProvider";
import { useQuoteConfig } from "@/components/context/QuoteConfigContext";

export function Header() {
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [offerOpenPath, setOfferOpenPath] = useState<string | null>(null);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { openSearch } = useQuoteConfig();

  const mobileOpen = mobileOpenPath === pathname;
  const offerOpen = offerOpenPath === pathname;

  const setMobileOpen = (next: boolean | ((v: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(mobileOpen) : next;
    setMobileOpenPath(resolved ? pathname : null);
  };

  const setOfferOpen = (next: boolean | ((v: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(offerOpen) : next;
    setOfferOpenPath(resolved ? pathname : null);
  };

  return (
    <>
      <a
        href="#tresc"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#123C69] focus:text-white focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider"
      >
        Przejdź do treści
      </a>

      <header className="no-print sticky top-0 z-50 bg-[#FFFFFF] dark:bg-[#0E1114] border-b border-[#E2E0DA] dark:border-[#262C34]">
        {/* Pasek techniczny z telefonem i SLA */}
        <div className="hidden lg:block border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
            <div className="flex items-center gap-6">
              <span>RESITOP POLSKA SP. Z O.O. / RZESZÓW</span>
              <span>NIP: {COMPANY.legal.nip}</span>
            </div>
            <div className="flex items-center gap-6">
              <span>{COMPANY.sla}</span>
              <a
                href={`tel:${COMPANY.contact.phoneHref}`}
                className="text-[#141619] dark:text-[#F5F5F3] font-medium hover:text-[#123C69] dark:hover:text-[#4A90D9]"
              >
                TEL: {COMPANY.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Główny pasek nawigacji */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 group"
            aria-label="Resitop Polska - strona główna"
          >
            {/* Geometryczny znak linii kortowych (SVG bez gradientów) */}
            <svg
              width="32"
              height="32"
              viewBox="0 0 34 34"
              fill="none"
              aria-hidden="true"
              className="shrink-0 sm:w-[34px] sm:h-[34px]"
            >
              <rect x="1" y="1" width="32" height="32" fill="#123C69" stroke="#141619" strokeWidth="1" />
              <rect x="6" y="6" width="22" height="22" stroke="#FFFFFF" strokeWidth="1.25" />
              <line x1="9" y1="6" x2="9" y2="28" stroke="#FFFFFF" strokeWidth="1" />
              <line x1="25" y1="6" x2="25" y2="28" stroke="#FFFFFF" strokeWidth="1" />
              <line x1="6" y1="17" x2="28" y2="17" stroke="#B84A27" strokeWidth="1.5" />
              <line x1="17" y1="11" x2="17" y2="23" stroke="#FFFFFF" strokeWidth="1" />
            </svg>
            <div className="leading-tight min-w-0">
              <span className="block font-bold tracking-tight text-sm sm:text-base text-[#141619] dark:text-[#F5F5F3] truncate">
                RESITOP POLSKA
              </span>
              <span className="hidden sm:block font-mono text-[10px] tracking-widest uppercase text-[#4B5563] dark:text-[#B4BCC6] truncate">
                Infrastruktura tenisowa i padel
              </span>
            </div>
          </Link>

          {/* Nawigacja Desktop */}
          <nav aria-label="Nawigacja główna" className="hidden lg:flex items-center gap-1">
            <div
              className="relative"
              onMouseEnter={() => setOfferOpen(true)}
              onMouseLeave={() => setOfferOpen(false)}
            >
              <button
                type="button"
                aria-expanded={offerOpen}
                onClick={() => setOfferOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  pathname.startsWith("/oferta")
                    ? "text-[#123C69] dark:text-[#4A90D9]"
                    : "text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                }`}
              >
                <span>Oferta</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {offerOpen && (
                <div className="absolute left-0 top-full w-80 bg-[#FFFFFF] dark:bg-[#0E1114] border border-[#141619] dark:border-[#39424E] z-50">
                  <div className="px-4 py-2 border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] font-mono text-[11px] uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6]">
                    5 filarów wykonawstwa
                  </div>
                  <ul className="divide-y divide-[#E2E0DA] dark:divide-[#262C34]">
                    {SERVICE_PILLARS.map((svc) => (
                      <li key={svc.slug}>
                        <Link
                          href={svc.href}
                          className="block px-4 py-3 hover:bg-[#F6F5F2] dark:hover:bg-[#151A20] transition-colors group"
                        >
                          <span className="block font-mono text-[10px] text-[#123C69] dark:text-[#4A90D9]">
                            {svc.code}
                          </span>
                          <span className="block text-sm font-semibold text-[#141619] dark:text-[#F5F5F3] group-hover:text-[#123C69] dark:group-hover:text-[#4A90D9]">
                            {svc.shortTitle}
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href="/oferta"
                        className="flex items-center justify-between px-4 py-2.5 bg-[#F6F5F2] dark:bg-[#151A20] font-mono text-xs uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] hover:bg-[#123C69] hover:text-white dark:hover:bg-[#4A90D9] dark:hover:text-[#0E1114] transition-colors"
                      >
                        <span>Pełne zestawienie oferty</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <Link
              href="/#przekroj-systemu"
              className="px-3 py-2 text-sm font-medium text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9] transition-colors"
            >
              Przekrój systemu
            </Link>
            <Link
              href="/#konfigurator-ral"
              className="px-3 py-2 text-sm font-medium text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9] transition-colors"
            >
              Kolory RAL
            </Link>
            <Link
              href="/realizacje"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                pathname === "/realizacje"
                  ? "text-[#123C69] dark:text-[#4A90D9]"
                  : "text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
              }`}
            >
              Realizacje
            </Link>
            <Link
              href="/#wycena"
              className="px-3 py-2 text-sm font-medium text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9] transition-colors"
            >
              Kontakt
            </Link>
          </nav>

          {/* Akcje po prawej */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Otwórz wyszukiwarkę (skrót /)"
              className="inline-flex items-center gap-2 px-2.5 py-2 border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-xs font-mono text-[#141619] dark:text-[#F5F5F3] hover:border-[#123C69] dark:hover:border-[#4A90D9] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Szukaj</span>
              <span className="hidden md:inline-block px-1 border border-[#C8C4BA] dark:border-[#39424E] text-[10px]">
                /
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Włącz tryb ciemny" : "Włącz tryb jasny"}
              className="p-2 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] text-[#141619] dark:text-[#F5F5F3] hover:border-[#123C69] hover:bg-[#F6F5F2] dark:hover:border-[#4A90D9] dark:hover:bg-[#151A20] transition-colors cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/#wycena"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] text-xs font-mono font-semibold uppercase tracking-wider border border-[#123C69] dark:border-[#4A90D9] hover:bg-[#B84A27] hover:border-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:border-[#D8623B] dark:hover:text-white transition-colors group"
            >
              <span>Wycena 24h</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
              className="lg:hidden p-2 border border-[#E2E0DA] dark:border-[#262C34] text-[#141619] dark:text-[#F5F5F3] hover:bg-[#F6F5F2] dark:hover:bg-[#151A20] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu mobilne */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
            <nav aria-label="Menu mobilne" className="px-4 py-4 space-y-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6] mb-2">
                  Zakres oferty
                </p>
                <ul className="border border-[#E2E0DA] dark:border-[#262C34] divide-y divide-[#E2E0DA] dark:divide-[#262C34]">
                  {SERVICE_PILLARS.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={svc.href}
                        className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#141619] dark:text-[#F5F5F3] hover:bg-[#F6F5F2] dark:hover:bg-[#151A20]"
                      >
                        <span>{svc.shortTitle}</span>
                        <span className="font-mono text-[11px] text-[#123C69] dark:text-[#4A90D9]">
                          {svc.code}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/#przekroj-systemu"
                  className="px-3 py-2.5 border border-[#E2E0DA] dark:border-[#262C34] text-sm font-medium text-[#141619] dark:text-[#F5F5F3]"
                >
                  Przekrój systemu
                </Link>
                <Link
                  href="/#konfigurator-ral"
                  className="px-3 py-2.5 border border-[#E2E0DA] dark:border-[#262C34] text-sm font-medium text-[#141619] dark:text-[#F5F5F3]"
                >
                  Kolory RAL
                </Link>
                <Link
                  href="/realizacje"
                  className="px-3 py-2.5 border border-[#E2E0DA] dark:border-[#262C34] text-sm font-medium text-[#141619] dark:text-[#F5F5F3]"
                >
                  Realizacje
                </Link>
                <Link
                  href="/#wycena"
                  className="px-3 py-2.5 border border-[#E2E0DA] dark:border-[#262C34] text-sm font-medium text-[#141619] dark:text-[#F5F5F3]"
                >
                  Kontakt i mapa
                </Link>
              </div>

              <div className="pt-2 border-t border-[#E2E0DA] dark:border-[#262C34] font-mono text-xs text-[#4B5563] dark:text-[#B4BCC6] flex items-center justify-between">
                <span>Tel: {COMPANY.contact.phoneDisplay}</span>
                <span>{COMPANY.contact.email}</span>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
