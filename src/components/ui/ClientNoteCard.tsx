"use client";

import { StickyNote } from "lucide-react";
import { useQuoteConfig } from "@/components/context/QuoteConfigContext";

interface ClientNoteCardProps {
  title: string;
  whatWeAdd: string;
  whatWeNeed: string;
  className?: string;
}

export function ClientNoteCard({
  title,
  whatWeAdd,
  whatWeNeed,
  className = "",
}: ClientNoteCardProps) {
  const { showClientNotes } = useQuoteConfig();

  if (!showClientNotes) return null;

  return (
    <aside
      aria-label={`Notatka dla klienta: ${title}`}
      className={`no-print border border-[#C89F65] dark:border-[#6B562B] border-l-4 border-l-[#B84A27] dark:border-l-[#D8623B] bg-[#FBF8EE] dark:bg-[#1B1912] p-4 sm:p-5 ${className}`}
    >
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#963B1D] dark:text-[#E47854] font-semibold mb-2">
        <StickyNote className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Notatka dla klienta</span>
      </div>

      <h3 className="text-sm sm:text-base font-bold text-[#141619] dark:text-[#F5F5F3] mb-3">
        {title}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 text-xs leading-relaxed">
        <div className="p-3 border border-[#E6DFC8] dark:border-[#3A3321] bg-[#FFFFFF] dark:bg-[#12110C]">
          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9] font-semibold mb-1">
            Co tutaj dodamy
          </span>
          <p className="text-[#141619] dark:text-[#F5F5F3]">{whatWeAdd}</p>
        </div>

        <div className="p-3 border border-[#E6DFC8] dark:border-[#3A3321] bg-[#FFFFFF] dark:bg-[#12110C]">
          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#B84A27] dark:text-[#D8623B] font-semibold mb-1">
            Czego będę od Państwa potrzebować
          </span>
          <p className="text-[#141619] dark:text-[#F5F5F3]">{whatWeNeed}</p>
        </div>
      </div>
    </aside>
  );
}
