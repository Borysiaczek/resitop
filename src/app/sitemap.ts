import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { SERVICE_PILLARS } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/oferta", priority: 0.9, changeFrequency: "monthly" as const },
    ...SERVICE_PILLARS.map((s) => ({
      path: s.href,
      priority: 0.85,
      changeFrequency: "monthly" as const,
    })),
    { path: "/realizacje", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/polityka-prywatnosci", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  return staticRoutes.map((route) => ({
    url: `${COMPANY.siteUrl}${route.path}`,
    lastModified: COMPANY.lastUpdatedIso,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
