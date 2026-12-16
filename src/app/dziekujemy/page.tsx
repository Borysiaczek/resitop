"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/data/company";
import { CopyButton } from "@/components/ui/CopyButton";

interface QuoteSummary {
  referenceId?: string;
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  investmentType?: string;
  substrate?: string;
  quantity?: string;
  ralCodes?: string;
}

const emptySubscribe = () => () => {};

function getStoredQuoteRaw(): string | null {
  try {
    return sessionStorage.getItem("resitop_last_quote");
  } catch {
    return null;
  }
}

export default function DziekujemyPage() {
  const rawSummary = useSyncExternalStore(emptySubscribe, getStoredQuoteRaw, () => null);
  let summary: QuoteSummary | null = null;
  if (rawSummary) {
    try {
      summary = JSON.parse(rawSummary);
    } catch {
      summary = null;
    }
  }

  return (
    <section className="py-16 lg:py-24 bg-[#FFFFFF] dark:bg-[#0E1114]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-[#141619] dark:border-[#39424E] bg-[#F6F5F2] dark:bg-[#151A20] p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B5E3A] text-white font-mono text-xs uppercase tracking-wider mb-6">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Zgłoszenie wyceny zarejestrowane</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141619] dark:text-[#F5F5F3]">
            Dziękujemy za przesłanie zapytania technicznego
          </h1>

          <p className="mt-4 text-base text-[#4B5563] dark:text-[#B4BCC6] leading-relaxed">
            Inżynier ds. realizacji w Resitop Polska zapozna się z parametrami podłoża i zakresem prac. <strong>{COMPANY.sla}.</strong>
          </p>

          {summary && (
            <div className="mt-8 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 font-mono text-xs space-y-2.5">
              <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E0DA] dark:border-[#262C34]">
                <span className="text-[#4B5563] dark:text-[#B4BCC6]">NR ZGŁOSZENIA:</span>
                <span className="font-bold text-[#123C69] dark:text-[#4A90D9]">
                  {summary.referenceId || "RST-2026"}
                </span>
              </div>
              {summary.name && (
                <div className="flex justify-between gap-2">
                  <span className="text-[#4B5563] dark:text-[#B4BCC6]">INWESTOR:</span>
                  <span>{summary.name}</span>
                </div>
              )}
              {summary.location && (
                <div className="flex justify-between gap-2">
                  <span className="text-[#4B5563] dark:text-[#B4BCC6]">LOKALIZACJA:</span>
                  <span>{summary.location}</span>
                </div>
              )}
              {summary.investmentType && (
                <div className="flex justify-between gap-2">
                  <span className="text-[#4B5563] dark:text-[#B4BCC6]">ZAKRES:</span>
                  <span className="text-right">{summary.investmentType}</span>
                </div>
              )}
              {summary.ralCodes && (
                <div className="pt-2 border-t border-[#E2E0DA] dark:border-[#262C34]">
                  <span className="block text-[#4B5563] dark:text-[#B4BCC6] mb-1">
                    WYBRANA KOLORYSTYKA RAL:
                  </span>
                  <span>{summary.ralCodes}</span>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 p-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
            <div>
              <span className="block text-[10px] text-[#4B5563] dark:text-[#B4BCC6]">
                PILNY KONTAKT TELEFONICZNY
              </span>
              <span className="text-sm font-bold text-[#141619] dark:text-[#F5F5F3]">
                {COMPANY.contact.phoneDisplay}
              </span>
            </div>
            <CopyButton value={COMPANY.contact.phoneDisplay} label="Kopiuj numer" />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Wróć na stronę główną</span>
            </Link>
            <Link
              href="/realizacje"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#141619] dark:border-[#39424E] font-mono text-xs font-semibold uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] hover:bg-[#141619] hover:text-white dark:hover:bg-[#F5F5F3] dark:hover:text-[#0E1114] transition-colors"
            >
              <span>Zobacz realizacje</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
