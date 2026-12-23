import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readSiteContent, writeSiteContent } from "@/lib/cms";
import type { SiteContent } from "@/lib/cms-types";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ ok: false, error: "Brak autoryzacji." }, { status: 401 });
  }

  const content = await readSiteContent();
  return NextResponse.json(
    { ok: true, content },
    { headers: { "Content-Type": "application/json; charset=utf-8" } }
  );
}

export async function PUT(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ ok: false, error: "Brak autoryzacji." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as SiteContent;
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Nieprawidłowy format danych." }, { status: 400 });
    }

    const saved = await writeSiteContent(body);

    revalidateTag("site-content", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/realizacje");
    revalidatePath("/oferta", "layout");

    return NextResponse.json(
      { ok: true, content: saved },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Nie udało się zapisać zmian." },
      { status: 500 }
    );
  }
}
