import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/data/company";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { QuoteConfigProvider } from "@/components/context/QuoteConfigContext";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SiteSearchModal } from "@/components/layout/SiteSearchModal";
import { FloatingControls } from "@/components/layout/FloatingControls";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: "Resitop Polska Sp. z o.o. | Nawierzchnie tenisowe, padel i hale łukowe",
    template: "%s | Resitop Polska",
  },
  description:
    "Generalny wykonawca i dystrybutor infrastruktury tenisowej, padlowej i sportowej. Nawierzchnie akrylowe Resitop Hard (Certyfikat ITF), klatki do padla, hale łukowe, renowacje i materiały bez minimum logistycznego.",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: COMPANY.name,
    title: "Resitop Polska Sp. z o.o. | Infrastruktura tenisowa, padel i hale łukowe",
    description:
      "Wykonawstwo kortów akrylowych Resitop Hard, budowa klatek do padla, hal łukowych oraz renowacje w całej Polsce. Wycena w 24h robocze.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resitop Polska Sp. z o.o. | Infrastruktura tenisowa i padlowa",
    description:
      "Generalny wykonawca kortów tenisowych (Resitop Hard), klatek do padla i hal łukowych. Rzeszów / cała Polska.",
  },
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Organization"],
  name: COMPANY.name,
  url: COMPANY.siteUrl,
  telephone: COMPANY.contact.phoneHref,
  email: COMPANY.contact.email,
  taxID: COMPANY.legal.nip,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.street,
    postalCode: COMPANY.address.postalCode,
    addressLocality: COMPANY.address.city,
    addressCountry: "PL",
  },
  areaServed: {
    "@type": "Country",
    name: "Polska",
  },
  openingHours: "Mo-Fr 08:00-17:00",
  knowsAbout: [
    "Nawierzchnie tenisowe Resitop Hard",
    "Budowa kortów do padla",
    "Hale łukowe tenisowe",
    "Renowacja i naprawa spękań kortów",
    "Materiały do nawierzchni sportowych",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      suppressHydrationWarning
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('resitop_theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] dark:bg-[#0E1114] text-[#141619] dark:text-[#F5F5F3]">
        <ThemeProvider>
          <QuoteConfigProvider>
            <ScrollProgressBar />
            <Header />
            <SiteSearchModal />
            <main id="tresc" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingControls />
            <CookieBanner />
            <GoogleAnalytics />
          </QuoteConfigProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
