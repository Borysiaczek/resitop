"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/data/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="border border-[#E2E0DA] dark:border-[#262C34] divide-y divide-[#E2E0DA] dark:divide-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-4 hover:bg-[#F6F5F2] dark:hover:bg-[#151A20] transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-[#123C69] dark:text-[#4A90D9] pt-1 shrink-0">
                    {item.code}
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6] mb-1">
                      {item.category}
                    </span>
                    <span className="block text-base font-bold text-[#141619] dark:text-[#F5F5F3]">
                      {item.question}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#4B5563] dark:text-[#B4BCC6] shrink-0 mt-1 transition-transform ${
                    isOpen ? "rotate-180 text-[#123C69] dark:text-[#4A90D9]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                className="px-5 pb-5 sm:px-6 sm:pb-6 pl-14 sm:pl-16 text-sm leading-relaxed text-[#4B5563] dark:text-[#B4BCC6] border-t border-[#E2E0DA] dark:border-[#262C34] pt-4 bg-[#F6F5F2] dark:bg-[#151A20]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
