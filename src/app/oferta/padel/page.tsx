import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/services";
import { OfferSubpageTemplate } from "@/components/oferta/OfferSubpageTemplate";
import { getCachedSiteContent } from "@/lib/cms";

const pillar = getServiceBySlug("padel");

export const metadata: Metadata = {
  title: pillar?.seoTitle || "Klatki i boiska do padla",
  description: pillar?.seoDescription,
};

export default async function PadelPage() {
  if (!pillar) notFound();
  const content = await getCachedSiteContent();

  return (
    <OfferSubpageTemplate
      pillar={pillar}
      formDefaultType="Kort do padla (klatka + trawa)"
      heroImage={content.photos.offerImages.padel}
      heroImageAlt="Nowoczesna klatka do padla ze stali ocynkowanej i szkła hartowanego"
      extraContent={
        <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-4">
              WARIANTY KONSTRUKCYJNE KLATEK PADLOWYCH
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 border border-[#E2E0DA] dark:border-[#262C34] divide-y md:divide-y-0 md:divide-x divide-[#E2E0DA] dark:divide-[#262C34]">
              <div className="p-6">
                <div className="font-mono text-xs text-[#123C69] dark:text-[#4A90D9] mb-1">
                  PD-01 / KLUBOWY
                </div>
                <h3 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3] mb-3">
                  Klatka Padel Standard (słupki co 2 m)
                </h3>
                <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                  Konstrukcja ramowa ze stali ocynkowanej ogniowo ze słupkami pośrednimi między taflami szkła hartowanego 10 mm. Rozwiązanie ekonomiczne o wysokiej sztywności w strefach wiatrowych I–III.
                </p>
              </div>
              <div className="p-6">
                <div className="font-mono text-xs text-[#B84A27] dark:text-[#D8623B] mb-1">
                  PD-02 / TURNIEJOWY
                </div>
                <h3 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3] mb-3">
                  Klatka Padel Panoramic (bezsłupkowa strefa tylna)
                </h3>
                <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                  Tylne ściany kortu wykonane ze szkła hartowanego 12 mm bez pionowych słupków pośrednich, zapewniające pełną widoczność dla kibiców oraz kamer transmisji sportowych.
                </p>
              </div>
            </div>
          </div>
        </section>
      }
    />
  );
}
