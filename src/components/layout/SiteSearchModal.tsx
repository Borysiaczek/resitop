"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { SEARCH_INDEX } from "@/data/searchIndex";
import { useQuoteConfig } from "@/components/context/QuoteConfigContext";

function SearchDialogInner({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return SEARCH_INDEX.slice(0, 8);
    }
    return SEARCH_INDEX.filter((item) => {
      const haystack = `${item.type} ${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
      return haystack.includes(q);
    }).slice(0, 10);
  }, [query]);

  useEffect(() => {
    const id = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(id);
  }, []);

  const handleNavigate = (href: string) => {
    onClose();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      handleNavigate(results[activeIndex].href);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wyszukiwarka na stronie Resitop Polska"
      className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-[#141619]/75 dark:bg-[#000000]/80 pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FFFFFF] dark:bg-[#0E1114] border border-[#141619] dark:border-[#39424E]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b border-[#E2E0DA] dark:border-[#262C34] px-4 py-3 gap-3">
          <Search className="w-4 h-4 text-[#123C69] dark:text-[#4A90D9] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Szukaj systemów, padla, hal łukowych, realizacji lub pytań FAQ..."
            className="w-full bg-transparent text-sm text-[#141619] dark:text-[#F5F5F3] placeholder:text-[#6B7280] dark:placeholder:text-[#9CA3AF] focus:outline-none"
            aria-label="Wpisz frazę wyszukiwania"
          />
          <span className="hidden sm:inline-block font-mono text-[11px] px-1.5 py-0.5 border border-[#E2E0DA] dark:border-[#262C34] text-[#4B5563] dark:text-[#B4BCC6]">
            ESC
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij wyszukiwarkę"
            className="p-1 text-[#4B5563] dark:text-[#B4BCC6] hover:text-[#141619] dark:hover:text-[#F5F5F3] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E2E0DA] dark:divide-[#262C34]">
          {results.length === 0 ? (
            <div className="p-6 text-sm text-[#4B5563] dark:text-[#B4BCC6]">
              Brak wyników dla frazy „{query}”. Spróbuj wpisać: Resitop Hard, padel, mata 4 mm, renowacja lub Raszyn.
            </div>
          ) : (
            results.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.href)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#F6F5F2] dark:bg-[#151A20]"
                      : "bg-[#FFFFFF] dark:bg-[#0E1114]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border border-[#E2E0DA] dark:border-[#262C34] text-[#123C69] dark:text-[#4A90D9]">
                        {item.type}
                      </span>
                      <span className="text-sm font-semibold text-[#141619] dark:text-[#F5F5F3] truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs text-[#4B5563] dark:text-[#B4BCC6] truncate">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive
                        ? "text-[#123C69] dark:text-[#4A90D9] translate-x-0.5"
                        : "text-[#9CA3AF]"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="border-t border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] px-4 py-2 flex items-center justify-between font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
          <span>Nawigacja: strzałki góra/dół + Enter</span>
          <span>Skrót otwarcia: /</span>
        </div>
      </div>
    </div>
  );
}

export function SiteSearchModal() {
  const { isSearchOpen, closeSearch } = useQuoteConfig();
  if (!isSearchOpen) return null;
  return <SearchDialogInner onClose={closeSearch} />;
}
