"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";
import { useQuoteConfig } from "@/components/context/QuoteConfigContext";
import { COMPANY } from "@/data/company";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

interface FormState {
  name: string;
  email: string;
  phone: string;
  location: string;
  investmentType: string;
  substrate: string;
  quantity: string;
  ralCodes: string;
  notes: string;
  consent: boolean;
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
    substrate: "Nowa płyta betonowa C25/30",
    quantity: "1 kort (ok. 670 m2)",
    ralCodes: ralConfig.summary,
    notes: "",
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Synchronizuj wybrane kody RAL z konfiguratora po zdarzeniu wyboru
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
    window.addEventListener("resitop-ral-applied", onRalApplied);
    return () => window.removeEventListener("resitop-ral-applied", onRalApplied);
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Podaj imię i nazwisko lub nazwę klubu/firmy.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Podaj poprawny adres e-mail.";
    }
    if (form.phone.replace(/\D/g, "").length < 9) {
      next.phone = "Podaj co najmniej 9-cyfrowy numer telefonu kontaktowego.";
    }
    if (form.location.trim().length < 2) {
      next.location = "Podaj miejscowość lub województwo planowanej inwestycji.";
    }
    if (!form.consent) {
      next.consent = "Wymagana jest zgoda na przetwarzanie danych w celu przygotowania wyceny.";
    }
    return next;
  };

  const handleOpenReview = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setShowModal(true);
  };

  const handleFinalSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);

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
            substrate: form.substrate,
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

      setShowModal(false);
      setSubmitSuccess(true);
      router.push("/dziekujemy");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Nie udało się wysłać zapytania. Skontaktuj się telefonicznie: 796 562 633."
      );
      setShowModal(false);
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
    <>
      <form
        onSubmit={handleOpenReview}
        noValidate
        className="border border-[#E2E0DA] dark:border-[#262C34] bg-[#FFFFFF] dark:bg-[#0E1114] p-5 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#E2E0DA] dark:border-[#262C34]">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#123C69] dark:text-[#4A90D9]">
              FORMULARZ WYCENY TECHNICZNEJ
            </span>
            <h3 className="text-xl font-bold text-[#141619] dark:text-[#F5F5F3] mt-1">
              Poproś o kosztorys i termin realizacji
            </h3>
          </div>
          <span className="font-mono text-[11px] px-2.5 py-1 bg-[#F6F5F2] dark:bg-[#151A20] border border-[#E2E0DA] dark:border-[#262C34] text-[#1B5E3A] dark:text-[#38A169]">
            {COMPANY.sla}
          </span>
        </div>

        {/* Podsumowanie błędów formularza */}
        {Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="mb-6 p-4 border border-[#B84A27] bg-[#B84A27]/10 text-sm text-[#141619] dark:text-[#F5F5F3] flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-[#B84A27] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Uzupełnij wymagane pola przed wysłaniem zapytania:</p>
              <ul className="list-disc pl-5 mt-1 text-xs space-y-0.5">
                {Object.values(errors)
                  .filter(Boolean)
                  .map((msg, i) => (
                    <li key={i}>{msg}</li>
                  ))}
              </ul>
            </div>
          </div>
        )}

        {submitError && (
          <div
            role="alert"
            className="mb-6 p-4 border border-[#B84A27] bg-[#B84A27]/10 text-sm text-[#141619] dark:text-[#F5F5F3]"
          >
            {submitError}
          </div>
        )}

        {submitSuccess && (
          <div
            role="status"
            className="mb-6 p-4 border border-[#1B5E3A] bg-[#1B5E3A]/10 text-sm text-[#141619] dark:text-[#F5F5F3] flex items-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5 text-[#1B5E3A]" aria-hidden="true" />
            <span>Zgłoszenie zostało przyjęte. Trwa przekierowanie na stronę potwierdzenia...</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Imię i nazwisko / Firma */}
          <div>
            <label
              htmlFor="quote-name"
              className="block font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
            >
              Imię i nazwisko / Klub lub Firma *
            </label>
            <input
              id="quote-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              placeholder="np. Jan Kowalski / Klub Tenisowy Raszyn"
              className={`w-full px-3.5 py-2.5 text-sm border bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none ${
                errors.name
                  ? "border-[#B84A27]"
                  : "border-[#E2E0DA] dark:border-[#262C34] focus:border-[#123C69] dark:focus:border-[#4A90D9]"
              }`}
            />
            {errors.name && <p className="mt-1 text-xs text-[#B84A27]">{errors.name}</p>}
          </div>

          {/* Lokalizacja */}
          <div>
            <label
              htmlFor="quote-location"
              className="block font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
            >
              Lokalizacja inwestycji (miasto) *
            </label>
            <input
              id="quote-location"
              type="text"
              required
              value={form.location}
              onChange={(e) => updateField("location", e.target.value)}
              aria-invalid={Boolean(errors.location)}
              placeholder="np. Rzeszów, woj. podkarpackie"
              className={`w-full px-3.5 py-2.5 text-sm border bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none ${
                errors.location
                  ? "border-[#B84A27]"
                  : "border-[#E2E0DA] dark:border-[#262C34] focus:border-[#123C69] dark:focus:border-[#4A90D9]"
              }`}
            />
            {errors.location && <p className="mt-1 text-xs text-[#B84A27]">{errors.location}</p>}
          </div>

          {/* E-mail */}
          <div>
            <label
              htmlFor="quote-email"
              className="block font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
            >
              Adres e-mail *
            </label>
            <input
              id="quote-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              placeholder="inwestor@klub.pl"
              className={`w-full px-3.5 py-2.5 text-sm border bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none ${
                errors.email
                  ? "border-[#B84A27]"
                  : "border-[#E2E0DA] dark:border-[#262C34] focus:border-[#123C69] dark:focus:border-[#4A90D9]"
              }`}
            />
            {errors.email && <p className="mt-1 text-xs text-[#B84A27]">{errors.email}</p>}
          </div>

          {/* Telefon */}
          <div>
            <label
              htmlFor="quote-phone"
              className="block font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
            >
              Telefon kontaktowy *
            </label>
            <input
              id="quote-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              placeholder="np. 600 000 000"
              className={`w-full px-3.5 py-2.5 text-sm border bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none ${
                errors.phone
                  ? "border-[#B84A27]"
                  : "border-[#E2E0DA] dark:border-[#262C34] focus:border-[#123C69] dark:focus:border-[#4A90D9]"
              }`}
            />
            {errors.phone && <p className="mt-1 text-xs text-[#B84A27]">{errors.phone}</p>}
          </div>

          {/* Typ inwestycji */}
          <div>
            <label
              htmlFor="quote-type"
              className="block font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
            >
              Zakres inwestycji
            </label>
            <select
              id="quote-type"
              value={form.investmentType}
              onChange={(e) => updateField("investmentType", e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:border-[#123C69] dark:focus:border-[#4A90D9] focus:outline-none"
            >
              <option>Nawierzchnia akrylowa Resitop Hard</option>
              <option>System z matą gumową 4 mm (Komfort)</option>
              <option>System Standard (Certyfikat ITF)</option>
              <option>Klatki i boiska do padla</option>
              <option>Hala łukowa tenisowa lub padlowa</option>
              <option>Renowacja, naprawa spękań i zmiana koloru</option>
              <option>Zakup materiałów i wyposażenia (0 zł min.)</option>
            </select>
          </div>

          {/* Rodzaj podłoża */}
          <div>
            <label
              htmlFor="quote-substrate"
              className="block font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
            >
              Obecne / planowane podłoże
            </label>
            <select
              id="quote-substrate"
              value={form.substrate}
              onChange={(e) => updateField("substrate", e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:border-[#123C69] dark:focus:border-[#4A90D9] focus:outline-none"
            >
              <option>Nowa płyta betonowa C25/30</option>
              <option>Nowa nawierzchnia asfaltowa AC 8 S</option>
              <option>Istniejący kort do renowacji (akryl / asfalt / beton)</option>
              <option>Grunt do przygotowania podbudowy od zera</option>
              <option>Nie dotyczy (tylko materiały / wyposażenie)</option>
            </select>
          </div>

          {/* Liczba kortów / metraż */}
          <div>
            <label
              htmlFor="quote-quantity"
              className="block font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
            >
              Liczba kortów / powierzchnia
            </label>
            <input
              id="quote-quantity"
              type="text"
              value={form.quantity}
              onChange={(e) => updateField("quantity", e.target.value)}
              placeholder="np. 2 korty (1340 m2) lub 1 klatka padla"
              className="w-full px-3.5 py-2.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:border-[#123C69] dark:focus:border-[#4A90D9] focus:outline-none"
            />
          </div>

          {/* Wybrane kody RAL */}
          <div>
            <label
              htmlFor="quote-ral-input"
              className="block font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
            >
              Wybrane kolory RAL (z konfiguratora)
            </label>
            <input
              id="quote-ral-input"
              type="text"
              value={form.ralCodes}
              onChange={(e) => updateField("ralCodes", e.target.value)}
              className="w-full px-3.5 py-2.5 font-mono text-xs border border-[#123C69] dark:border-[#4A90D9] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:outline-none"
            />
          </div>
        </div>

        {/* Dodatkowe uwagi */}
        <div className="mt-5">
          <label
            htmlFor="quote-notes"
            className="block font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] mb-1.5"
          >
            Dodatkowe informacje techniczne i preferowany termin
          </label>
          <textarea
            id="quote-notes"
            rows={3}
            value={form.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            placeholder="Opisz stan płyty, wymagania dotyczące hali, oświetlenia LED lub wyposażenia..."
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] focus:border-[#123C69] dark:focus:border-[#4A90D9] focus:outline-none"
          />
        </div>

        {/* Ukryte pola UTM */}
        <input type="hidden" name="utm_source" value={utmParams.utm_source} />
        <input type="hidden" name="utm_medium" value={utmParams.utm_medium} />
        <input type="hidden" name="utm_campaign" value={utmParams.utm_campaign} />
        <input type="hidden" name="utm_term" value={utmParams.utm_term} />
        <input type="hidden" name="utm_content" value={utmParams.utm_content} />

        {/* Zgoda RODO */}
        <div className="mt-5">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              className="mt-1 w-4 h-4 accent-[#123C69]"
            />
            <span className="text-xs leading-relaxed text-[#4B5563] dark:text-[#B4BCC6]">
              Wyrażam zgodę na przetwarzanie moich danych osobowych przez {COMPANY.name} w celu przygotowania wyceny i kontaktu w sprawie zapytania zgodnie z Polityką prywatności. *
            </span>
          </label>
          {errors.consent && <p className="mt-1 text-xs text-[#B84A27]">{errors.consent}</p>}
        </div>

        <div className="mt-6 pt-5 border-t border-[#E2E0DA] dark:border-[#262C34] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-mono text-[11px] text-[#4B5563] dark:text-[#B4BCC6]">
            {utmParams.utm_source ? `Źródło: ${utmParams.utm_source}` : "Pola oznaczone * są wymagane"}
          </span>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#123C69] dark:bg-[#4A90D9] text-white dark:text-[#0E1114] font-mono text-xs font-semibold uppercase tracking-wider border border-[#123C69] dark:border-[#4A90D9] hover:bg-[#B84A27] hover:border-[#B84A27] dark:hover:bg-[#D8623B] dark:hover:border-[#D8623B] dark:hover:text-white transition-colors cursor-pointer group disabled:cursor-not-allowed"
          >
            <span>Przejdź do podsumowania i wyślij</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>
      </form>

      {/* MODAL POTWIERDZAJĄCY PRZED WYSŁANIEM */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#141619]/75 dark:bg-[#000000]/80 p-4"
        >
          <div className="w-full max-w-lg bg-[#FFFFFF] dark:bg-[#0E1114] border border-[#141619] dark:border-[#39424E] p-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2E0DA] dark:border-[#262C34]">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#123C69] dark:text-[#4A90D9]">
                  WERYFIKACJA DANYCH PRZED WYSŁANIEM
                </div>
                <h4
                  id="confirm-modal-title"
                  className="text-lg font-bold text-[#141619] dark:text-[#F5F5F3] mt-1"
                >
                  Potwierdź parametry zapytania o wycenę
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Anuluj i wróć do edycji"
                className="p-1 text-[#4B5563] hover:text-[#141619] dark:hover:text-[#F5F5F3] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <dl className="my-5 space-y-2.5 text-xs font-mono border border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] p-4">
              <div className="flex justify-between gap-3">
                <dt className="text-[#4B5563] dark:text-[#B4BCC6]">INWESTOR:</dt>
                <dd className="text-[#141619] dark:text-[#F5F5F3] text-right">{form.name}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#4B5563] dark:text-[#B4BCC6]">KONTAKT:</dt>
                <dd className="text-[#141619] dark:text-[#F5F5F3] text-right">
                  {form.phone} / {form.email}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#4B5563] dark:text-[#B4BCC6]">LOKALIZACJA:</dt>
                <dd className="text-[#141619] dark:text-[#F5F5F3] text-right">{form.location}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#4B5563] dark:text-[#B4BCC6]">ZAKRES:</dt>
                <dd className="text-[#141619] dark:text-[#F5F5F3] text-right">{form.investmentType}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#4B5563] dark:text-[#B4BCC6]">PODŁOŻE:</dt>
                <dd className="text-[#141619] dark:text-[#F5F5F3] text-right">{form.substrate}</dd>
              </div>
              <div className="pt-2 border-t border-[#E2E0DA] dark:border-[#262C34]">
                <dt className="text-[#4B5563] dark:text-[#B4BCC6] mb-1">KOLORY RAL:</dt>
                <dd className="text-[#141619] dark:text-[#F5F5F3]">{form.ralCodes}</dd>
              </div>
            </dl>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                disabled={submitting}
                className="px-4 py-2.5 border border-[#E2E0DA] dark:border-[#262C34] font-mono text-xs uppercase tracking-wider text-[#141619] dark:text-[#F5F5F3] hover:bg-[#F6F5F2] dark:hover:bg-[#151A20] cursor-pointer"
              >
                Wróć do edycji
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1B5E3A] text-white font-mono text-xs font-semibold uppercase tracking-wider border border-[#1B5E3A] hover:bg-[#123C69] hover:border-[#123C69] transition-colors cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Wysyłanie...</span>
                  </>
                ) : (
                  <span>Potwierdzam i wysyłam zapytanie</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
