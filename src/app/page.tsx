import Link from "next/link";
import { COMPANY } from "@/data/company";
import { SERVICE_PILLARS } from "@/data/services";
import { RENOVATION_COMPARISON, VIDEO_SLOTS } from "@/data/caseStudies";
import { TEAM_PHOTO_SLOT } from "@/data/teamAndTestimonials";
import { FAQ_ITEMS } from "@/data/faq";
import { getCachedSiteContent } from "@/lib/cms";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { CourtPriceCalculator } from "@/components/interactive/CourtPriceCalculator";
import { CourtColorConfigurator } from "@/components/interactive/CourtColorConfigurator";
import { FaqAccordion } from "@/components/interactive/FaqAccordion";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { SystemCrossSection } from "@/components/interactive/SystemCrossSection";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { CopyButton } from "@/components/ui/CopyButton";

export default async function HomePage() {
  const content = await getCachedSiteContent();
  const { photos, pricing, caseStudies, testimonials } = content;

  const offerImageMap: Record<string, string> = {
    nawierzchnie: photos.offerImages.nawierzchnie,
    padel: photos.offerImages.padel,
    "hale-lukowe": photos.offerImages.haleLukowe,
    renowacje: photos.offerImages.renowacje,
    materialy: photos.offerImages.materialy,
  };

  return (
    <>
      {/* =========================================================
          HERO (LAYOUT INSPIROWANY PANORAMAOS.PL + STYL RESITOP)
         ========================================================= */}
      <HeroCarousel slides={photos.heroSlides} pricing={pricing} />

      {/* Kompaktowy pasek 4 najważniejszych liczb */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#E2E0DA] dark:divide-[#262C34]">
            <div className="py-5 pr-4 lg:px-6 first:pl-0">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#141619] dark:text-[#F5F5F3]">
                10+ <span className="font-mono text-xs font-semibold text-[#123C69] dark:text-[#4A90D9]">lat</span>
              </div>
              <div className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mt-0.5">
                Od 2016 r. w całej Polsce
              </div>
            </div>
            <div className="py-5 pl-4 lg:px-6 border-t-0">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#141619] dark:text-[#F5F5F3]">
                do {pricing.maxDaysPerCourt}{" "}
                <span className="font-mono text-xs font-semibold text-[#123C69] dark:text-[#4A90D9]">dni</span>
              </div>
              <div className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mt-0.5">
                Wykonanie 1 kortu
              </div>
            </div>
            <div className="py-5 pr-4 lg:px-6 border-t lg:border-t-0 border-[#E2E0DA] dark:border-[#262C34] max-lg:border-l-0">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#141619] dark:text-[#F5F5F3]">
                200+ <span className="font-mono text-xs font-semibold text-[#123C69] dark:text-[#4A90D9]">RAL</span>
              </div>
              <div className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mt-0.5">
                Pełna paleta kolorów
              </div>
            </div>
            <div className="py-5 pl-4 lg:px-6 border-t lg:border-t-0 border-[#E2E0DA] dark:border-[#262C34]">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#141619] dark:text-[#F5F5F3]">
                0 zł <span className="font-mono text-xs font-semibold text-[#1B5E3A] dark:text-[#38A169]">min.</span>
              </div>
              <div className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mt-0.5">
                Zamówienia materiałów
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          01 / OFERTA (WYŻEJ — ZARAZ POD HERO)
         ========================================================= */}
      <section
        id="oferta"
        className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1.5">
                01 / OFERTA
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
                Czym się zajmujemy
              </h2>
            </div>
            <Link
              href="/oferta"
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] hover:text-[#B84A27] dark:hover:text-[#D8623B] group"
            >
              <span className="w-8 h-[1px] bg-current group-hover:w-12 transition-all" aria-hidden="true" />
              <span>Cała oferta</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.slug}
                className={`border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] flex flex-col justify-between group ${
                  idx === 3 ? "lg:col-span-1" : ""
                } ${idx === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}
              >
                <div className={idx === 4 ? "lg:grid lg:grid-cols-12 lg:items-stretch h-full" : "flex flex-col h-full"}>
                  <div
                    className={`overflow-hidden border-b ${
                      idx === 4 ? "lg:col-span-5 lg:border-b-0 lg:border-r aspect-[16/10] lg:aspect-auto" : "aspect-[16/10]"
                    } border-[#E2E0DA] dark:border-[#262C34] relative`}
                  >
                    <img
                      src={offerImageMap[pillar.slug] || "/images/hero-court.jpg"}
                      alt={pillar.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#0E1114]/85 text-white font-mono text-[10px] tracking-wider">
                      {pillar.code}
                    </span>
                  </div>

                  <div className={`${idx === 4 ? "lg:col-span-7" : "flex-1"} p-5 flex flex-col justify-between`}>
                    <div>
                      <h3 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                        <Link
                          href={pillar.href}
                          className="hover:text-[#123C69] dark:hover:text-[#4A90D9] transition-colors"
                        >
                          {pillar.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                        {pillar.lead}
                      </p>
                      <ul className="mt-3 space-y-1 font-mono text-[11px] text-[#141619] dark:text-[#E2E6EC]">
                        {pillar.highlights.slice(0, 2).map((hl, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#B84A27] dark:text-[#D8623B]" aria-hidden="true">/</span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#E2E0DA] dark:border-[#262C34]">
                      <Link
                        href={pillar.href}
                        className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider font-semibold text-[#123C69] dark:text-[#4A90D9] hover:text-[#B84A27] dark:hover:text-[#D8623B] group/link"
                      >
                        <span className="w-6 h-[1px] bg-current group-hover/link:w-10 transition-all" aria-hidden="true" />
                        <span>Specyfikacja</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          02 / KONFIGURATOR KOLORÓW KORTU (DUŻY, REALISTYCZNY RAL)
         ========================================================= */}
      <CourtColorConfigurator />

      {/* =========================================================
          03 / NAJCZĘSTSZE PYTANIA (WYŻEJ!)
         ========================================================= */}
      <section
        id="faq"
        className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9]">
                03 / NAJCZĘSTSZE PYTANIA
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
                Krótkie odpowiedzi przed wyceną
              </h2>
              <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6]">
                Terminy, wymagania podłoża, certyfikat ITF i dostawy materiałów.
              </p>
              <a
                href="#wycena"
                className="inline-flex items-center gap-2.5 pt-2 font-mono text-xs uppercase tracking-wider font-semibold text-[#B84A27] dark:text-[#D8623B] hover:text-[#123C69] dark:hover:text-[#4A90D9] group"
              >
                <span className="w-6 h-[1px] bg-current group-hover:w-10 transition-all" aria-hidden="true" />
                <span>Zapytaj o wycenę</span>
              </a>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          04 / REALIZACJE (SIATKA Z PASKIEM JAK PANORAMAOS.PL)
         ========================================================= */}
      <section
        id="realizacje"
        className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1.5">
                04 / REALIZACJE
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
                Wybrane obiekty w Polsce
              </h2>
            </div>
            <Link
              href="/realizacje"
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] hover:text-[#B84A27] dark:hover:text-[#D8623B] group"
            >
              <span className="w-8 h-[1px] bg-current group-hover:w-12 transition-all" aria-hidden="true" />
              <span>Zobacz wszystkie</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((cs) => (
              <article
                key={cs.id}
                className="group border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={cs.image}
                    alt={cs.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Granatowy pasek tytułowy u dołu zdjęcia w stylu panoramaos.pl */}
                  <div className="absolute inset-x-0 bottom-0 bg-[#123C69]/90 px-4 py-3 text-white">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-white/75">
                      <span>{cs.categoryLabel}</span>
                      <span>{cs.year}</span>
                    </div>
                    <h3 className="text-base font-bold leading-snug mt-0.5 truncate">
                      {cs.clubName}
                    </h3>
                  </div>
                </div>
                <div className="px-4 py-3 font-mono text-[11px] flex items-center justify-between gap-2 text-[#4B5563] dark:text-[#B4BCC6]">
                  <span className="truncate">{cs.location}</span>
                  <span className="text-[#141619] dark:text-[#F5F5F3] font-semibold shrink-0">
                    {cs.area.split("(")[0].trim()}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Suwak Przed/Po + krótkie wideo */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <BeforeAfterSlider
                beforeImage={photos.renovationBeforeImage}
                beforeAlt={RENOVATION_COMPARISON.beforeAlt}
                afterImage={photos.renovationAfterImage}
                afterAlt={RENOVATION_COMPARISON.afterAlt}
                location={RENOVATION_COMPARISON.location}
                system={RENOVATION_COMPARISON.system}
                summary={RENOVATION_COMPARISON.summary}
              />
            </div>

            <div className="lg:col-span-4 space-y-4">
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
                      <div className="absolute inset-0 bg-[#141619]/60 flex flex-col items-start justify-end p-3.5 text-white">
                        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-white/80 mb-1">
                          WIDEO / {slot.durationLabel}
                        </span>
                        <span className="text-xs font-semibold">{slot.location}</span>
                      </div>
                    </div>
                  )}
                  <div className="p-3.5">
                    <h3 className="text-sm font-bold text-[#141619] dark:text-[#F5F5F3]">
                      {slot.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          05 / INTERAKTYWNY PRZEKRÓJ SYSTEMU
         ========================================================= */}
      <SystemCrossSection />

      {/* =========================================================
          06 / OPINIE INWESTORÓW I ZESPÓŁ
         ========================================================= */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="pb-6 mb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1.5">
              06 / OPINIE I ZESPÓŁ
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Opinie właścicieli klubów i inwestorów
            </h2>
          </div>

          {photos.teamPhotoUrl && (
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] mb-8">
              <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#E2E0DA] dark:border-[#262C34]">
                <img
                  src={photos.teamPhotoUrl}
                  alt={TEAM_PHOTO_SLOT.photoAlt}
                  className="w-full h-full max-h-[340px] object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3] mb-2">
                  {TEAM_PHOTO_SLOT.captionTitle}
                </h3>
                <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                  Własne brygady wykonawcze, bez przypadkowych podwykonawców. Działamy w całej Polsce z bazy w Rzeszowie.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="p-5 sm:p-6 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] mb-2.5">
                    {item.system}
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#141619] dark:text-[#F5F5F3]">
                    „{item.quote}”
                  </p>
                </div>
                <footer className="mt-4 pt-3 border-t border-[#E2E0DA] dark:border-[#262C34] flex items-center justify-between gap-4 font-mono text-xs">
                  <div>
                    <span className="font-semibold text-[#141619] dark:text-[#F5F5F3]">
                      {item.author}
                    </span>
                    <span className="block text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
                      {item.role} / {item.facility}
                    </span>
                  </div>
                  <span className="text-[#4B5563] dark:text-[#B4BCC6]">{item.location}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          07 / KALKULATOR KOSZTU (m² × STAWKA) I CZASU WYKONANIA
         ========================================================= */}
      <CourtPriceCalculator pricing={pricing} />

      {/* =========================================================
          08 / KRÓTKI FORMULARZ WYCENY I KONTAKT (BEZ MAPY)
         ========================================================= */}
      <section id="wycena" className="no-print bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="pb-6 mb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1.5">
              08 / WYCENA I KONTAKT
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Szybkie zapytanie o wycenę
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <QuoteForm />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-6">
                <div className="font-mono text-xs uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] mb-4">
                  KONTAKT BEZPOŚREDNI
                </div>
                <div className="space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E0DA] dark:border-[#262C34]">
                    <div>
                      <span className="block text-[10px] text-[#4B5563] dark:text-[#B4BCC6]">
                        TELEFON
                      </span>
                      <a
                        href={`tel:${COMPANY.contact.phoneHref}`}
                        className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69]"
                      >
                        {COMPANY.contact.phoneDisplay}
                      </a>
                    </div>
                    <CopyButton
                      value={COMPANY.contact.phoneDisplay}
                      label="Kopiuj"
                      ariaLabel="Skopiuj telefon"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E0DA] dark:border-[#262C34]">
                    <div>
                      <span className="block text-[10px] text-[#4B5563] dark:text-[#B4BCC6]">
                        E-MAIL
                      </span>
                      <a
                        href={`mailto:${COMPANY.contact.email}`}
                        className="text-sm font-bold text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69]"
                      >
                        {COMPANY.contact.email}
                      </a>
                    </div>
                    <CopyButton
                      value={COMPANY.contact.email}
                      label="Kopiuj"
                      ariaLabel="Skopiuj e-mail"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E0DA] dark:border-[#262C34]">
                    <div>
                      <span className="block text-[10px] text-[#4B5563] dark:text-[#B4BCC6]">
                        DANE SPÓŁKI
                      </span>
                      <span className="text-xs text-[#141619] dark:text-[#F5F5F3] block mt-0.5">
                        {COMPANY.address.full}
                      </span>
                      <span className="text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                        NIP: {COMPANY.legal.nip}
                      </span>
                    </div>
                    <CopyButton value={COMPANY.legal.nip} label="Kopiuj NIP" ariaLabel="Skopiuj NIP" />
                  </div>

                  <div className="text-[11px] text-[#1B5E3A] dark:text-[#38A169] font-semibold">
                    {COMPANY.hours} • Obsługa całej Polski
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
