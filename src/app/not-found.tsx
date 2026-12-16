import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/services";

export default function NotFound() {
  return (
    <section className="py-16 lg:py-28 bg-[#FFFFFF] dark:bg-[#0E1114]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-[#141619] dark:border-[#39424E] bg-[#F6F5F2] dark:bg-[#151A20] p-8 sm:p-12">
          <div className="font-mono text-xs uppercase tracking-widest text-[#B84A27] dark:text-[#D8623B] mb-2">
            BŁĄD 404 / BRAK DOKUMENTU
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
            Nie znaleziono wskazanej strony
          </h1>
          <p className="mt-4 text-base text-[#4B5563] dark:text-[#B4BCC6] max-w-2xl">
            Podany adres URL jest nieaktualny lub został przeniesiony. Skorzystaj z szybkiej nawigacji poniżej, aby wrócić do katalogu systemów lub złożyć zapytanie ofertowe.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Strona główna</span>
            </Link>
            <Link
              href="/realizacje"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#141619] dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] hover:bg-[#141619] hover:text-white dark:hover:bg-[#F5F5F3] dark:hover:text-[#0E1114] transition-colors"
            >
              <span>Realizacje</span>
            </Link>
          </div>

          <div className="mt-10 pt-8 border-t border-[#E2E0DA] dark:border-[#262C34]">
            <div className="font-mono text-xs uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6] mb-4">
              Szybki dostęp do podstron ofertowych:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICE_PILLARS.map((svc) => (
                <Link
                  key={svc.slug}
                  href={svc.href}
                  className="p-3 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] flex items-center justify-between text-xs font-medium text-[#141619] dark:text-[#F5F5F3] hover:border-[#123C69] dark:hover:border-[#4A90D9] group"
                >
                  <span>{svc.shortTitle}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#123C69] dark:text-[#4A90D9] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
