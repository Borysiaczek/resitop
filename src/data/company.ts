export const COMPANY = {
  name: "Resitop Polska Sp. z o.o.",
  shortName: "Resitop Polska",
  role: "Generalny wykonawca i dystrybutor infrastruktury tenisowej, padlowej i sportowej",
  address: {
    street: "ul. Podwisłocze 8a/11",
    postalCode: "35-309",
    city: "Rzeszów",
    country: "Polska",
    full: "ul. Podwisłocze 8a/11, 35-309 Rzeszów",
  },
  legal: {
    nip: "8133722819",
    krs: "0000622613",
    regon: "364670046",
  },
  contact: {
    phoneDisplay: "796 562 633",
    phoneHref: "+48796562633",
    email: "biuro@resitop.pl",
  },
  sla: "Odpowiadamy na zapytania i wyceny w ciągu 24h roboczych",
  hours: "Poniedziałek – Piątek, 08:00 – 17:00",
  maps: {
    embedUrl:
      "https://maps.google.com/maps?q=ul.+Podwis%C5%82ocze+8a%2F11,+35-309+Rzesz%C3%B3w&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=ul.+Podwis%C5%82ocze+8a%2F11,+35-309+Rzesz%C3%B3w",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://resitop.pl",
  // Data ostatniej aktualizacji dokumentacji technicznej i polityki prywatności
  lastUpdatedIso: "2026-03-15",
  lastUpdatedDisplay: "15.03.2026",
} as const;
