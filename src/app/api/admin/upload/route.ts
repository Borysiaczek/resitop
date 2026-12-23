import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { CMS_UPLOADS_DIR } from "@/lib/cms";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

export async function POST(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ ok: false, error: "Brak autoryzacji." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "Nie wybrano pliku." }, { status: 400 });
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { ok: false, error: "Dozwolone formaty: JPG, PNG, WebP, AVIF." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Plik jest pusty lub przekracza limit 10 MB." },
        { status: 400 }
      );
    }

    const rawBase = path
      .basename(file.name, path.extname(file.name))
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40);
    const safeSlug = rawBase || "image";
    const filename = `${Date.now()}-${safeSlug}${ext}`;

    await mkdir(CMS_UPLOADS_DIR, { recursive: true });
    const arrayBuffer = await file.arrayBuffer();
    await writeFile(path.join(CMS_UPLOADS_DIR, filename), Buffer.from(arrayBuffer));

    return NextResponse.json({
      ok: true,
      url: `/api/uploads/${filename}`,
      filename,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Błąd podczas zapisu pliku." },
      { status: 500 }
    );
  }
}
