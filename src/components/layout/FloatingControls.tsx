"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, MessageSquare, Phone, StickyNote } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useQuoteConfig } from "@/components/context/QuoteConfigContext";

export function FloatingControls() {
  const [showTop, setShowTop] = useState(false);
  const { showClientNotes, toggleClientNotes } = useQuoteConfig();

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 450);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div data-floating-controls className="no-print">
      {/* Prawy dolny stos przycisków (bez nakładania się) */}
      <div className="fixed right-4 bottom-16 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2">
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Wróć na górę strony"
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#FFFFFF] dark:bg-[#0E1114] border border-[#141619] dark:border-[#39424E] text-[#141619] dark:text-[#F5F5F3] font-mono text-[11px] uppercase tracking-wider hover:bg-[#123C69] hover:text-white hover:border-[#123C69] dark:hover:bg-[#4A90D9] dark:hover:text-[#0E1114] dark:hover:border-[#4A90D9] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Do góry</span>
          </button>
        )}

        <button
          type="button"
          onClick={toggleClientNotes}
          aria-pressed={showClientNotes}
          title="Przełącz widoczność karteczek z propozycjami dla klienta"
          className={`inline-flex items-center gap-1.5 px-3 py-2 border font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
            showClientNotes
              ? "bg-[#FBF8EE] dark:bg-[#1B1912] border-[#C89F65] dark:border-[#6B562B] text-[#141619] dark:text-[#F5F5F3] hover:border-[#B84A27]"
              : "bg-[#FFFFFF] dark:bg-[#0E1114] border-[#E2E0DA] dark:border-[#262C34] text-[#4B5563] dark:text-[#B4BCC6] hover:border-[#141619] dark:hover:border-[#F5F5F3]"
          }`}
        >
          <StickyNote className="w-3.5 h-3.5 text-[#B84A27] dark:text-[#D8623B]" aria-hidden="true" />
          <span>Notatki dla klienta: {showClientNotes ? "WŁ" : "WYŁ"}</span>
        </button>

        {/* Dyskretny przycisk kontaktu na desktopie */}
        <Link
          href="/#wycena"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] border border-[#123C69] dark:border-[#4A90D9] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B84A27] hover:border-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:border-[#D8623B] dark:hover:text-white transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Szybka wycena (24h)</span>
        </Link>
      </div>

      {/* Sticky Mobile CTA na dole ekranu */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF] dark:bg-[#0E1114] border-t border-[#141619] dark:border-[#39424E] grid grid-cols-2">
        <a
          href={`tel:${COMPANY.contact.phoneHref}`}
          className="flex items-center justify-center gap-2 py-3.5 px-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] border-r border-[#E2E0DA] dark:border-[#262C34] hover:bg-[#F6F5F2] dark:hover:bg-[#151A20]"
        >
          <Phone className="w-3.5 h-3.5 text-[#123C69] dark:text-[#4A90D9]" aria-hidden="true" />
          <span>Zadzwoń</span>
        </a>
        <Link
          href="/#wycena"
          className="flex items-center justify-center gap-2 py-3.5 px-3 font-mono text-xs font-semibold uppercase tracking-wider bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] hover:bg-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:text-white"
        >
          <span>Zamów wycenę</span>
        </Link>
      </div>
    </div>
  );
}
