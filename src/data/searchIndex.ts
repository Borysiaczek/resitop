import { SERVICE_PILLARS } from "./services";
import { SYSTEM_VARIANTS } from "./systems";
import { CASE_STUDIES } from "./caseStudies";
import { FAQ_ITEMS } from "./faq";

export interface SearchEntry {
  id: string;
  type: "Oferta" | "System" | "Realizacja" | "FAQ";
  title: string;
  subtitle: string;
  keywords: string;
  href: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  ...SERVICE_PILLARS.map((s) => ({
    id: `svc-${s.slug}`,
    type: "Oferta" as const,
    title: s.title,
    subtitle: s.lead,
    keywords: `${s.shortTitle} ${s.summary} ${s.highlights.join(" ")}`,
    href: s.href,
  })),
  ...Object.values(SYSTEM_VARIANTS).map((sys) => ({
    id: `sys-${sys.id}`,
    type: "System" as const,
    title: sys.fullName,
    subtitle: `${sys.itfLabel} | ${sys.executionTime}`,
    keywords: `${sys.tabLabel} ${sys.standardNote} ${sys.layers.map((l) => l.name).join(" ")}`,
    href: `/#przekroj-systemu`,
  })),
  ...CASE_STUDIES.map((cs) => ({
    id: `cs-${cs.id}`,
    type: "Realizacja" as const,
    title: `${cs.clubName} (${cs.location})`,
    subtitle: `${cs.systemUsed} | ${cs.area}`,
    keywords: `${cs.categoryLabel} ${cs.ralColors} ${cs.scope}`,
    href: `/realizacje#${cs.id}`,
  })),
  ...FAQ_ITEMS.map((faq) => ({
    id: `faq-${faq.id}`,
    type: "FAQ" as const,
    title: faq.question,
    subtitle: faq.category,
    keywords: faq.answer,
    href: `/#faq`,
  })),
];
