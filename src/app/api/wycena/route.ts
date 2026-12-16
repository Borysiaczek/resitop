import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const location = String(body.location || "").trim();

    if (name.length < 2 || !email.includes("@") || phone.replace(/\D/g, "").length < 9 || location.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Niekompletne dane formularza wyceny." },
        { status: 400 }
      );
    }

    const now = new Date();
    const referenceId = `RST-${now.getFullYear()}-${String(now.getTime()).slice(-6)}`;

    // Miejsce na integrację z CRM / bramką SMTP (np. Resend, Nodemailer)
    console.info("[RESITOP WYCENA]", {
      referenceId,
      name,
      email,
      phone,
      location,
      investmentType: body.investmentType,
      substrate: body.substrate,
      quantity: body.quantity,
      ralCodes: body.ralCodes,
      utm: {
        source: body.utm_source || "",
        medium: body.utm_medium || "",
        campaign: body.utm_campaign || "",
      },
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      receivedAt: now.toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Nieprawidłowe żądanie JSON." },
      { status: 400 }
    );
  }
}
