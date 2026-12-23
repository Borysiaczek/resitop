import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/services";
import { OfferSubpageTemplate } from "@/components/oferta/OfferSubpageTemplate";
import { getCachedSiteContent } from "@/lib/cms";

const pillar = getServiceBySlug("materialy");

export const metadata: Metadata = {
  title: pillar?.seoTitle || "Materiały i wyposażenie kortów",
  description: pillar?.seoDescription,
};

const MATERIALS_CATALOG = [
  {
    code: "MAT-01",
    name: "Resitop Resurfacer (koncentrat akrylowy)",
    unit: "Pojemniki 30 kg / 50 kg",
    desc: "Żywica wyrównująco-zamykająca do stosowania na beton, asfalt oraz matę gumową.",
  },
  {
    code: "MAT-02",
    name: "Resitop Premix (powłoka wykończeniowa RAL)",
    unit: "Pojemniki 15 kg / 30 kg",
    desc: "Powłoka kolorystyczna odporna na UV w ponad 200 odcieniach palety RAL.",
  },
  {
    code: "MAT-03",
    name: "Farba akrylowa do linii + uszczelniacz krawędzi",
    unit: "Zestaw 5 kg / 15 kg",
    desc: "Wysokokontrastowa biel turniejowa RAL 9016 bez podciekania pod taśmę.",
  },
  {
    code: "MAT-04",
    name: "Maty gumowe amortyzujące 4 mm / 6 mm / 8 mm + Klej PU",
    unit: "Rolki szer. 1,25 m",
    desc: "Prefabrykowane maty SBR z dwuskładnikowym klejem poliuretanowym.",
  },
  {
    code: "MAT-05",
    name: "Słupki tenisowe turniejowe z tulejami",
    unit: "Komplet (2 szt.)",
    desc: "Aluminiowe lub stalowe malowane proszkowo z wewnętrznym mechanizmem naciągu.",
  },
  {
    code: "MAT-06",
    name: "Siatki tenisowe, taśmy centralne, ławki i tła kortowe",
    unit: "Szt. / kpl.",
    desc: "Siatki plecione 3–4 mm ze stalową linką, blendy wiatrowe z nadrukiem lub bez.",
  },
];

export default async function MaterialyPage() {
  if (!pillar) notFound();
  const content = await getCachedSiteContent();

  return (
    <OfferSubpageTemplate
      pillar={pillar}
      formDefaultType="Materiały i wyposażenie (0 zł min.)"
      heroImage={content.photos.offerImages.materialy}
      heroImageAlt="Materiały do nawierzchni akrylowych i wyposażenie kortów"
      extraContent={
        <section className="no-print border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9]">
                  ASORTYMENT DOSTĘPNY OD RĘKI
                </h2>
                <p className="mt-1 text-xl font-bold text-[#141619] dark:text-[#F5F5F3]">
                  Materiały systemowe i osprzęt kortowy
                </p>
              </div>
              <div className="px-3 py-1.5 bg-[#1B5E3A] text-white font-mono text-xs font-semibold uppercase tracking-wider">
                Minimum logistyczne: 0 zł
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#E2E0DA] dark:border-[#262C34]">
              {MATERIALS_CATALOG.map((item, idx) => (
                <div
                  key={item.code}
                  className={`p-6 border-[#E2E0DA] dark:border-[#262C34] ${
                    idx % 3 !== 2 ? "lg:border-r" : ""
                  } ${idx < 3 ? "lg:border-b" : ""} ${
                    idx % 2 === 0 ? "md:border-r lg:border-r" : "md:border-r-0"
                  } ${idx < 4 ? "md:border-b" : ""} ${idx < 5 ? "border-b md:border-b-0" : ""}`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#123C69] dark:text-[#4A90D9] mb-2">
                    <span>{item.code}</span>
                    <span>{item.unit}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#141619] dark:text-[#F5F5F3] mb-2">
                    {item.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4B5563] dark:text-[#B4BCC6]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    />
  );
}
