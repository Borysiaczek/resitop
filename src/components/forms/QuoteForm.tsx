"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useQuoteConfig } from "@/components/context/QuoteConfigContext";
import { COMPANY } from "@/data/company";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

interface FormState {
  name: string;
  email: string;
  phone: string;
  location: string;
  investmentType: string;
  quantity: string;
  ralCodes: string;
  notes: string;
  consent: boolean;
}

interface CalcAppliedDetail {
  systemName: string;
  areaM2: number;
  pricePerM2: number;
  estimatedPrice: number;
  daysRange: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function QuoteForm({ defaultInvestmentType = "" }: { defaultInvestmentType?: string }) {
  const { ralConfig, utmParams } = useQuoteConfig();
  const router = useRouter();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    location: "",
    investmentType: defaultInvestmentType || "Nawierzchnia akrylowa Resitop Hard",
    quantity: "1 kort (ok. 670 m²)",
    ralCodes: ralConfig.summary,
    notes: "",
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Synchronizuj wybrane kody RAL z konfiguratora
  useEffect(() => {
    const onRalApplied = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) {
        setForm((prev) => ({
          ...prev,
          ralCodes: detail,
        }));
      }
    };

    const onCalcApplied = (e: Event) => {
      const detail = (e as CustomEvent<CalcAppliedDetail>).detail;
      if (!detail) return;
      const formattedPrice = new Intl.NumberFormat("pl-PL", {
        maximumFractionDigits: 0,
      }).format(Math.round(detail.estimatedPrice));
      setForm((prev) => ({
        ...prev,
        investmentType: detail.systemName,
        quantity: `${detail.areaM2} m² (szac. ${formattedPrice} zł netto, ${detail.daysRange})`,
      }));
    };

    window.addEventListener("resitop-ral-applied", onRalApplied);
    window.addEventListener("resitop-calc-applied", onCalcApplied);
    return () => {
      window.removeEventListener("resitop-ral-applied", onRalApplied);
      window.removeEventListener("resitop-calc-applied", onCalcApplied);
    };
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Podaj imię i nazwisko lub nazwę klubu.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Podaj poprawny adres e-mail.";
    }
    if (form.phone.replace(/\D/g, "").length < 9) {
      next.phone = "Podaj co najmniej 9-cyfrowy numer telefonu.";
    }
    if (form.location.trim().length < 2) {
      next.location = "Podaj miasto inwestycji.";
    }
    if (!form.consent) {
      next.consent = "Wymagana zgoda na kontakt w sprawie wyceny.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...form,
        ...utmParams,
        submittedAt: new Date().toISOString(),
      };

      const res = await fetch("/api/wycena", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Błąd podczas zapisu zapytania.");
      }

      try {
        sessionStorage.setItem(
          "resitop_last_quote",
          JSON.stringify({
            referenceId: data.referenceId,
            name: form.name,
            email: form.email,
            phone: form.phone,
            location: form.location,
            investmentType: form.investmentType,
            quantity: form.quantity,
            ralCodes: form.ralCodes,
            submittedAt: data.receivedAt,
          })
        );
      } catch {
        // Ignoruj błędy storage
      }

      trackEvent("generate_lead", {
        investment_type: form.investmentType,
        utm_source: utmParams.utm_source || "direct",
      });

      setSubmitSuccess(true);
      router.push("/dziekujemy");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Nie udało się wysłać zapytania. Zadzwoń: 796 562 633."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E2E0DA] dark:border-[#262C34]">
        <h3 className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3]">
          Poproś o wycenę (odpowiedź w 24h)
        </h3>
        <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-[#F6F5F2] dark:bg-[#151A20] border border-[#E2E0DA] dark:border-[#262C34] text-[#1B5E3A] dark:text-[#38A169]">
          Bez zobowiązań
        </span>
      </div>

      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="mb-4 p-3 border border-[#B84A27] bg-[#B84A27]/10 text-xs text-[#141619] dark:text-[#F5F5F3] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-[#B84A27] shrink-0 mt-0.5" aria-hidden="true" />
          <span>Uzupełnij wymagane pola oznaczone gwiazdką.</span>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-4 p-3 border border-[#B84A27] bg-[#B84A27]/10 text-xs text-[#141619] dark:text-[#F5F5F3]"
        >
          {submitError}
        </div>
      )}

      {submitSuccess && (
        <div
          role="status"
          className="mb-4 p-3 border border-[#1B5E3A] bg-[#1B5E3A]/10 text-xs text-[#141619] dark:text-[#F5F5F3] flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
          <span>Wysłano! Przekierowuję...</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="quote-name"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1"
          >
            Imię i nazwisko / Klub *
          </label>
          <input
            id="quote-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            placeholder="Jan Kowalski"
            className={`w-full px-3 py-2 text-sm border bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none ${
              errors.name
                ? "border-[#B84A27]"
                : "border-[#E2E0DA] dark:border-[#262C34] focus:border-[#123C69] dark:focus:border-[#4A90D9]"
            }`}
          />
          {errors.name && <p className="mt-1 text-[11px] text-[#B84A27]">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="quote-location"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1"
          >
            Miasto inwestycji *
          </label>
          <input
            id="quote-location"
            type="text"
            required
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
            aria-invalid={Boolean(errors.location)}
            placeholder="np. Rzeszów"
            className={`w-full px-3 py-2 text-sm border bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none ${
              errors.location
                ? "border-[#B84A27]"
                : "border-[#E2E0DA] dark:border-[#262C34] focus:border-[#123C69] dark:focus:border-[#4A90D9]"
            }`}
          />
          {errors.location && <p className="mt-1 text-[11px] text-[#B84A27]">{errors.location}</p>}
        </div>

        <div>
          <label
            htmlFor="quote-email"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1"
          >
            E-mail *
          </label>
          <input
            id="quote-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            placeholder="biuro@klub.pl"
            className={`w-full px-3 py-2 text-sm border bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none ${
              errors.email
                ? "border-[#B84A27]"
                : "border-[#E2E0DA] dark:border-[#262C34] focus:border-[#123C69] dark:focus:border-[#4A90D9]"
            }`}
          />
          {errors.email && <p className="mt-1 text-[11px] text-[#B84A27]">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="quote-phone"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1"
          >
            Telefon *
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            placeholder="600 000 000"
            className={`w-full px-3 py-2 text-sm border bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none ${
              errors.phone
                ? "border-[#B84A27]"
                : "border-[#E2E0DA] dark:border-[#262C34] focus:border-[#123C69] dark:focus:border-[#4A90D9]"
            }`}
          />
          {errors.phone && <p className="mt-1 text-[11px] text-[#B84A27]">{errors.phone}</p>}
        </div>

        <div>
          <label
            htmlFor="quote-type"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1"
          >
            Zakres inwestycji
          </label>
          <select
            id="quote-type"
            value={form.investmentType}
            onChange={(e) => updateField("investmentType", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:border-[#123C69] dark:focus:border-[#4A90D9] focus:outline-none"
          >
            <option>Nawierzchnia akrylowa Resitop Hard</option>
            <option>Resitop Hard Standard (ITF Cat. 3)</option>
            <option>Resitop Hard Komfort (Mata 4 mm)</option>
            <option>Renowacja kortu (Resitop Hard)</option>
            <option>Kort do padla (klatka + trawa)</option>
            <option>Hala łukowa tenisowa lub padlowa</option>
            <option>Materiały i wyposażenie (0 zł min.)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-quantity"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1"
          >
            Powierzchnia / liczba kortów
          </label>
          <input
            id="quote-quantity"
            type="text"
            value={form.quantity}
            onChange={(e) => updateField("quantity", e.target.value)}
            placeholder="np. 1 kort (670 m²)"
            className="w-full px-3 py-2 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:border-[#123C69] dark:focus:border-[#4A90D9] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="quote-ral-input"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1"
          >
            Kolory RAL (z konfiguratora)
          </label>
          <input
            id="quote-ral-input"
            type="text"
            value={form.ralCodes}
            onChange={(e) => updateField("ralCodes", e.target.value)}
            className="w-full px-3 py-2 font-mono text-xs border border-[#123C69]/60 dark:border-[#4A90D9]/60 bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="quote-notes"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1"
          >
            Dodatkowe uwagi (opcjonalnie)
          </label>
          <textarea
            id="quote-notes"
            rows={2}
            value={form.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            placeholder="Preferowany termin, oświetlenie, hala..."
            className="w-full px-3 py-2 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:border-[#123C69] dark:focus:border-[#4A90D9] focus:outline-none"
          />
        </div>
      </div>

      {/* Ukryte pola UTM */}
      <input type="hidden" name="utm_source" value={utmParams.utm_source} />
      <input type="hidden" name="utm_medium" value={utmParams.utm_medium} />
      <input type="hidden" name="utm_campaign" value={utmParams.utm_campaign} />
      <input type="hidden" name="utm_term" value={utmParams.utm_term} />
      <input type="hidden" name="utm_content" value={utmParams.utm_content} />

      <div className="mt-4">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => updateField("consent", e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            className="mt-0.5 w-4 h-4 accent-[#123C69]"
          />
          <span className="text-[11px] leading-relaxed text-[#4B5563] dark:text-[#B4BCC6]">
            Wyrażam zgodę na kontakt ze strony {COMPANY.name} w celu przygotowania wyceny. *
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-[11px] text-[#B84A27]">{errors.consent}</p>}
      </div>

      <div className="mt-5 pt-4 border-t border-[#E2E0DA] dark:border-[#262C34] flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] text-[#4B5563] dark:text-[#B4BCC6]">
          * Pola wymagane
        </span>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider border border-[#123C69] dark:border-[#4A90D9] hover:bg-[#B84A27] hover:border-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:border-[#D8623B] dark:hover:text-white transition-colors cursor-pointer group disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Wysyłanie...</span>
            </>
          ) : (
            <>
              <span>Wyślij zapytanie</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
