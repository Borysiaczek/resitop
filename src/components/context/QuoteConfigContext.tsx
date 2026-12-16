"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";

export interface UtmParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
}

export interface SelectedRalConfig {
  innerCode: string;
  innerName: string;
  outerCode: string;
  outerName: string;
  lineCode: string;
  lineName: string;
  summary: string;
}

interface QuoteConfigContextValue {
  ralConfig: SelectedRalConfig;
  setRalConfig: React.Dispatch<React.SetStateAction<SelectedRalConfig>>;
  applyRalToQuote: (config: SelectedRalConfig) => void;
  utmParams: UtmParams;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  showClientNotes: boolean;
  toggleClientNotes: () => void;
}

const DEFAULT_RAL: SelectedRalConfig = {
  innerCode: "RAL 5015",
  innerName: "Melbourne Błękit",
  outerCode: "RAL 5013",
  outerName: "Kortowy Granat",
  lineCode: "RAL 9016",
  lineName: "Biel Turniejowa",
  summary: "Pole gry: RAL 5015 (Melbourne Błękit) | Wybieg: RAL 5013 (Kortowy Granat) | Linie: RAL 9016 (Biel Turniejowa)",
};

const EMPTY_UTM: UtmParams = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
};

const QuoteConfigContext = createContext<QuoteConfigContextValue | null>(null);

function subscribeStorage(callback: () => void) {
  window.addEventListener("resitop-quote-storage", callback);
  return () => window.removeEventListener("resitop-quote-storage", callback);
}

function getUtmRaw(): string {
  try {
    return sessionStorage.getItem("resitop_utm") || "";
  } catch {
    return "";
  }
}

function getRalRaw(): string {
  try {
    return sessionStorage.getItem("resitop_selected_ral") || "";
  } catch {
    return "";
  }
}

export function QuoteConfigProvider({ children }: { children: React.ReactNode }) {
  const [ralOverride, setRalOverride] = useState<SelectedRalConfig | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showClientNotes, setShowClientNotes] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const utmRaw = useSyncExternalStore(subscribeStorage, getUtmRaw, () => "");
  const ralRaw = useSyncExternalStore(subscribeStorage, getRalRaw, () => "");

  const utmParams: UtmParams = utmRaw
    ? (() => {
        try {
          return { ...EMPTY_UTM, ...JSON.parse(utmRaw) };
        } catch {
          return EMPTY_UTM;
        }
      })()
    : EMPTY_UTM;

  const storedRal: SelectedRalConfig = ralRaw
    ? (() => {
        try {
          return JSON.parse(ralRaw) as SelectedRalConfig;
        } catch {
          return DEFAULT_RAL;
        }
      })()
    : DEFAULT_RAL;

  const ralConfig = ralOverride ?? storedRal;

  const setRalConfig: React.Dispatch<React.SetStateAction<SelectedRalConfig>> = useCallback(
    (updater) => {
      setRalOverride((prev) => {
        const base = prev ?? storedRal;
        return typeof updater === "function" ? updater(base) : updater;
      });
    },
    [storedRal]
  );

  // Zapis parametrów UTM z URL do sessionStorage przy zmianie trasy
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("resitop_utm");
      let current: UtmParams = stored ? { ...EMPTY_UTM, ...JSON.parse(stored) } : { ...EMPTY_UTM };
      const params = new URLSearchParams(window.location.search);
      let updated = false;

      (["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const).forEach((key) => {
        const val = params.get(key);
        if (val) {
          current = { ...current, [key]: val };
          updated = true;
        }
      });

      if (updated) {
        sessionStorage.setItem("resitop_utm", JSON.stringify(current));
        window.dispatchEvent(new Event("resitop-quote-storage"));
      }
    } catch {
      // Ignoruj błędy dostępu do storage w trybie prywatnym
    }
  }, [pathname]);

  // Globalny skrót klawiaturowy "/" otwierający wyszukiwarkę
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (e.key === "/" && !isInput && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const applyRalToQuote = useCallback(
    (config: SelectedRalConfig) => {
      setRalOverride(config);
      try {
        sessionStorage.setItem("resitop_selected_ral", JSON.stringify(config));
        window.dispatchEvent(new Event("resitop-quote-storage"));
        window.dispatchEvent(new CustomEvent("resitop-ral-applied", { detail: config.summary }));
      } catch {
        // Ignoruj błędy storage
      }

      if (pathname === "/") {
        const el = document.getElementById("wycena");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          const ralInput = document.getElementById("quote-ral-input") as HTMLInputElement | null;
          if (ralInput) {
            setTimeout(() => ralInput.focus({ preventScroll: true }), 450);
          }
        }
      } else {
        router.push("/#wycena");
      }
    },
    [pathname, router]
  );

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const toggleClientNotes = useCallback(() => setShowClientNotes((v) => !v), []);

  return (
    <QuoteConfigContext.Provider
      value={{
        ralConfig,
        setRalConfig,
        applyRalToQuote,
        utmParams,
        isSearchOpen,
        openSearch,
        closeSearch,
        showClientNotes,
        toggleClientNotes,
      }}
    >
      {children}
    </QuoteConfigContext.Provider>
  );
}

export function useQuoteConfig() {
  const ctx = useContext(QuoteConfigContext);
  if (!ctx) {
    throw new Error("useQuoteConfig must be used inside QuoteConfigProvider");
  }
  return ctx;
}
