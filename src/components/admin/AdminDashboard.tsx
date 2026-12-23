"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Lock,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Trash2,
  Trophy,
  Upload,
  Calculator,
  AlertCircle,
} from "lucide-react";
import type {
  CaseStudy,
  HeroSlide,
  OfferImages,
  PricingSystemOption,
  SiteContent,
  Testimonial,
} from "@/lib/cms-types";

type AdminTab = "pricing" | "photos" | "cases" | "testimonials";

const CATEGORY_LABELS: Record<CaseStudy["category"], string> = {
  nawierzchnie: "Nawierzchnie kortowe",
  padel: "Klatki do padla",
  hale: "Hale łukowe",
  renowacje: "Renowacje",
};

const OFFER_IMAGE_META: { key: keyof OfferImages; label: string }[] = [
  { key: "nawierzchnie", label: "OF-01 / Nawierzchnie sportowe" },
  { key: "padel", label: "OF-02 / Klatki do padla" },
  { key: "haleLukowe", label: "OF-03 / Hale łukowe" },
  { key: "renowacje", label: "OF-04 / Renowacje kortów" },
  { key: "materialy", label: "OF-05 / Materiały i wyposażenie" },
];

function formatPln(val: number): string {
  return new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 0 }).format(Math.round(val || 0));
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

async function uploadImageFile(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    body: fd,
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Nie udało się wgrać pliku.");
  }
  return data.url as string;
}

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  onNotify: (kind: "success" | "error", msg: string) => void;
  allowClear?: boolean;
}

function ImageUploadField({
  label,
  value,
  onChange,
  onNotify,
  allowClear = false,
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageFile(file);
      onChange(url);
      onNotify("success", `Wgrano zdjęcie: ${file.name}. Kliknij „Zapisz zmiany”, aby opublikować.`);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : "Błąd uploadu.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#141619] dark:text-[#F5F5F3]">
          {label}
        </span>
        {allowClear && value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="font-mono text-[10px] uppercase text-[#B84A27] hover:underline cursor-pointer"
          >
            Usuń zdjęcie
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start">
        <div className="w-full sm:w-36 aspect-[4/3] border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] overflow-hidden shrink-0 flex items-center justify-center">
          {value ? (
            <img src={value} alt={label} className="w-full h-full object-cover" />
          ) : (
            <span className="font-mono text-[10px] text-[#6B7280] text-center px-2">Brak zdjęcia</span>
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... lub wgraj plik poniżej"
            className="w-full px-3 py-2 font-mono text-xs border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:border-[#123C69] focus:outline-none"
          />

          <label className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#123C69] dark:border-[#4A90D9] text-[#123C69] dark:text-[#4A90D9] hover:bg-[#123C69] hover:text-white dark:hover:bg-[#4A90D9] dark:hover:text-[#0E1114] font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer">
            {uploading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>Wgrywanie...</span>
              </>
            ) : (
              <>
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Wgraj nowe zdjęcie</span>
              </>
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleFile}
              disabled={uploading}
              className="sr-only"
            />
          </label>
          <p className="font-mono text-[10px] text-[#6B7280]">JPG, PNG, WebP, AVIF (maks. 10 MB)</p>
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const [authState, setAuthState] = useState<"checking" | "unauthenticated" | "authenticated">(
    "checking"
  );
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [content, setContent] = useState<SiteContent | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadingContent, setLoadingContent] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("pricing");
  const [toast, setToast] = useState<{ kind: "success" | "error"; msg: string } | null>(null);

  const notify = (kind: "success" | "error", msg: string) => {
    setToast({ kind, msg });
    window.setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 5000);
  };

  const loadContent = async () => {
    setLoadingContent(true);
    try {
      const res = await fetch("/api/admin/content", { cache: "no-store" });
      if (res.status === 401) {
        setAuthState("unauthenticated");
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Błąd ładowania danych.");
      setContent(data.content as SiteContent);
      setDirty(false);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Nie udało się pobrać danych.");
    } finally {
      setLoadingContent(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        const data = await res.json();
        if (!active) return;
        if (data.authenticated) {
          setAuthState("authenticated");
          await loadContent();
        } else {
          setAuthState("unauthenticated");
        }
      } catch {
        if (active) setAuthState("unauthenticated");
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const updateContent = (updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => {
      if (!prev) return prev;
      return updater(prev);
    });
    setDirty(true);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Błędne hasło.");
        return;
      }
      setPassword("");
      setAuthState("authenticated");
      await loadContent();
    } catch {
      setLoginError("Błąd połączenia z serwerem.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthState("unauthenticated");
    setContent(null);
    setDirty(false);
  };

  const handleSave = async () => {
    if (!content) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (res.status === 401) {
        setAuthState("unauthenticated");
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Nie udało się zapisać zmian.");
      }
      setContent(data.content as SiteContent);
      setDirty(false);
      notify("success", "Zapisano zmiany i odświeżono stronę główną.");
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Błąd zapisu.");
    } finally {
      setSaving(false);
    }
  };

  // --- Stan sprawdzania sesji ---
  if (authState === "checking") {
    return (
      <section className="py-24 flex items-center justify-center bg-[#FFFFFF] dark:bg-[#0E1114]">
        <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6]">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>Sprawdzanie sesji...</span>
        </div>
      </section>
    );
  }

  // --- Ekran logowania ---
  if (authState === "unauthenticated") {
    return (
      <section className="py-16 lg:py-24 bg-[#F6F5F2] dark:bg-[#151A20]">
        <div className="max-w-md mx-auto px-4">
          <div className="border border-[#141619] dark:border-[#39424E] bg-[#FFFFFF] dark:bg-[#0E1114] p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9] mb-3">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Autoryzacja CMS</span>
            </div>
            <h1 className="text-2xl font-bold text-[#141619] dark:text-[#F5F5F3]">
              Panel administratora Resitop
            </h1>
            <p className="mt-2 text-sm text-[#4B5563] dark:text-[#B4BCC6]">
              Zaloguj się, aby edytować zdjęcia, cennik, czas wykonania, realizacje i opinie klientów.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
                >
                  Hasło administratora
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Wpisz hasło..."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:border-[#123C69] focus:outline-none"
                />
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="p-3 border border-[#B84A27] bg-[#B84A27]/10 text-xs text-[#B84A27] dark:text-[#E47854]"
                >
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:text-white transition-colors cursor-pointer"
              >
                {loggingIn ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Logowanie...</span>
                  </>
                ) : (
                  <span>Zaloguj do panelu</span>
                )}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-[#E2E0DA] dark:border-[#262C34] font-mono text-[10px] text-[#6B7280] leading-relaxed">
              Hasło ustawiane jest zmienną środowiskową <code className="font-semibold">ADMIN_PASSWORD</code> (domyślne startowe: <code className="font-semibold">resitop2026</code>).
            </div>
          </div>
        </div>
      </section>
    );
  }

  // --- Ładowanie treści ---
  if (loadingContent || !content) {
    return (
      <section className="py-24 flex items-center justify-center bg-[#FFFFFF] dark:bg-[#0E1114]">
        <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#4B5563] dark:text-[#B4BCC6]">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>Wczytywanie danych CMS...</span>
        </div>
      </section>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode; count?: number }[] = [
    {
      id: "pricing",
      label: "Cennik i czas",
      icon: <Calculator className="w-4 h-4" aria-hidden="true" />,
      count: content.pricing.systems.length,
    },
    {
      id: "photos",
      label: "Zdjęcia",
      icon: <ImageIcon className="w-4 h-4" aria-hidden="true" />,
      count: content.photos.heroSlides.length,
    },
    {
      id: "cases",
      label: "Realizacje",
      icon: <Trophy className="w-4 h-4" aria-hidden="true" />,
      count: content.caseStudies.length,
    },
    {
      id: "testimonials",
      label: "Opinie klientów",
      icon: <MessageSquareQuote className="w-4 h-4" aria-hidden="true" />,
      count: content.testimonials.length,
    },
  ];

  // --- Helpery modyfikacji ---
  const addHeroSlide = () => {
    const newSlide: HeroSlide = {
      id: makeId("hero"),
      image: "/images/hero-court.jpg",
      imageAlt: "Nowy slajd Resitop Polska",
      kicker: "RESITOP POLSKA",
      title: "NOWY NAGŁÓWEK",
      subtitle: "Krótki opis inwestycji lub usługi.",
      badge: "Certyfikat ITF Cat. 3",
      ctaLabel: "Wyceń kort",
      ctaHref: "#kalkulator",
    };
    updateContent((prev) => ({
      ...prev,
      photos: {
        ...prev.photos,
        heroSlides: [...prev.photos.heroSlides, newSlide],
      },
    }));
  };

  const moveHeroSlide = (index: number, direction: -1 | 1) => {
    updateContent((prev) => {
      const next = [...prev.photos.heroSlides];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return {
        ...prev,
        photos: { ...prev.photos, heroSlides: next },
      };
    });
  };

  const addPricingSystem = () => {
    const newSys: PricingSystemOption = {
      id: makeId("system"),
      name: "Nowy system nawierzchni",
      shortLabel: "Nowy system",
      pricePerM2: 260,
      defaultAreaM2: 670,
      daysMinPerCourt: 5,
      daysMaxPerCourt: 8,
      note: "Krótki opis techniczny wariantu.",
    };
    updateContent((prev) => ({
      ...prev,
      pricing: {
        ...prev.pricing,
        systems: [...prev.pricing.systems, newSys],
      },
    }));
  };

  const addCaseStudy = () => {
    const newCase: CaseStudy = {
      id: makeId("realizacja"),
      clubName: "Nowy obiekt sportowy",
      location: "Miasto, woj. ...",
      year: String(new Date().getFullYear()),
      category: "nawierzchnie",
      categoryLabel: "Nawierzchnie kortowe",
      systemUsed: "Resitop Hard Standard (ITF Cat. 3)",
      hasItfCertificate: false,
      ralColors: "Pole: RAL 5015 | Wybieg: RAL 5013 | Linie: RAL 9016",
      scope: "Krótki opis wykonanego zakresu prac.",
      technicalNote: "Parametry podbudowy i warstw.",
      area: "670 m² (1 kort)",
      duration: "7 dni roboczych",
      image: "/images/hero-court.jpg",
      imageAlt: "Zrealizowany kort tenisowy Resitop",
    };
    updateContent((prev) => ({
      ...prev,
      caseStudies: [newCase, ...prev.caseStudies],
    }));
  };

  const addTestimonial = () => {
    const newItem: Testimonial = {
      id: makeId("opinia"),
      author: "Imię i nazwisko",
      role: "Właściciel obiektu",
      facility: "Klub tenisowy",
      location: "Miasto",
      system: "Resitop Hard Standard",
      quote: "Treść opinii klienta...",
    };
    updateContent((prev) => ({
      ...prev,
      testimonials: [newItem, ...prev.testimonials],
    }));
  };

  return (
    <div className="min-h-screen bg-[#F6F5F2] dark:bg-[#151A20] pb-20">
      {/* Pasek górny administratora */}
      <div className="border-b border-[#141619] dark:border-[#39424E] bg-[#123C69] dark:bg-[#0E243B] text-white sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-white/70">
              CMS / ZARZĄDZANIE TREŚCIĄ
            </div>
            <h1 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2.5">
              <span>Panel administratora Resitop</span>
              {dirty && (
                <span className="px-2 py-0.5 bg-[#B84A27] font-mono text-[10px] uppercase tracking-wider">
                  Niezapisane zmiany
                </span>
              )}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/30 hover:bg-white/10 font-mono text-[11px] uppercase tracking-wider transition-colors"
            >
              <span>Podgląd strony</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#B84A27] hover:bg-[#D8623B] border border-[#B84A27] font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  <span>Zapisywanie...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Zapisz zmiany</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/30 hover:bg-white/10 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Wyloguj</span>
            </button>
          </div>
        </div>
      </div>

      {/* Powiadomienie Toast */}
      {toast && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div
            role="status"
            className={`p-3.5 border flex items-center gap-2.5 text-sm ${
              toast.kind === "success"
                ? "border-[#1B5E3A] bg-[#1B5E3A]/10 text-[#141619] dark:text-[#F5F5F3]"
                : "border-[#B84A27] bg-[#B84A27]/10 text-[#141619] dark:text-[#F5F5F3]"
            }`}
          >
            {toast.kind === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-[#1B5E3A] shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-4 h-4 text-[#B84A27] shrink-0" aria-hidden="true" />
            )}
            <span>{toast.msg}</span>
          </div>
        </div>
      )}

      {/* Zakładki */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] mb-6">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3.5 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                  active
                    ? "border-[#B84A27] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] font-bold"
                    : "border-transparent text-[#4B5563] dark:text-[#B4BCC6] hover:text-[#141619] dark:hover:text-[#F5F5F3]"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {typeof tab.count === "number" && (
                  <span className="px-1.5 py-0.5 text-[10px] bg-[#123C69]/10 dark:bg-[#4A90D9]/20 text-[#123C69] dark:text-[#4A90D9]">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* =====================================================
            TAB 1: CENNIK I CZAS WYKONANIA
           ===================================================== */}
        {activeTab === "pricing" && (
          <div className="space-y-6">
            <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 sm:p-6">
              <h2 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3] mb-4">
                Parametry główne (wyświetlane w Hero i na pasku liczb)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase text-[#4B5563] dark:text-[#B4BCC6] mb-1">
                    Cena bazowa od (zł / m²)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={content.pricing.basePricePerM2}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        pricing: { ...prev.pricing, basePricePerM2: Number(e.target.value) || 0 },
                      }))
                    }
                    className="w-full px-3 py-2 font-mono text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase text-[#4B5563] dark:text-[#B4BCC6] mb-1">
                    Metraż 1 kortu (m²)
                  </label>
                  <input
                    type="number"
                    min={50}
                    value={content.pricing.standardCourtAreaM2}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        pricing: {
                          ...prev.pricing,
                          standardCourtAreaM2: Number(e.target.value) || 670,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 font-mono text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase text-[#4B5563] dark:text-[#B4BCC6] mb-1">
                    Maks. dni roboczych (1 kort)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={content.pricing.maxDaysPerCourt}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        pricing: { ...prev.pricing, maxDaysPerCourt: Number(e.target.value) || 10 },
                      }))
                    }
                    className="w-full px-3 py-2 font-mono text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase text-[#4B5563] dark:text-[#B4BCC6] mb-1">
                    Opis czasu w Hero
                  </label>
                  <input
                    type="text"
                    value={content.pricing.headlineDurationText}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        pricing: { ...prev.pricing, headlineDurationText: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                  />
                </div>
              </div>
            </div>

            <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                    Systemy w kalkulatorze wyceny (m² × cena)
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                    Każda zmiana stawki lub dni natychmiast przelicza kalkulator na stronie głównej po zapisaniu.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addPricingSystem}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#123C69] text-white font-mono text-xs uppercase tracking-wider cursor-pointer hover:bg-[#B84A27] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dodaj system</span>
                </button>
              </div>

              <div className="space-y-4">
                {content.pricing.systems.map((sys, idx) => (
                  <div
                    key={sys.id}
                    className="p-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E0DA] dark:border-[#262C34]">
                      <span className="font-mono text-xs font-semibold text-[#123C69] dark:text-[#4A90D9]">
                        SYSTEM #{idx + 1} — podgląd dla {sys.defaultAreaM2} m²:{" "}
                        <strong className="text-[#141619] dark:text-[#F5F5F3]">
                          {formatPln(sys.defaultAreaM2 * sys.pricePerM2)} zł netto
                        </strong>{" "}
                        ({sys.daysMinPerCourt}–{sys.daysMaxPerCourt} dni)
                      </span>
                      {content.pricing.systems.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              pricing: {
                                ...prev.pricing,
                                systems: prev.pricing.systems.filter((s) => s.id !== sys.id),
                              },
                            }))
                          }
                          className="p-1 text-[#B84A27] hover:bg-[#B84A27]/10 cursor-pointer"
                          aria-label={`Usuń system ${sys.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                      <div className="lg:col-span-2">
                        <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                          Pełna nazwa
                        </label>
                        <input
                          type="text"
                          value={sys.name}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              pricing: {
                                ...prev.pricing,
                                systems: prev.pricing.systems.map((s) =>
                                  s.id === sys.id ? { ...s, name: e.target.value } : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                          Krótka etykieta
                        </label>
                        <input
                          type="text"
                          value={sys.shortLabel}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              pricing: {
                                ...prev.pricing,
                                systems: prev.pricing.systems.map((s) =>
                                  s.id === sys.id ? { ...s, shortLabel: e.target.value } : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                          Cena (zł / m²)
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={sys.pricePerM2}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              pricing: {
                                ...prev.pricing,
                                systems: prev.pricing.systems.map((s) =>
                                  s.id === sys.id
                                    ? { ...s, pricePerM2: Number(e.target.value) || 0 }
                                    : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-3 py-1.5 font-mono text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                          Domyślny metraż (m²)
                        </label>
                        <input
                          type="number"
                          min={50}
                          value={sys.defaultAreaM2}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              pricing: {
                                ...prev.pricing,
                                systems: prev.pricing.systems.map((s) =>
                                  s.id === sys.id
                                    ? { ...s, defaultAreaM2: Number(e.target.value) || 670 }
                                    : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-3 py-1.5 font-mono text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                            Dni min.
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={sys.daysMinPerCourt}
                            onChange={(e) =>
                              updateContent((prev) => ({
                                ...prev,
                                pricing: {
                                  ...prev.pricing,
                                  systems: prev.pricing.systems.map((s) =>
                                    s.id === sys.id
                                      ? { ...s, daysMinPerCourt: Number(e.target.value) || 1 }
                                      : s
                                  ),
                                },
                              }))
                            }
                            className="w-full px-2 py-1.5 font-mono text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                            Dni maks.
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={sys.daysMaxPerCourt}
                            onChange={(e) =>
                              updateContent((prev) => ({
                                ...prev,
                                pricing: {
                                  ...prev.pricing,
                                  systems: prev.pricing.systems.map((s) =>
                                    s.id === sys.id
                                      ? { ...s, daysMaxPerCourt: Number(e.target.value) || 1 }
                                      : s
                                  ),
                                },
                              }))
                            }
                            className="w-full px-2 py-1.5 font-mono text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-2 lg:col-span-6">
                        <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                          Krótki opis pod przyciskiem
                        </label>
                        <input
                          type="text"
                          value={sys.note}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              pricing: {
                                ...prev.pricing,
                                systems: prev.pricing.systems.map((s) =>
                                  s.id === sys.id ? { ...s, note: e.target.value } : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 2: ZDJĘCIA NA STRONIE
           ===================================================== */}
        {activeTab === "photos" && (
          <div className="space-y-6">
            {/* Hero Slides */}
            <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                    Slajdy w sekcji Hero
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                    Wgraj nowe zdjęcia w wysokiej rozdzielczości (poziome) i edytuj nagłówki slajdów.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addHeroSlide}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#123C69] text-white font-mono text-xs uppercase tracking-wider cursor-pointer hover:bg-[#B84A27] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dodaj slajd Hero</span>
                </button>
              </div>

              <div className="space-y-5">
                {content.photos.heroSlides.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className="p-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E0DA] dark:border-[#262C34]">
                      <span className="font-mono text-xs font-semibold text-[#123C69] dark:text-[#4A90D9]">
                        SLAJD #{idx + 1}: {slide.title}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveHeroSlide(idx, -1)}
                          disabled={idx === 0}
                          className="p-1.5 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] disabled:opacity-40 cursor-pointer"
                          aria-label="Przesuń wyżej"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveHeroSlide(idx, 1)}
                          disabled={idx === content.photos.heroSlides.length - 1}
                          className="p-1.5 border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] disabled:opacity-40 cursor-pointer"
                          aria-label="Przesuń niżej"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        {content.photos.heroSlides.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateContent((prev) => ({
                                ...prev,
                                photos: {
                                  ...prev.photos,
                                  heroSlides: prev.photos.heroSlides.filter(
                                    (s) => s.id !== slide.id
                                  ),
                                },
                              }))
                            }
                            className="p-1.5 border border-[#B84A27]/40 text-[#B84A27] hover:bg-[#B84A27]/10 cursor-pointer"
                            aria-label="Usuń slajd"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <ImageUploadField
                      label="Zdjęcie tła slajdu"
                      value={slide.image}
                      onChange={(url) =>
                        updateContent((prev) => ({
                          ...prev,
                          photos: {
                            ...prev.photos,
                            heroSlides: prev.photos.heroSlides.map((s) =>
                              s.id === slide.id ? { ...s, image: url } : s
                            ),
                          },
                        }))
                      }
                      onNotify={notify}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                          Nadtytuł (kicker)
                        </label>
                        <input
                          type="text"
                          value={slide.kicker}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              photos: {
                                ...prev.photos,
                                heroSlides: prev.photos.heroSlides.map((s) =>
                                  s.id === slide.id ? { ...s, kicker: e.target.value } : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                          Nagłówek H1
                        </label>
                        <input
                          type="text"
                          value={slide.title}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              photos: {
                                ...prev.photos,
                                heroSlides: prev.photos.heroSlides.map((s) =>
                                  s.id === slide.id ? { ...s, title: e.target.value } : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-3 py-1.5 text-sm font-bold border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                          Odznaka (badge)
                        </label>
                        <input
                          type="text"
                          value={slide.badge}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              photos: {
                                ...prev.photos,
                                heroSlides: prev.photos.heroSlides.map((s) =>
                                  s.id === slide.id ? { ...s, badge: e.target.value } : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                        />
                      </div>
                      <div className="sm:col-span-2 lg:col-span-3">
                        <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                          Podtytuł
                        </label>
                        <input
                          type="text"
                          value={slide.subtitle}
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              photos: {
                                ...prev.photos,
                                heroSlides: prev.photos.heroSlides.map((s) =>
                                  s.id === slide.id ? { ...s, subtitle: e.target.value } : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Zdjęcia Przed / Po i Zespół */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 sm:p-6 space-y-5">
                <h2 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                  Suwak renowacji (Przed / Po)
                </h2>
                <ImageUploadField
                  label="Zdjęcie PRZED renowacją"
                  value={content.photos.renovationBeforeImage}
                  onChange={(url) =>
                    updateContent((prev) => ({
                      ...prev,
                      photos: { ...prev.photos, renovationBeforeImage: url },
                    }))
                  }
                  onNotify={notify}
                />
                <ImageUploadField
                  label="Zdjęcie PO renowacji"
                  value={content.photos.renovationAfterImage}
                  onChange={(url) =>
                    updateContent((prev) => ({
                      ...prev,
                      photos: { ...prev.photos, renovationAfterImage: url },
                    }))
                  }
                  onNotify={notify}
                />
              </div>

              <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 sm:p-6 space-y-5">
                <h2 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                  Zdjęcie zespołu (opcjonalne)
                </h2>
                <ImageUploadField
                  label="Brygada na korcie"
                  value={content.photos.teamPhotoUrl}
                  onChange={(url) =>
                    updateContent((prev) => ({
                      ...prev,
                      photos: { ...prev.photos, teamPhotoUrl: url },
                    }))
                  }
                  onNotify={notify}
                  allowClear
                />
              </div>
            </div>

            {/* Zdjęcia 5 kategorii oferty */}
            <div className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 sm:p-6">
              <h2 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3] mb-5">
                Zdjęcia kategorii oferty
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {OFFER_IMAGE_META.map((item) => (
                  <div
                    key={item.key}
                    className="p-4 border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                  >
                    <ImageUploadField
                      label={item.label}
                      value={content.photos.offerImages[item.key]}
                      onChange={(url) =>
                        updateContent((prev) => ({
                          ...prev,
                          photos: {
                            ...prev.photos,
                            offerImages: { ...prev.photos.offerImages, [item.key]: url },
                          },
                        }))
                      }
                      onNotify={notify}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 3: REALIZACJE (CASE STUDIES)
           ===================================================== */}
        {activeTab === "cases" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                  Zarządzanie realizacjami ({content.caseStudies.length})
                </h2>
                <p className="text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                  Dodawaj nowe korty, klatki padlowe i hale — pojawią się na stronie głównej i podstronie /realizacje.
                </p>
              </div>
              <button
                type="button"
                onClick={addCaseStudy}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#123C69] text-white font-mono text-xs uppercase tracking-wider font-semibold cursor-pointer hover:bg-[#B84A27] transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Dodaj nową realizację</span>
              </button>
            </div>

            {content.caseStudies.map((cs, idx) => (
              <article
                key={cs.id}
                className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E0DA] dark:border-[#262C34]">
                  <span className="font-mono text-xs font-semibold text-[#123C69] dark:text-[#4A90D9]">
                    REALIZACJA #{idx + 1} — {cs.clubName} ({cs.year})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((prev) => ({
                        ...prev,
                        caseStudies: prev.caseStudies.filter((c) => c.id !== cs.id),
                      }))
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#B84A27]/40 text-[#B84A27] font-mono text-[11px] uppercase hover:bg-[#B84A27]/10 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Usuń</span>
                  </button>
                </div>

                <ImageUploadField
                  label="Zdjęcie realizacji"
                  value={cs.image}
                  onChange={(url) =>
                    updateContent((prev) => ({
                      ...prev,
                      caseStudies: prev.caseStudies.map((c) =>
                        c.id === cs.id ? { ...c, image: url } : c
                      ),
                    }))
                  }
                  onNotify={notify}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="lg:col-span-2">
                    <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                      Nazwa klubu / obiektu
                    </label>
                    <input
                      type="text"
                      value={cs.clubName}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((c) =>
                            c.id === cs.id ? { ...c, clubName: e.target.value } : c
                          ),
                        }))
                      }
                      className="w-full px-3 py-1.5 text-sm font-semibold border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                      Lokalizacja
                    </label>
                    <input
                      type="text"
                      value={cs.location}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((c) =>
                            c.id === cs.id ? { ...c, location: e.target.value } : c
                          ),
                        }))
                      }
                      className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                      Rok
                    </label>
                    <input
                      type="text"
                      value={cs.year}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((c) =>
                            c.id === cs.id ? { ...c, year: e.target.value } : c
                          ),
                        }))
                      }
                      className="w-full px-3 py-1.5 font-mono text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                      Kategoria
                    </label>
                    <select
                      value={cs.category}
                      onChange={(e) => {
                        const cat = e.target.value as CaseStudy["category"];
                        updateContent((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((c) =>
                            c.id === cs.id
                              ? { ...c, category: cat, categoryLabel: CATEGORY_LABELS[cat] }
                              : c
                          ),
                        }));
                      }}
                      className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                    >
                      <option value="nawierzchnie">Nawierzchnie kortowe</option>
                      <option value="padel">Padel</option>
                      <option value="hale">Hale łukowe</option>
                      <option value="renowacje">Renowacje</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                      Powierzchnia
                    </label>
                    <input
                      type="text"
                      value={cs.area}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((c) =>
                            c.id === cs.id ? { ...c, area: e.target.value } : c
                          ),
                        }))
                      }
                      className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                      Czas wykonania
                    </label>
                    <input
                      type="text"
                      value={cs.duration}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((c) =>
                            c.id === cs.id ? { ...c, duration: e.target.value } : c
                          ),
                        }))
                      }
                      className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                    />
                  </div>

                  <div className="flex items-end pb-2">
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cs.hasItfCertificate}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            caseStudies: prev.caseStudies.map((c) =>
                              c.id === cs.id ? { ...c, hasItfCertificate: e.target.checked } : c
                            ),
                          }))
                        }
                        className="w-4 h-4 accent-[#1B5E3A]"
                      />
                      <span>Oficjalny Certyfikat ITF</span>
                    </label>
                  </div>

                  <div className="lg:col-span-2">
                    <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                      Zastosowany system
                    </label>
                    <input
                      type="text"
                      value={cs.systemUsed}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((c) =>
                            c.id === cs.id ? { ...c, systemUsed: e.target.value } : c
                          ),
                        }))
                      }
                      className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                    />
                  </div>

                  <div className="lg:col-span-2">
                    <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                      Kolory RAL
                    </label>
                    <input
                      type="text"
                      value={cs.ralColors}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((c) =>
                            c.id === cs.id ? { ...c, ralColors: e.target.value } : c
                          ),
                        }))
                      }
                      className="w-full px-3 py-1.5 font-mono text-xs border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-4">
                    <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                      Opis zakresu prac
                    </label>
                    <textarea
                      rows={2}
                      value={cs.scope}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((c) =>
                            c.id === cs.id ? { ...c, scope: e.target.value } : c
                          ),
                        }))
                      }
                      className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* =====================================================
            TAB 4: OPINIE KLIENTÓW
           ===================================================== */}
        {activeTab === "testimonials" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
                  Opinie klientów ({content.testimonials.length})
                </h2>
                <p className="text-xs text-[#4B5563] dark:text-[#B4BCC6]">
                  Dodawaj lub edytuj autoryzowane referencje wyświetlane na stronie głównej.
                </p>
              </div>
              <button
                type="button"
                onClick={addTestimonial}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#123C69] text-white font-mono text-xs uppercase tracking-wider font-semibold cursor-pointer hover:bg-[#B84A27] transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Dodaj nową opinię</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {content.testimonials.map((t, idx) => (
                <article
                  key={t.id}
                  className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E0DA] dark:border-[#262C34]">
                    <span className="font-mono text-xs font-semibold text-[#123C69] dark:text-[#4A90D9]">
                      OPINIA #{idx + 1} — {t.author}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          testimonials: prev.testimonials.filter((item) => item.id !== t.id),
                        }))
                      }
                      className="p-1 text-[#B84A27] hover:bg-[#B84A27]/10 cursor-pointer"
                      aria-label={`Usuń opinię ${t.author}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                        Autor
                      </label>
                      <input
                        type="text"
                        value={t.author}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((item) =>
                              item.id === t.id ? { ...item, author: e.target.value } : item
                            ),
                          }))
                        }
                        className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                        Stanowisko / Rola
                      </label>
                      <input
                        type="text"
                        value={t.role}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((item) =>
                              item.id === t.id ? { ...item, role: e.target.value } : item
                            ),
                          }))
                        }
                        className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                        Obiekt / Klub
                      </label>
                      <input
                        type="text"
                        value={t.facility}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((item) =>
                              item.id === t.id ? { ...item, facility: e.target.value } : item
                            ),
                          }))
                        }
                        className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                        Miasto
                      </label>
                      <input
                        type="text"
                        value={t.location}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((item) =>
                              item.id === t.id ? { ...item, location: e.target.value } : item
                            ),
                          }))
                        }
                        className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                        System / usługa
                      </label>
                      <input
                        type="text"
                        value={t.system}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((item) =>
                              item.id === t.id ? { ...item, system: e.target.value } : item
                            ),
                          }))
                        }
                        className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-mono text-[10px] uppercase text-[#4B5563] mb-1">
                        Treść opinii
                      </label>
                      <textarea
                        rows={3}
                        value={t.quote}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((item) =>
                              item.id === t.id ? { ...item, quote: e.target.value } : item
                            ),
                          }))
                        }
                        className="w-full px-3 py-1.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20]"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
