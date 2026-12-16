import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Polityka prywatności i pliki cookies",
  description:
    "Polityka prywatności RODO oraz zasady wykorzystania plików cookies w serwisie Resitop Polska Sp. z o.o.",
};

export default function PolitykaPrywatnosciPage() {
  return (
    <div className="bg-[#FFFFFF] dark:bg-[#0E1114]">
      <section className="border-b border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumbs items={[{ label: "Polityka prywatności" }]} />
          <div className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-2">
            DOKUMENTACJA PRAWNA I RODO
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
            Polityka prywatności i zasady plików cookies
          </h1>
          <div className="mt-4 inline-block font-mono text-xs px-3 py-1.5 border border-[#141619] dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114]">
            Data ostatniej aktualizacji: <strong>{COMPANY.lastUpdatedDisplay}</strong>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-sm leading-relaxed text-[#4B5563] dark:text-[#B4BCC6]">
        <div>
          <h2 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3] mb-3">
            1. Administrator danych osobowych
          </h2>
          <p>
            Administratorem danych osobowych przetwarzanych w związku z korzystaniem z serwisu internetowego oraz formularza wyceny jest{" "}
            <strong className="text-[#141619] dark:text-[#F5F5F3]">{COMPANY.name}</strong> z siedzibą pod adresem:{" "}
            {COMPANY.address.full}, NIP: {COMPANY.legal.nip}, KRS: {COMPANY.legal.krs}, REGON:{" "}
            {COMPANY.legal.regon}. Kontakt z Administratorem możliwy jest pod adresem e-mail:{" "}
            {COMPANY.contact.email} oraz telefonicznie: {COMPANY.contact.phoneDisplay}.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3] mb-3">
            2. Cele, zakres i podstawa prawna przetwarzania danych
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Przygotowanie kosztorysu i odpowiedź na zapytanie ofertowe</strong> (art. 6 ust. 1 lit. b oraz lit. f RODO): dane podane w formularzu wyceny (imię i nazwisko/firma, telefon, e-mail, lokalizacja, parametry kortu i wybrane kody RAL).
            </li>
            <li>
              <strong>Analityka techniczna i pomiar skuteczności kampanii</strong> (art. 6 ust. 1 lit. a RODO): opcjonalne statystyki Google Analytics 4 uruchamiane wyłącznie po wyrażeniu zgody w banerze cookies oraz parametry UTM przekazywane z adresu URL.
            </li>
            <li>
              <strong>Dochodzenie roszczeń oraz realizacja obowiązków księgowo-podatkowych</strong> w przypadku zawarcia umowy wykonawczej lub sprzedaży materiałów (art. 6 ust. 1 lit. c oraz lit. f RODO).
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3] mb-3">
            3. Okres przechowywania danych i prawa osób
          </h2>
          <p>
            Dane z zapytań ofertowych przetwarzane są przez okres niezbędny do przygotowania wyceny oraz prowadzenia korespondencji handlowej, a w przypadku zawarcia umowy przez okres wynikający z przepisów podatkowych. Każdej osobie przysługuje prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, wniesienia sprzeciwu oraz skargi do Prezesa Urzędu Ochrony Danych Osobowych (UODO).
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3] mb-3">
            4. Pliki cookies i pamięć lokalna przeglądarki
          </h2>
          <p>
            Serwis wykorzystuje niezbędne mechanizmy pamięci przeglądarki (<code className="font-mono">localStorage</code> / <code className="font-mono">sessionStorage</code>) w celu zapamiętania wybranego motywu jasnego/ciemnego, wybranych kolorów RAL z konfiguratora oraz decyzji dotyczącej cookies. Pliki analityczne Google Analytics 4 aktywowane są wyłącznie po wybraniu opcji „Akceptuj wszystkie”.
          </p>
        </div>
      </section>
    </div>
  );
}
