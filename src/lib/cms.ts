import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import { CASE_STUDIES, RENOVATION_COMPARISON } from "@/data/caseStudies";
import { TESTIMONIALS } from "@/data/teamAndTestimonials";
import type { SiteContent } from "./cms-types";

export const CMS_DATA_DIR = path.join(process.cwd(), "data");
export const CMS_DATA_FILE = path.join(CMS_DATA_DIR, "site-content.json");
export const CMS_UPLOADS_DIR = path.join(CMS_DATA_DIR, "uploads");

export const DEFAULT_SITE_CONTENT: SiteContent = {
  photos: {
    heroSlides: [
      {
        id: "hero-korty",
        image: "/images/hero-court.jpg",
        imageAlt:
          "Kort tenisowy z nawierzchnią akrylową Resitop Hard: granatowe pole gry, zielony wybieg i białe linie turniejowe",
        kicker: "RESITOP POLSKA / OD 2016 R.",
        title: "KORTY TENISOWE",
        subtitle: "Certyfikowane nawierzchnie akrylowe Resitop Hard wykonywane pod klucz.",
        badge: "Certyfikat ITF Cat. 3",
        ctaLabel: "Wyceń kort",
        ctaHref: "#kalkulator",
      },
      {
        id: "hero-padel",
        image: "/images/case-padel.jpg",
        imageAlt:
          "Zewnętrzne klatki do padla ze stalową konstrukcją w kolorze antracytowym RAL 7016 i szkłem hartowanym",
        kicker: "PADEL / KONSTRUKCJE STALOWE",
        title: "KLATKI DO PADLA",
        subtitle: "Stal ocynkowana, szkło hartowane 10–12 mm, trawa teksturowana i LED.",
        badge: "Standard FIP 20 × 10 m",
        ctaLabel: "Zobacz ofertę",
        ctaHref: "#oferta",
      },
      {
        id: "hero-hale",
        image: "/images/case-hall.jpg",
        imageAlt:
          "Wnętrze dwukortowej hali łukowej z dźwigarami z drewna klejonego BSH i kortami akrylowymi",
        kicker: "HALE ŁUKOWE BSH",
        title: "OBIEKTY CAŁOROCZNE",
        subtitle: "Hale łukowe na 1–4 korty tenisowe lub padlowe z podwójną membraną PVC.",
        badge: "Drewno BSH / Stal S355",
        ctaLabel: "Zamów wycenę",
        ctaHref: "#wycena",
      },
    ],
    renovationBeforeImage: RENOVATION_COMPARISON.beforeImage,
    renovationAfterImage: RENOVATION_COMPARISON.afterImage,
    teamPhotoUrl: "",
    offerImages: {
      nawierzchnie: "/images/hero-court.jpg",
      padel: "/images/case-padel.jpg",
      haleLukowe: "/images/case-hall.jpg",
      renowacje: "/images/renovation-after.jpg",
      materialy: "/images/case-raszyn.jpg",
    },
  },
  pricing: {
    basePricePerM2: 240,
    standardCourtAreaM2: 670,
    headlineDurationText: "5–10 dni roboczych na 1 korcie",
    maxDaysPerCourt: 10,
    systems: [
      {
        id: "resitop-hard-standard",
        name: "Resitop Hard Standard (ITF Cat. 3)",
        shortLabel: "Hard Standard",
        pricePerM2: 240,
        defaultAreaM2: 670,
        daysMinPerCourt: 5,
        daysMaxPerCourt: 7,
        note: "System turniejowy z oficjalnym certyfikatem ITF Category 3.",
      },
      {
        id: "resitop-hard-komfort",
        name: "Resitop Hard Komfort (mata 4 mm)",
        shortLabel: "Komfort 4 mm",
        pricePerM2: 310,
        defaultAreaM2: 670,
        daysMinPerCourt: 8,
        daysMaxPerCourt: 10,
        note: "Amortyzowana mata gumowa 4 mm chroniąca stawy.",
      },
      {
        id: "renowacja-kortu",
        name: "Renowacja kortu (Resitop Hard)",
        shortLabel: "Renowacja",
        pricePerM2: 145,
        defaultAreaM2: 670,
        daysMinPerCourt: 4,
        daysMaxPerCourt: 6,
        note: "Mycie 250 bar, naprawa rys, nowe powłoki RAL i linie.",
      },
      {
        id: "kort-padel",
        name: "Kort do padla (klatka + trawa)",
        shortLabel: "Padel 20×10 m",
        pricePerM2: 950,
        defaultAreaM2: 200,
        daysMinPerCourt: 7,
        daysMaxPerCourt: 10,
        note: "Stal ocynkowana, szkło hartowane, oświetlenie LED i trawa.",
      },
    ],
  },
  caseStudies: CASE_STUDIES,
  testimonials: TESTIMONIALS,
  updatedAt: "2026-03-15T12:00:00.000Z",
};

function mergeWithDefaults(partial: Partial<SiteContent> | null | undefined): SiteContent {
  if (!partial || typeof partial !== "object") {
    return structuredClone(DEFAULT_SITE_CONTENT);
  }

  const photos = partial.photos ?? DEFAULT_SITE_CONTENT.photos;
  const pricing = partial.pricing ?? DEFAULT_SITE_CONTENT.pricing;

  return {
    photos: {
      heroSlides:
        Array.isArray(photos.heroSlides) && photos.heroSlides.length > 0
          ? photos.heroSlides
          : structuredClone(DEFAULT_SITE_CONTENT.photos.heroSlides),
      renovationBeforeImage:
        typeof photos.renovationBeforeImage === "string" && photos.renovationBeforeImage.trim()
          ? photos.renovationBeforeImage
          : DEFAULT_SITE_CONTENT.photos.renovationBeforeImage,
      renovationAfterImage:
        typeof photos.renovationAfterImage === "string" && photos.renovationAfterImage.trim()
          ? photos.renovationAfterImage
          : DEFAULT_SITE_CONTENT.photos.renovationAfterImage,
      teamPhotoUrl: typeof photos.teamPhotoUrl === "string" ? photos.teamPhotoUrl : "",
      offerImages: {
        nawierzchnie:
          photos.offerImages?.nawierzchnie || DEFAULT_SITE_CONTENT.photos.offerImages.nawierzchnie,
        padel: photos.offerImages?.padel || DEFAULT_SITE_CONTENT.photos.offerImages.padel,
        haleLukowe:
          photos.offerImages?.haleLukowe || DEFAULT_SITE_CONTENT.photos.offerImages.haleLukowe,
        renowacje: photos.offerImages?.renowacje || DEFAULT_SITE_CONTENT.photos.offerImages.renowacje,
        materialy: photos.offerImages?.materialy || DEFAULT_SITE_CONTENT.photos.offerImages.materialy,
      },
    },
    pricing: {
      basePricePerM2:
        typeof pricing.basePricePerM2 === "number" && Number.isFinite(pricing.basePricePerM2)
          ? pricing.basePricePerM2
          : DEFAULT_SITE_CONTENT.pricing.basePricePerM2,
      standardCourtAreaM2:
        typeof pricing.standardCourtAreaM2 === "number" &&
        Number.isFinite(pricing.standardCourtAreaM2)
          ? pricing.standardCourtAreaM2
          : DEFAULT_SITE_CONTENT.pricing.standardCourtAreaM2,
      headlineDurationText:
        typeof pricing.headlineDurationText === "string" && pricing.headlineDurationText.trim()
          ? pricing.headlineDurationText
          : DEFAULT_SITE_CONTENT.pricing.headlineDurationText,
      maxDaysPerCourt:
        typeof pricing.maxDaysPerCourt === "number" && Number.isFinite(pricing.maxDaysPerCourt)
          ? pricing.maxDaysPerCourt
          : DEFAULT_SITE_CONTENT.pricing.maxDaysPerCourt,
      systems:
        Array.isArray(pricing.systems) && pricing.systems.length > 0
          ? pricing.systems
          : structuredClone(DEFAULT_SITE_CONTENT.pricing.systems),
    },
    caseStudies: Array.isArray(partial.caseStudies)
      ? partial.caseStudies
      : structuredClone(DEFAULT_SITE_CONTENT.caseStudies),
    testimonials: Array.isArray(partial.testimonials)
      ? partial.testimonials
      : structuredClone(DEFAULT_SITE_CONTENT.testimonials),
    updatedAt:
      typeof partial.updatedAt === "string" && partial.updatedAt
        ? partial.updatedAt
        : DEFAULT_SITE_CONTENT.updatedAt,
  };
}

export async function readSiteContent(): Promise<SiteContent> {
  try {
    const raw = await readFile(CMS_DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return mergeWithDefaults(parsed);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      const seed = structuredClone(DEFAULT_SITE_CONTENT);
      await mkdir(CMS_DATA_DIR, { recursive: true });
      await writeFile(CMS_DATA_FILE, JSON.stringify(seed, null, 2), "utf-8");
      return seed;
    }
    return structuredClone(DEFAULT_SITE_CONTENT);
  }
}

export async function getCachedSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheTag("site-content");
  cacheLife("hours");
  return readSiteContent();
}

export async function writeSiteContent(input: SiteContent): Promise<SiteContent> {
  const sanitized = mergeWithDefaults({
    ...input,
    updatedAt: new Date().toISOString(),
  });

  await mkdir(CMS_DATA_DIR, { recursive: true });
  const tempPath = `${CMS_DATA_FILE}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tempPath, JSON.stringify(sanitized, null, 2), "utf-8");
  await rename(tempPath, CMS_DATA_FILE);
  return sanitized;
}
