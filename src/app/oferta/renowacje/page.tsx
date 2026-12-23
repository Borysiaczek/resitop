import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/services";
import { RENOVATION_COMPARISON } from "@/data/caseStudies";
import { OfferSubpageTemplate } from "@/components/oferta/OfferSubpageTemplate";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { getCachedSiteContent } from "@/lib/cms";

const pillar = getServiceBySlug("renowacje");

export const metadata: Metadata = {
  title: pillar?.seoTitle || "Renowacje i naprawy kortów",
  description: pillar?.seoDescription,
};

export default async function RenowacjePage() {
  if (!pillar) notFound();
  const content = await getCachedSiteContent();

  return (
    <OfferSubpageTemplate
      pillar={pillar}
      formDefaultType="Renowacja kortu (Resitop Hard)"
      heroImage={content.photos.offerImages.renowacje}
      heroImageAlt="Kort tenisowy po renowacji systemem Resitop Hard"
      extraContent={
        <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-4">
              PORÓWNANIE PRZED I PO RENOWACJI
            </h2>
            <BeforeAfterSlider
              beforeImage={content.photos.renovationBeforeImage}
              beforeAlt={RENOVATION_COMPARISON.beforeAlt}
              afterImage={content.photos.renovationAfterImage}
              afterAlt={RENOVATION_COMPARISON.afterAlt}
              location={RENOVATION_COMPARISON.location}
              system={RENOVATION_COMPARISON.system}
              summary={RENOVATION_COMPARISON.summary}
            />
          </div>
        </section>
      }
    />
  );
}
