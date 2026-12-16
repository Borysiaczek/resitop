"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

function subscribeConsent(callback: () => void) {
  window.addEventListener("resitop-consent-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("resitop-consent-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getConsentBannerVisible(): boolean {
  try {
    return !localStorage.getItem("resitop_cookie_consent");
  } catch {
    return true;
  }
}

function getServerConsentBannerVisible(): boolean {
  return false;
}

export function CookieBanner() {
  const visible = useSyncExternalStore(
    subscribeConsent,
    getConsentBannerVisible,
    getServerConsentBannerVisible
  );

  const saveConsent = (value: "all" | "essential") => {
    try {
      localStorage.setItem("resitop_cookie_consent", value);
      window.dispatchEvent(new Event("resitop-consent-updated"));
    } catch {
      // Ignoruj błędy storage
    }
  };

  if (!visible) return null;

  return (
    <aside
      data-cookie-banner
      aria-label="Informacja o plikach cookies"
      className="no-print fixed bottom-16 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:max-w-md z-50 bg-[#FFFFFF] dark:bg-[#0E1114] border border-[#141619] dark:border-[#39424E] p-4"
    >
      <div className="font-mono text-[10px] uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1">
        Pliki cookies i analityka (GA4)
      </div>
      <p className="text-xs leading-relaxed text-[#4B5563] dark:text-[#B4BCC6] mb-3">
        Stosujemy niezbędne pliki cookies do zapamiętania wybranych kolorów RAL i parametrów zapytania. Opcjonalne cookies analityczne GA4 pomagają mierzyć skuteczność oferty. Szczegóły w{" "}
        <Link
          href="/polityka-prywatnosci"
          className="underline text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69]"
        >
          Polityce prywatności
        </Link>
        .
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => saveConsent("all")}
          className="px-3 py-1.5 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-mono text-[11px] uppercase tracking-wider border border-[#123C69] dark:border-[#4A90D9] hover:bg-[#B84A27] hover:border-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:border-[#D8623B] dark:hover:text-white transition-colors cursor-pointer"
        >
          Akceptuj wszystkie
        </button>
        <button
          type="button"
          onClick={() => saveConsent("essential")}
          className="px-3 py-1.5 bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] font-mono text-[11px] uppercase tracking-wider border border-[#E2E0DA] dark:border-[#262C34] hover:border-[#141619] dark:hover:border-[#F5F5F3] transition-colors cursor-pointer"
        >
          Tylko niezbędne
        </button>
      </div>
    </aside>
  );
}
