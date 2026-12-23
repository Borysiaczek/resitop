import Link from "next/link";
import { COMPANY } from "@/data/company";
import { SERVICE_PILLARS } from "@/data/services";
import { CopyButton } from "@/components/ui/CopyButton";

export function Footer() {
  return (
    <footer className="no-print border-t border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Kolumna 1: Dane rejestrowe */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/resitop-logo.jpg"
                alt="Logo Resitop Polska"
                className="w-11 h-11 rounded-full object-cover shrink-0 border border-[#E2E0DA] dark:border-[#262C34]"
              />
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9]">
                  Dokumentacja i dane rejestrowe
                </div>
                <h2 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3]">
                  {COMPANY.name}
                </h2>
              </div>
            </div>
            <p className="text-sm text-[#4B5563] dark:text-[#B4BCC6] max-w-md">
              {COMPANY.role}. Kompleksowe wykonawstwo od podbudowy i nawierzchni akrylowych po hale łukowe, klatki padlowe i serwis.
            </p>

            <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] divide-y divide-[#E2E0DA] dark:divide-[#262C34] font-mono text-xs">
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[#4B5563] dark:text-[#B4BCC6]">ADRES</span>
                <span className="text-[#141619] dark:text-[#F5F5F3] text-right">
                  {COMPANY.address.full}
                </span>
              </div>
              <div className="px-3.5 py-2 flex items-center justify-between gap-2">
                <span className="text-[#4B5563] dark:text-[#B4BCC6]">NIP</span>
                <div className="flex items-center gap-2">
                  <span className="text-[#141619] dark:text-[#F5F5F3]">{COMPANY.legal.nip}</span>
                  <CopyButton value={COMPANY.legal.nip} label="Kopiuj" ariaLabel="Skopiuj NIP" />
                </div>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[#4B5563] dark:text-[#B4BCC6]">KRS / REGON</span>
                <span className="text-[#141619] dark:text-[#F5F5F3]">
                  {COMPANY.legal.krs} / {COMPANY.legal.regon}
                </span>
              </div>
              <div className="px-3.5 py-2 flex items-center justify-between gap-2">
                <span className="text-[#4B5563] dark:text-[#B4BCC6]">TELEFON</span>
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${COMPANY.contact.phoneHref}`}
                    className="text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                  >
                    {COMPANY.contact.phoneDisplay}
                  </a>
                  <CopyButton
                    value={COMPANY.contact.phoneDisplay}
                    label="Kopiuj"
                    ariaLabel="Skopiuj numer telefonu"
                  />
                </div>
              </div>
              <div className="px-3.5 py-2 flex items-center justify-between gap-2">
                <span className="text-[#4B5563] dark:text-[#B4BCC6]">E-MAIL</span>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${COMPANY.contact.email}`}
                    className="text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                  >
                    {COMPANY.contact.email}
                  </a>
                  <CopyButton
                    value={COMPANY.contact.email}
                    label="Kopiuj"
                    ariaLabel="Skopiuj adres e-mail"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Kolumna 2: Oferta */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-4">
              Zakres usług
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_PILLARS.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={svc.href}
                    className="inline-flex items-baseline gap-2 text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9] transition-colors"
                  >
                    <span className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
                      {svc.code}
                    </span>
                    <span>{svc.shortTitle}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-[#E2E0DA] dark:border-[#262C34]">
                <Link
                  href="/realizacje"
                  className="font-medium text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                >
                  Katalog realizacji (Case Studies)
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolumna 3: Narzędzia i dokumenty */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-4">
              Narzędzia i prawo
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#kalkulator"
                  className="text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                >
                  Kalkulator wyceny kortu
                </Link>
              </li>
              <li>
                <Link
                  href="/#konfigurator-ral"
                  className="text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                >
                  Konfigurator kolorów RAL
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                >
                  Najczęstsze pytania (FAQ)
                </Link>
              </li>
              <li>
                <Link
                  href="/#wycena"
                  className="text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                >
                  Formularz wyceny (odpowiedź 24h)
                </Link>
              </li>
              <li>
                <Link
                  href="/polityka-prywatnosci"
                  className="text-[#141619] dark:text-[#F5F5F3] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                >
                  Polityka prywatności i cookies
                </Link>
              </li>
              <li className="pt-2 border-t border-[#E2E0DA] dark:border-[#262C34]">
                <Link
                  href="/admin"
                  className="font-mono text-xs uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6] hover:text-[#123C69] dark:hover:text-[#4A90D9]"
                >
                  Panel administratora
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Dolna belka */}
        <div className="mt-10 pt-6 border-t border-[#E2E0DA] dark:border-[#262C34] flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
          <p>
            &copy; 2016–2026 {COMPANY.name}. Wszelkie prawa zastrzeżone.
          </p>
          <p>
            Ostatnia aktualizacja specyfikacji i dokumentacji: {COMPANY.lastUpdatedDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
