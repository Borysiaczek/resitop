"use client";

import { useState } from "react";
import { CASE_STUDIES, CaseStudy } from "@/data/caseStudies";

const FILTERS = [
  { id: "all", label: "Wszystkie obiekty" },
  { id: "nawierzchnie", label: "Nawierzchnie kortowe" },
  { id: "padel", label: "Padel" },
  { id: "hale", label: "Hale łukowe" },
  { id: "renowacje", label: "Renowacje" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export function CaseStudiesGallery({ caseStudies = CASE_STUDIES }: { caseStudies?: CaseStudy[] }) {
  const [filter, setFilter] = useState<FilterId>("all");

  const items =
    filter === "all" ? caseStudies : caseStudies.filter((cs) => cs.category === filter);

  return (
    <div>
      {/* Pasek filtrów */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                active
                  ? "bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] border-[#123C69] dark:border-[#4A90D9]"
                  : "bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] border-[#E2E0DA] dark:border-[#262C34] hover:border-[#141619] dark:hover:border-[#F5F5F3]"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Szczegółowe karty realizacji */}
      <div className="space-y-8">
        {items.map((cs, index) => (
          <article
            key={cs.id}
            id={cs.id}
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
          >
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E2E0DA] dark:border-[#262C34] aspect-[4/3] lg:aspect-auto overflow-hidden">
              <img
                src={cs.image}
                alt={cs.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#4B5563] dark:text-[#B4BCC6] mb-3">
                  <span>
                    CASE 0{index + 1} / {cs.categoryLabel.toUpperCase()}
                  </span>
                  <span>ROK REALIZACJI: {cs.year}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-[#141619] dark:text-[#F5F5F3]">
                  {cs.clubName}
                </h2>
                <div className="font-mono text-xs text-[#123C69] dark:text-[#4A90D9] mt-1 mb-4">
                  {cs.location}
                </div>

                <p className="text-sm sm:text-base text-[#141619] dark:text-[#F5F5F3] leading-relaxed mb-3">
                  {cs.scope}
                </p>
                <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
                  <strong>Uwagi wykonawcze:</strong> {cs.technicalNote}
                </p>
              </div>

              <dl className="mt-6 pt-5 border-t border-[#E2E0DA] dark:border-[#262C34] grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                <div>
                  <dt className="text-[#4B5563] dark:text-[#B4BCC6]">SYSTEM:</dt>
                  <dd className="text-[#141619] dark:text-[#F5F5F3] font-semibold mt-0.5">
                    {cs.systemUsed}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4B5563] dark:text-[#B4BCC6]">POWIERZCHNIA / CZAS:</dt>
                  <dd className="text-[#141619] dark:text-[#F5F5F3] font-semibold mt-0.5">
                    {cs.area} | {cs.duration}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[#4B5563] dark:text-[#B4BCC6]">KOLORYSTYKA RAL:</dt>
                  <dd className="text-[#141619] dark:text-[#F5F5F3] mt-0.5">{cs.ralColors}</dd>
                </div>
                {cs.hasItfCertificate && (
                  <div className="sm:col-span-2 pt-1 text-[#1B5E3A] dark:text-[#38A169] font-semibold">
                    STATUS: Oficjalny Certyfikat ITF (Resitop Hard Standard)
                  </div>
                )}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
