import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/services";
import { OfferSubpageTemplate } from "@/components/oferta/OfferSubpageTemplate";
import { getCachedSiteContent } from "@/lib/cms";

const pillar = getServiceBySlug("hale-lukowe");

export const metadata: Metadata = {
  title: pillar?.seoTitle || "Hale łukowe tenisowe i padlowe",
  description: pillar?.seoDescription,
};

export default async function HaleLukowePage() {
  if (!pillar) notFound();
  const content = await getCachedSiteContent();

  return (
    <OfferSubpageTemplate
      pillar={pillar}
      formDefaultType="Hala łukowa tenisowa lub padlowa"
      heroImage={content.photos.offerImages.haleLukowe}
      heroImageAlt="Wnętrze hali łukowej z drewna klejonego BSH na dwa korty tenisowe"
      extraContent={
        <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-4">
              ZESTAWIENIE POWIERZCHNI ZADASZONYCH
            </h2>
            <div className="overflow-x-auto border border-[#E2E0DA] dark:border-[#262C34]">
              <table className="w-full text-left border-collapse font-mono text-xs">
                <thead className="bg-[#F6F5F2] dark:bg-[#151A20] border-b border-[#E2E0DA] dark:border-[#262C34]">
                  <tr>
                    <th className="p-4">Konfiguracja</th>
                    <th className="p-4">Typowe wymiary zewnętrzne</th>
                    <th className="p-4">Wysokość w szczycie</th>
                    <th className="p-4">Oświetlenie LED</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E0DA] dark:divide-[#262C34]">
                  <tr>
                    <td className="p-4 font-semibold">1 kort tenisowy</td>
                    <td className="p-4">18,0 × 36,5 m</td>
                    <td className="p-4">9,2 m</td>
                    <td className="p-4">300–500 lux</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">2 korty tenisowe</td>
                    <td className="p-4">36,0 × 36,5 m</td>
                    <td className="p-4">10,5 m</td>
                    <td className="p-4">300–500 lux</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">3 korty tenisowe</td>
                    <td className="p-4">52,0 × 36,5 m</td>
                    <td className="p-4">11,0 m</td>
                    <td className="p-4">300–500 lux</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">2–3 klatki do padla</td>
                    <td className="p-4">24,0 × 36,0 m</td>
                    <td className="p-4">9,0 m</td>
                    <td className="p-4">300 lux bez olśnień</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      }
    />
  );
}
