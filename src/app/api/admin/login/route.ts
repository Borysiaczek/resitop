import { NextResponse } from "next/server";
import {
  createSessionToken,
  SESSION_COOKIE_OPTIONS,
  verifyPassword,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = String(body?.password ?? "");

    if (!verifyPassword(password)) {
      return NextResponse.json(
        { ok: false, error: "Nieprawidłowe hasło administratora." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const res = NextResponse.json({ ok: true });
    res.cookies.set({
      ...SESSION_COOKIE_OPTIONS,
      value: token,
      secure: process.env.NODE_ENV === "production" && request.url.startsWith("https://"),
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Nieprawidłowe żądanie." }, { status: 400 });
  }
}
