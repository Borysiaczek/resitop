import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RENOVATION_COMPARISON, VIDEO_SLOTS } from "@/data/caseStudies";
import { getCachedSiteContent } from "@/lib/cms";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CaseStudiesGallery } from "@/components/realizacje/CaseStudiesGallery";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";

export const metadata: Metadata = {
  title: "Realizacje i Case Studies",
  description:
    "Dokumentacja zrealizowanych inwestycji Resitop Polska: korty akrylowe, klatki padlowe, hale łukowe i renowacje w całej Polsce.",
};

export default async function RealizacjePage() {
  const content = await getCachedSiteContent();

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#0E1114]">
      <section className="border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumbs items={[{ label: "Realizacje" }]} />
          <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
            DOKUMENTACJA WYKONAWCZA
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
            Zrealizowane korty, padel i hale
          </h1>
          <p className="mt-3 text-base text-[#4B5563] dark:text-[#B4BCC6] max-w-2xl">
            Wybrane inwestycje wykonane przez własne brygady Resitop Polska w całej Polsce.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <CaseStudiesGallery caseStudies={content.caseStudies} />
      </section>

      <section className="border-t border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
              RENOWACJA PRZED / PO
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141619] dark:text-[#F5F5F3] mb-6">
              Efekt renowacji płyty kortowej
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

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-4">
              MATERIAŁY WIDEO Z BUDOWY
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {VIDEO_SLOTS.map((slot) => (
                <div
                  key={slot.id}
                  className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                >
                  {slot.videoUrl ? (
                    <video
                      controls
                      preload="metadata"
                      poster={slot.posterImage}
                      className="w-full aspect-video bg-[#141619]"
                    >
                      <source src={slot.videoUrl} type="video/mp4" />
                    </video>
                  ) : (
                    <div className="relative aspect-video overflow-hidden border-b border-[#E2E0DA] dark:border-[#262C34]">
                      <img
                        src={slot.posterImage}
                        alt={slot.posterAlt}
                        className="w-full h-full object-cover grayscale"
                      />
                      <div className="absolute inset-0 bg-[#141619]/60 flex flex-col items-start justify-end p-4 text-white">
                        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-white mb-1.5">
                          WIDEO / {slot.durationLabel}
                        </span>
                        <span className="text-xs font-semibold">{slot.location}</span>
                      </div>
                    </div>
                  )}
                  <div className="p-4">
                    <h4 className="text-sm font-bold text-[#141619] dark:text-[#F5F5F3]">
                      {slot.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E0DA] dark:border-[#262C34]">
            <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6]">
              Planujesz budowę nowego kortu, hali lub renowację?
            </p>
            <Link
              href="/#wycena"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:text-white transition-colors group"
            >
              <span>Przejdź do wyceny (24h)</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
