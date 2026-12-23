import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getServiceBySlug } from "@/data/services";
import { ADDITIONAL_SURFACES } from "@/data/systems";
import { OfferSubpageTemplate } from "@/components/oferta/OfferSubpageTemplate";
import { SystemCrossSection } from "@/components/interactive/SystemCrossSection";
import { getCachedSiteContent } from "@/lib/cms";

const pillar = getServiceBySlug("nawierzchnie");

export const metadata: Metadata = {
  title: pillar?.seoTitle || "Nawierzchnie sportowe",
  description: pillar?.seoDescription,
};

export default async function NawierzchniePage() {
  if (!pillar) notFound();
  const content = await getCachedSiteContent();

  return (
    <OfferSubpageTemplate
      pillar={pillar}
      hasOfficialItfBadge={true}
      formDefaultType="Resitop Hard Standard (ITF Cat. 3)"
      heroImage={content.photos.offerImages.nawierzchnie}
      heroImageAlt="Kort tenisowy z nawierzchnią akrylową Resitop Hard"
      extraContent={
        <>
          <SystemCrossSection />

          <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1">
                    POZOSTAŁE SYSTEMY NAWIERZCHNI SPORTOWYCH
                  </div>
                  <h2 className="text-2xl font-bold text-[#141619] dark:text-[#F5F5F3]">
                    Nawierzchnie uzupełniające dla obiektów wielofunkcyjnych
                  </h2>
                </div>
                <Link
                  href="/#konfigurator-ral"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#B84A27] dark:text-[#D8623B] hover:underline group"
                >
                  <span>Otwórz Konfigurator kolorów RAL</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 border border-[#E2E0DA] dark:border-[#262C34] divide-y md:divide-y-0 md:divide-x divide-[#E2E0DA] dark:divide-[#262C34]">
                {ADDITIONAL_SURFACES.map((surf) => (
                  <div key={surf.code} className="p-6">
                    <span className="font-mono text-xs text-[#123C69] dark:text-[#4A90D9]">
                      {surf.code}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                      {surf.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#4B5563] dark:text-[#B4BCC6]">{surf.spec}</p>
                    <p className="mt-4 pt-3 border-t border-[#E2E0DA] dark:border-[#262C34] font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
                      {surf.standard}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      }
    />
  );
}
