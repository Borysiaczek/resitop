import { ImageResponse } from "next/og";

export const alt = "Resitop Polska Sp. z o.o. - Infrastruktura tenisowa, padlowa i sportowa";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          border: "12px solid #123C69",
          fontFamily: "sans-serif",
        }}
      >
        {/* Górna belka techniczna */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #E2E0DA",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                backgroundColor: "#123C69",
                border: "2px solid #141619",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "22px",
              }}
            >
              R
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 700, color: "#141619" }}>
                RESITOP POLSKA SP. Z O.O.
              </span>
              <span style={{ fontSize: "14px", color: "#4B5563", letterSpacing: "2px" }}>
                RZESZÓW / GENERALNY WYKONAWCA OD 2016 R.
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#1B5E3A",
              color: "#FFFFFF",
              padding: "10px 18px",
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "1px",
            }}
          >
            RESITOP HARD STANDARD: CERTYFIKAT ITF
          </div>
        </div>

        {/* Główny nagłówek */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "54px", fontWeight: 700, color: "#141619", lineHeight: 1.08 }}>
            Nawierzchnie tenisowe, klatki do padla i hale łukowe.
          </div>
          <div style={{ fontSize: "24px", color: "#4B5563", lineHeight: 1.35 }}>
            Wykonawstwo od A do Z w maks. 10 dni roboczych na 1 korcie. Pełna paleta 200+ RAL oraz materiały bez minimum logistycznego.
          </div>
        </div>

        {/* Dolny pasek parametrów */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #141619",
            paddingTop: "20px",
            fontSize: "18px",
            color: "#141619",
          }}
        >
          <span>TEL: 796 562 633 | BIURO@RESITOP.PL</span>
          <span style={{ color: "#B84A27", fontWeight: 700 }}>WYCENA W 24H ROBOCZE</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
