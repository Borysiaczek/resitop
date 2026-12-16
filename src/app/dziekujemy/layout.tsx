import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dziękujemy za zapytanie o wycenę",
  description:
    "Potwierdzenie rejestracji zapytania technicznego w Resitop Polska Sp. z o.o. Odpowiadamy w ciągu 24h roboczych.",
  robots: { index: false, follow: true },
};

export default function DziekujemyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
