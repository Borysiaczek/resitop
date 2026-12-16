"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(eventName: string, params?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params || {});
  }
}

export function GoogleAnalytics() {
  const [consentGranted, setConsentGranted] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      try {
        const saved = localStorage.getItem("resitop_cookie_consent");
        setConsentGranted(saved === "all");
      } catch {
        setConsentGranted(false);
      }
    };

    checkConsent();
    window.addEventListener("resitop-consent-updated", checkConsent);
    return () => window.removeEventListener("resitop-consent-updated", checkConsent);
  }, []);

  if (!GA4_ID || !consentGranted) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
      />
      <Script id="resitop-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA4_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
