import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { COMPANY } from "@/data/company";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const fullItems: BreadcrumbItem[] = [{ label: "Strona główna", href: "/" }, ...items];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: fullItems.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${COMPANY.siteUrl}${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Ścieżka nawigacji" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#4B5563] dark:text-[#B4BCC6]">
          {fullItems.map((item, idx) => {
            const isLast = idx === fullItems.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#9CA3AF]" aria-hidden="true" />}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-[#123C69] dark:hover:text-[#4A90D9] underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className="text-[#141619] dark:text-[#F5F5F3] font-medium"
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
