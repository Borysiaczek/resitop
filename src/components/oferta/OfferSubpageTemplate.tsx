import Link from "next/link";
import { ArrowRight, Award, CheckCircle2 } from "lucide-react";
import { SERVICE_PILLARS, ServicePillar } from "@/data/services";
import { COMPANY } from "@/data/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuoteForm } from "@/components/forms/QuoteForm";

interface OfferSubpageTemplateProps {
  pillar: ServicePillar;
  hasOfficialItfBadge?: boolean;
  extraContent?: React.ReactNode;
  formDefaultType: string;
  heroImage?: string;
  heroImageAlt?: string;
}

export function OfferSubpageTemplate({
  pillar,
  hasOfficialItfBadge = false,
  extraContent,
  formDefaultType,
  heroImage,
  heroImageAlt,
}: OfferSubpageTemplateProps) {
  const otherServices = SERVICE_PILLARS.filter((s) => s.slug !== pillar.slug);

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#0E1114]">
      {/* Nagłówek podstrony z breadcrumbs */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs
            items={[
              { label: "Oferta", href: "/oferta" },
              { label: pillar.shortTitle },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className={heroImage ? "lg:col-span-7" : "lg:col-span-10"}>
              <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
                {pillar.code} / KARTA USŁUGI
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
                {pillar.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                {pillar.summary}
              </p>

              {/* Status ITF */}
              <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 border bg-[#FFFFFF] dark:bg-[#0E1114] border-[#E2E0DA] dark:border-[#262C34] font-mono text-xs">
                {hasOfficialItfBadge ? (
                  <>
                    <Award className="w-4 h-4 text-[#1B5E3A] dark:text-[#38A169]" aria-hidden="true" />
                    <span className="text-[#141619] dark:text-[#F5F5F3]">{pillar.itfStatus}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#123C69] dark:text-[#4A90D9]" aria-hidden="true" />
                    <span className="text-[#141619] dark:text-[#F5F5F3]">{pillar.itfStatus}</span>
                  </>
                )}
              </div>
            </div>

            {heroImage && (
              <div className="lg:col-span-5">
                <div className="border border-[#141619] dark:border-[#39424E] aspect-[4/3] overflow-hidden bg-[#FFFFFF] dark:bg-[#0E1114]">
                  <img
                    src={heroImage}
                    alt={heroImageAlt || pillar.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Parametry techniczne i kluczowy zakres */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-4">
                KLUCZOWE ELEMENTY REALIZACJI
              </h2>
              <ul className="border border-[#E2E0DA] dark:border-[#262C34] divide-y divide-[#E2E0DA] dark:divide-[#262C34]">
                {pillar.highlights.map((item, i) => (
                  <li key={i} className="px-4 py-3.5 text-sm text-[#141619] dark:text-[#F5F5F3] flex items-start gap-3">
                    <span className="font-mono text-xs text-[#B84A27] dark:text-[#D8623B] pt-0.5">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-4">
                SPECYFIKACJA PARAMETRÓW
              </h2>
              <dl className="border border-[#E2E0DA] dark:border-[#262C34] divide-y divide-[#E2E0DA] dark:divide-[#262C34] font-mono text-xs">
                {pillar.specs.map((spec) => (
                  <div key={spec.label} className="grid grid-cols-12 gap-2 px-4 py-3.5">
                    <dt className="col-span-5 text-[#4B5563] dark:text-[#B4BCC6]">{spec.label}</dt>
                    <dd className="col-span-7 text-[#141619] dark:text-[#F5F5F3] font-semibold">
                      {spec.value}
                    </dd>
                  </div>
                ))}
                <div className="grid grid-cols-12 gap-2 px-4 py-3 bg-[#F6F5F2] dark:bg-[#151A20]">
                  <dt className="col-span-5 text-[#4B5563] dark:text-[#B4BCC6]">Aktualizacja karty</dt>
                  <dd className="col-span-7 text-[#141619] dark:text-[#F5F5F3]">
                    {COMPANY.lastUpdatedDisplay}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Dodatkowa zawartość specyficzna dla podstrony */}
      {extraContent}

      {/* Linkowanie wewnętrzne do pozostałych usług */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9]">
              POWIĄZANE USŁUGI RESITOP POLSKA
            </h2>
            <Link
              href="/realizacje"
              className="font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9] underline underline-offset-4"
            >
              Zobacz zrealizowane obiekty (Case Studies)
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((svc) => (
              <Link
                key={svc.slug}
                href={svc.href}
                className="p-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] hover:border-[#123C69] dark:hover:border-[#4A90D9] transition-colors flex flex-col justify-between group"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#123C69] dark:text-[#4A90D9]">
                    {svc.code}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-[#141619] dark:text-[#F5F5F3]">
                    {svc.shortTitle}
                  </h3>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6] group-hover:text-[#123C69] dark:group-hover:text-[#4A90D9]">
                  <span>Przejdź</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Formularz wyceny */}
      <section id="wycena-uslugi" className="no-print py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteForm defaultInvestmentType={formDefaultType} />
        </div>
      </section>
    </div>
  );
}
