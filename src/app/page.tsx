import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { COMPANY } from "@/data/company";
import { COMPANY_STATS } from "@/data/stats";
import { SERVICE_PILLARS } from "@/data/services";
import { PROCESS_STEPS } from "@/data/process";
import { CASE_STUDIES, RENOVATION_COMPARISON, VIDEO_SLOTS } from "@/data/caseStudies";
import { TEAM_PHOTO_SLOT, TESTIMONIALS } from "@/data/teamAndTestimonials";
import { FAQ_ITEMS } from "@/data/faq";
import { SystemCrossSection } from "@/components/interactive/SystemCrossSection";
import { CourtColorConfigurator } from "@/components/interactive/CourtColorConfigurator";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { FaqAccordion } from "@/components/interactive/FaqAccordion";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { CopyButton } from "@/components/ui/CopyButton";
import { ClientNoteCard } from "@/components/ui/ClientNoteCard";

export default function HomePage() {
  return (
    <>
      {/* =========================================================
          HERO (BRAK BADGE'A NAD H1, CTA ABOVE THE FOLD)
         ========================================================= */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Lewa kolumna: Tekst i CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="font-mono text-xs uppercase tracking-widest text-[#4B5563] dark:text-[#B4BCC6]">
                RESITOP POLSKA SP. Z O.O. / GENERALNY WYKONAWCA OD 2016 R.
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06] text-[#141619] dark:text-[#F5F5F3]">
                Korty tenisowe, klatki do padla i hale łukowe wykonywane według norm turniejowych.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#B4BCC6] max-w-2xl">
                Realizujemy kompletne obiekty sportowe od wytycznych dla podbudowy po certyfikowaną nawierzchnię akrylową Resitop Hard, konstrukcje hal BSH, renowacje spękań i dostawy materiałów bez minimum logistycznego.
              </p>

              {/* CTA powyżej linii zgięcia */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#wycena"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider border border-[#123C69] dark:border-[#4A90D9] hover:bg-[#B84A27] hover:border-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:border-[#D8623B] dark:hover:text-white transition-colors group"
                >
                  <span>Zamów wycenę techniczną</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>

                <a
                  href="#przekroj-systemu"
                  className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] font-mono text-xs font-semibold uppercase tracking-wider border border-[#141619] dark:border-[#39424E] hover:bg-[#141619] hover:text-white dark:hover:bg-[#F5F5F3] dark:hover:text-[#0E1114] transition-colors"
                >
                  <span>Zobacz przekrój systemu</span>
                </a>
              </div>

              {/* Obietnica czasu odpowiedzi + certyfikacja */}
              <div className="pt-4 border-t border-[#E2E0DA] dark:border-[#262C34] grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-3 bg-[#F6F5F2] dark:bg-[#151A20] border border-[#E2E0DA] dark:border-[#262C34]">
                  <span className="block text-[10px] uppercase tracking-wider text-[#1B5E3A] dark:text-[#38A169] font-semibold">
                    Gwarancja kontaktu
                  </span>
                  <span className="block mt-1 text-[#141619] dark:text-[#F5F5F3]">
                    {COMPANY.sla}
                  </span>
                </div>
                <div className="p-3 bg-[#F6F5F2] dark:bg-[#151A20] border border-[#E2E0DA] dark:border-[#262C34]">
                  <span className="block text-[10px] uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] font-semibold">
                    Flagowy system Resitop Hard Standard
                  </span>
                  <span className="block mt-1 text-[#141619] dark:text-[#F5F5F3]">
                    Oficjalny Certyfikat ITF Category 3
                  </span>
                </div>
              </div>
            </div>

            {/* Prawa kolumna: Zdjęcie architektoniczne z podpisem technicznym */}
            <div className="lg:col-span-5">
              <figure className="border border-[#141619] dark:border-[#39424E] bg-[#F6F5F2] dark:bg-[#151A20]">
                <div className="aspect-[16/10] lg:aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/hero-court.jpg"
                    alt="Kort tenisowy z nawierzchnią akrylową Resitop Hard: granatowe pole gry, ciemnozielony wybieg i białe linie turniejowe"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 border-t border-[#E2E0DA] dark:border-[#262C34] font-mono text-xs space-y-1">
                  <div className="flex items-center justify-between text-[#141619] dark:text-[#F5F5F3] font-semibold">
                    <span>RESITOP HARD / UKŁAD TURNIEJOWY</span>
                    <span>RAL 5013 + RAL 6005</span>
                  </div>
                  <p className="text-[#4B5563] dark:text-[#B4BCC6]">
                    Czas wykonania na przygotowanej płycie: maks. 10 dni roboczych na 1 korcie.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          01 / LICZBY I KONKRETY W SIATCE ARCHITEKTONICZNEJ
         ========================================================= */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-1">
                01 / PARAMETRY WYKONAWCZE
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#141619] dark:text-[#F5F5F3]">
                Konkretne dane operacyjne i logistyczne
              </h2>
            </div>
            <div className="font-mono text-xs text-[#4B5563] dark:text-[#B4BCC6]">
              Obsługa inwestycji w całej Polsce
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
            {COMPANY_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`p-6 border-[#E2E0DA] dark:border-[#262C34] ${
                  idx % 3 !== 2 ? "lg:border-r" : ""
                } ${idx < 3 ? "lg:border-b" : ""} ${
                  idx % 2 === 0 ? "sm:border-r lg:border-r" : "sm:border-r-0"
                } ${idx < 4 ? "sm:border-b" : ""} ${idx < 5 ? "border-b sm:border-b-0" : ""}`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mb-3">
                  <span>{stat.code}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
                    {stat.value}
                  </span>
                  {stat.unit && (
                    <span className="font-mono text-xs uppercase text-[#123C69] dark:text-[#4A90D9] font-semibold">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <div className="mt-2 text-sm font-bold text-[#141619] dark:text-[#F5F5F3]">
                  {stat.label}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563] dark:text-[#B4BCC6]">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>

          <ClientNoteCard
            className="mt-6"
            title="Potwierdzenie liczb wykonawczych (pola 05 i 06)"
            whatWeAdd="W polach 05 i 06 wyświetlimy dokładne, oficjalne statystyki firmy Resitop Polska: łączną liczbę wykonanych kortów od 2016 roku oraz aktualną liczbę inwestycji zrealizowanych w 2026 roku."
            whatWeNeed="Prośba o podanie rzeczywistej łącznej liczby wykonanych kortów (obecnie robocze 120+) oraz liczby projektów z bieżącego roku (obecnie 18)."
          />
        </div>
      </section>

      {/* =========================================================
          02 / 5-FILAROWA OFERTA (KLASYCZNA LISTA ARCHITEKTONICZNA)
         ========================================================= */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div className="lg:col-span-8">
              <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
                02 / ZAKRES WYKONAWSTWA I DYSTRYBUCJI
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
                Pięć filarów oferty Resitop Polska
              </h2>
            </div>
            <div className="lg:col-span-4 flex lg:items-end lg:justify-end">
              <Link
                href="/oferta"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] hover:text-[#B84A27] dark:hover:text-[#D8623B] group"
              >
                <span>Zestawienie wszystkich usług</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[#E2E0DA] dark:divide-[#262C34] border-b border-[#E2E0DA] dark:border-[#262C34]">
            {SERVICE_PILLARS.map((pillar) => (
              <article
                key={pillar.slug}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-2 font-mono text-sm font-semibold text-[#123C69] dark:text-[#4A90D9]">
                  {pillar.code}
                </div>

                <div className="lg:col-span-5 space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#141619] dark:text-[#F5F5F3]">
                    <Link
                      href={pillar.href}
                      className="hover:text-[#123C69] dark:hover:text-[#4A90D9] transition-colors"
                    >
                      {pillar.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <ul className="space-y-1.5 text-xs text-[#141619] dark:text-[#F5F5F3] font-mono">
                    {pillar.highlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#B84A27] dark:text-[#D8623B]" aria-hidden="true">
                          /
                        </span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <Link
                    href={pillar.href}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#141619] dark:border-[#39424E] font-mono text-xs font-semibold uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] hover:bg-[#123C69] hover:text-white hover:border-[#123C69] dark:hover:bg-[#4A90D9] dark:hover:text-[#0E1114] dark:hover:border-[#4A90D9] transition-colors group"
                  >
                    <span>Specyfikacja</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          03 / INTERAKTYWNY PRZEKRÓJ TECHNICZNY SYSTEMU
         ========================================================= */}
      <SystemCrossSection />

      {/* =========================================================
          04 / KONFIGURATOR KOLORÓW KORTU (RAL)
         ========================================================= */}
      <CourtColorConfigurator />

      {/* =========================================================
          05 / KOMPLEKSOWY PROCES REALIZACJI OD A DO Z
         ========================================================= */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="pb-8 mb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
              05 / PROCES REALIZACJI OD A DO Z
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Od doradztwa po wieloletni serwis nawierzchni
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#E2E0DA] dark:border-[#262C34]">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.step}
                className={`p-6 border-[#E2E0DA] dark:border-[#262C34] flex flex-col justify-between ${
                  idx % 3 !== 2 ? "lg:border-r" : ""
                } ${idx < 3 ? "lg:border-b" : ""} ${
                  idx % 2 === 0 ? "md:border-r lg:border-r" : "md:border-r-0"
                } ${idx < 4 ? "md:border-b" : ""} ${idx < 5 ? "border-b md:border-b-0" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs mb-4">
                    <span className="px-2 py-0.5 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-semibold">
                      ETAP {step.step}
                    </span>
                    <span className="text-[#4B5563] dark:text-[#B4BCC6]">{step.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2E0DA] dark:border-[#262C34] font-mono text-[11px] text-[#141619] dark:text-[#F5F5F3]">
                  Wynik: {step.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          06 / REALIZACJE, SUWAK PRZED/PO I SLOTY WIDEO
         ========================================================= */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div className="lg:col-span-8">
              <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
                06 / REALIZACJE I DOKUMENTACJA WYKONAWCZA
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
                Wybrane obiekty w całej Polsce
              </h2>
            </div>
            <div className="lg:col-span-4 flex lg:items-end lg:justify-end">
              <Link
                href="/realizacje"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#141619] dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] hover:bg-[#123C69] hover:text-white hover:border-[#123C69] dark:hover:bg-[#4A90D9] dark:hover:text-[#0E1114] transition-colors group"
              >
                <span>Wszystkie Case Studies</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Siatka 6 realizacji */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden border-b border-[#E2E0DA] dark:border-[#262C34]">
                    <img
                      src={cs.image}
                      alt={cs.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6] mb-2">
                      <span>{cs.categoryLabel}</span>
                      <span>{cs.year}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                      {cs.clubName}
                    </h3>
                    <div className="font-mono text-xs text-[#123C69] dark:text-[#4A90D9] mt-0.5 mb-3">
                      {cs.location}
                    </div>
                    <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                      {cs.scope}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] font-mono text-[11px] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4B5563] dark:text-[#B4BCC6]">System:</span>
                    <span className="text-[#141619] dark:text-[#F5F5F3] font-semibold text-right">
                      {cs.systemUsed}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4B5563] dark:text-[#B4BCC6]">Powierzchnia:</span>
                    <span className="text-[#141619] dark:text-[#F5F5F3]">{cs.area}</span>
                  </div>
                  {cs.hasItfCertificate && (
                    <div className="pt-1 text-[#1B5E3A] dark:text-[#38A169] font-semibold">
                      Certyfikacja: Oficjalny Certyfikat ITF
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Suwak Przed/Po dla sekcji renowacji */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <BeforeAfterSlider
                beforeImage={RENOVATION_COMPARISON.beforeImage}
                beforeAlt={RENOVATION_COMPARISON.beforeAlt}
                afterImage={RENOVATION_COMPARISON.afterImage}
                afterAlt={RENOVATION_COMPARISON.afterAlt}
                location={RENOVATION_COMPARISON.location}
                system={RENOVATION_COMPARISON.system}
                summary={RENOVATION_COMPARISON.summary}
              />
            </div>

            {/* Materiały wideo z realizacji */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
                <div className="font-mono text-xs uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] mb-1">
                  MATERIAŁY WIDEO Z REALIZACJI
                </div>
                <p className="text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                  Krótkie materiały pokazujące kolejne etapy aplikacji warstw akrylowych oraz montażu konstrukcji klatek i hal.
                </p>
              </div>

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
                          MATERIAŁ WIDEO / {slot.durationLabel}
                        </span>
                        <span className="text-xs font-semibold">{slot.location}</span>
                      </div>
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#141619] dark:text-[#F5F5F3]">
                      {slot.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                      {slot.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ClientNoteCard
            className="mt-8"
            title="Autentyczne zdjęcia obiektów, para Przed/Po oraz krótkie filmy z budowy"
            whatWeAdd="W sekcji realizacji, w porównaniu Przed/Po oraz w bocznych kafelkach wideo podłączymy prawdziwe zdjęcia i nagrania z Państwa inwestycji (Ace Tennis Raszyn, Warszawa, Tarnowo Podgórne, Rzeszów, Podkowa Leśna, Gościno)."
            whatWeNeed="Po 2–3 zdjęcia w dobrej jakości z wymienionych realizacji, parę zdjęć Przed i Po z jednego wybranego remontu kortu (najlepiej z tego samego narożnika lub linii końcowej) oraz 1–2 krótkie ujęcia wideo z budowy (20–60 s, wystarczą nagrania pionowe lub poziome z telefonu)."
          />
        </div>
      </section>

      {/* =========================================================
          07 / ZESPÓŁ NA KORCIE I OPINIE INWESTORÓW
         ========================================================= */}
      <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="pb-8 mb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
              07 / ZESPÓŁ WYKONAWCZY I REFERENCJE
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Własne brygady wykonawcze i opinie inwestorów
            </h2>
          </div>

          {/* Slot na prawdziwe zdjęcie zespołu na korcie */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] mb-10">
            <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#E2E0DA] dark:border-[#262C34]">
              {TEAM_PHOTO_SLOT.photoUrl ? (
                <img
                  src={TEAM_PHOTO_SLOT.photoUrl}
                  alt={TEAM_PHOTO_SLOT.photoAlt}
                  className="w-full h-full min-h-[280px] object-cover"
                />
              ) : (
                <div className="h-full min-h-[280px] p-6 sm:p-8 blueprint-grid flex flex-col justify-center bg-[#FFFFFF] dark:bg-[#0E1114]">
                  <ClientNoteCard
                    title="Zdjęcie zespołu wykonawczego na korcie"
                    whatWeAdd="W tym miejscu wyświetlimy autentyczną fotografię brygady wykonawczej lub kadry technicznej Resitop Polska bezpośrednio na gotowym korcie, budującą zaufanie inwestorów."
                    whatWeNeed="1–2 poziome zdjęcia zespołu na obiekcie w świetle dziennym (w pełnej rozdzielczości prosto z telefonu lub aparatu, bez nakładek tekstowych)."
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3] mb-3">
                  {TEAM_PHOTO_SLOT.captionTitle}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#B4BCC6]">
                  {TEAM_PHOTO_SLOT.captionText}
                </p>
              </div>
              <dl className="mt-6 pt-5 border-t border-[#E2E0DA] dark:border-[#262C34] space-y-2.5 font-mono text-xs">
                {TEAM_PHOTO_SLOT.metadata.map((m) => (
                  <div key={m.label} className="grid grid-cols-12 gap-2">
                    <dt className="col-span-4 text-[#4B5563] dark:text-[#B4BCC6]">{m.label}:</dt>
                    <dd className="col-span-8 text-[#141619] dark:text-[#F5F5F3]">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Zweryfikowane opinie właścicieli klubów */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="p-6 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] mb-3">
                    {item.system}
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#141619] dark:text-[#F5F5F3]">
                    „{item.quote}”
                  </p>
                </div>
                <footer className="mt-5 pt-4 border-t border-[#E2E0DA] dark:border-[#262C34] flex items-center justify-between gap-4 font-mono text-xs">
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

          <ClientNoteCard
            className="mt-6"
            title="Autoryzowane opinie właścicieli klubów i inwestorów"
            whatWeAdd="Obecne wypowiedzi pełnią rolę makiety struktury. Po wdrożeniu wstawimy tu zweryfikowane referencje od realnych klubów, OSiR-ów i inwestorów prywatnych (opcjonalnie ze skanem listu referencyjnego lub logotypem klubu)."
            whatWeNeed="3–4 krótkie, autoryzowane opinie (imię i nazwisko lub inicjały, stanowisko, nazwa obiektu/miasto oraz 2–3 zdania o współpracy)."
          />
        </div>
      </section>

      {/* =========================================================
          08 / EXPANDABLE FAQ
         ========================================================= */}
      <section
        id="faq"
        className="no-print border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
                08 / PYTANIA TECHNICZNE
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
                Najczęstsze pytania inwestorów
              </h2>
              <p className="mt-3 text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                Szczegóły dotyczące terminów aplikacji, wymagań podbudowy betonowej, certyfikacji ITF oraz zamówień materiałów bez minimum logistycznego.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          09 / WYCENA, DANE KONTAKTOWE I MAPA RZESZÓW
         ========================================================= */}
      <section id="wycena" className="no-print bg-[#FFFFFF] dark:bg-[#0E1114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="pb-8 mb-8 border-b border-[#E2E0DA] dark:border-[#262C34]">
            <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
              09 / WYCENA I LOKALIZACJA SIEDZIBY
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
              Zamów wycenę lub skontaktuj się z działem technicznym
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Formularz wyceny */}
            <div className="lg:col-span-7">
              <QuoteForm />
            </div>

            {/* Prawa kolumna: Dane kontaktowe + Mapa Google */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] p-6">
                <div className="font-mono text-xs uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] mb-3">
                  BEZPOŚREDNI KONTAKT INŻYNIERYJNY
                </div>
                <div className="space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E0DA] dark:border-[#262C34]">
                    <div>
                      <span className="block text-[10px] text-[#4B5563] dark:text-[#B4BCC6]">
                        TELEFON BEZPOŚREDNI
                      </span>
                      <a
                        href={`tel:${COMPANY.contact.phoneHref}`}
                        className="text-base font-bold text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69]"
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
                        E-MAIL BIURO / WYCENY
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

                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="block text-[10px] text-[#4B5563] dark:text-[#B4BCC6]">
                        SIEDZIBA SPÓŁKI / NIP
                      </span>
                      <span className="text-xs text-[#141619] dark:text-[#F5F5F3] block">
                        {COMPANY.address.full}
                      </span>
                      <span className="text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                        NIP: {COMPANY.legal.nip}
                      </span>
                    </div>
                    <CopyButton value={COMPANY.legal.nip} label="Kopiuj NIP" ariaLabel="Skopiuj NIP" />
                  </div>
                </div>
              </div>

              {/* Mapa Google dla Rzeszowa + Wyznacz trasę */}
              <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
                <div className="px-4 py-3 border-b border-[#E2E0DA] dark:border-[#262C34] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#141619] dark:text-[#F5F5F3]">
                    <MapPin className="w-4 h-4 text-[#B84A27]" aria-hidden="true" />
                    <span>{COMPANY.address.full}</span>
                  </div>
                  <a
                    href={COMPANY.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] hover:text-[#B84A27]"
                  >
                    <span>Wyznacz trasę</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="aspect-[4/3] w-full bg-[#F6F5F2] dark:bg-[#151A20]">
                  <iframe
                    title="Mapa lokalizacji siedziby Resitop Polska Sp. z o.o. w Rzeszowie"
                    src={COMPANY.maps.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
