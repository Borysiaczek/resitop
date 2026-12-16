import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Oferta wykonawcza i dystrybucyjna",
  description:
    "Pełny zakres usług Resitop Polska: nawierzchnie sportowe Resitop Hard (Certyfikat ITF), klatki do padla, hale łukowe, renowacje i sprzedaż materiałów (0 zł minimum).",
};

export default function OfferIndexPage() {
  return (
    <div className="bg-[#FFFFFF] dark:bg-[#0E1114]">
      <section className="border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumbs items={[{ label: "Oferta" }]} />
          <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
            KATALOG USŁUG I SYSTEMÓW
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
            Pełny zakres oferty Resitop Polska Sp. z o.o.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B5563] dark:text-[#B4BCC6] max-w-3xl">
            Wybierz kategorię, aby zapoznać się ze szczegółową dokumentacją techniczną, parametrami podbudowy oraz czasem realizacji.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="divide-y divide-[#E2E0DA] dark:divide-[#262C34] border border-[#E2E0DA] dark:border-[#262C34]">
          {SERVICE_PILLARS.map((svc) => (
            <article key={svc.slug} className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-2 font-mono text-sm font-semibold text-[#123C69] dark:text-[#4A90D9]">
                {svc.code}
              </div>
              <div className="lg:col-span-7 space-y-2">
                <h2 className="text-2xl font-bold text-[#141619] dark:text-[#F5F5F3]">
                  {svc.title}
                </h2>
                <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                  {svc.summary}
                </p>
                <p className="font-mono text-xs text-[#141619] dark:text-[#F5F5F3] pt-1">
                  {svc.itfStatus}
                </p>
              </div>
              <div className="lg:col-span-3 flex lg:justify-end">
                <Link
                  href={svc.href}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:text-white transition-colors group"
                >
                  <span>Otwórz kartę</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
