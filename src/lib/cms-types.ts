import type { CaseStudy } from "@/data/caseStudies";
import type { Testimonial } from "@/data/teamAndTestimonials";

export interface HeroSlide {
  id: string;
  image: string;
  imageAlt: string;
  kicker: string;
  title: string;
  subtitle: string;
  badge: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface PricingSystemOption {
  id: string;
  name: string;
  shortLabel: string;
  pricePerM2: number;
  defaultAreaM2: number;
  daysMinPerCourt: number;
  daysMaxPerCourt: number;
  note: string;
}

export interface PricingConfig {
  basePricePerM2: number;
  standardCourtAreaM2: number;
  headlineDurationText: string;
  maxDaysPerCourt: number;
  systems: PricingSystemOption[];
}

export interface OfferImages {
  nawierzchnie: string;
  padel: string;
  haleLukowe: string;
  renowacje: string;
  materialy: string;
}

export interface SitePhotos {
  heroSlides: HeroSlide[];
  renovationBeforeImage: string;
  renovationAfterImage: string;
  teamPhotoUrl: string;
  offerImages: OfferImages;
}

export interface SiteContent {
  photos: SitePhotos;
  pricing: PricingConfig;
  caseStudies: CaseStudy[];
  testimonials: Testimonial[];
  updatedAt: string;
}

export type { CaseStudy, Testimonial };
