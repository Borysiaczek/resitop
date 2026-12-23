import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "resitop_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 dni

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "resitop2026";
}

function getSigningSecret(): string {
  return process.env.ADMIN_SECRET || "resitop-cms-secret-key-2026";
}

export function verifyPassword(password: string): boolean {
  if (typeof password !== "string" || !password.length) return false;
  const expected = createHash("sha256").update(getAdminPassword()).digest();
  const actual = createHash("sha256").update(password).digest();
  return timingSafeEqual(expected, actual);
}

export function createSessionToken(): string {
  const exp = String(Date.now() + SESSION_TTL_MS);
  const payload = `admin.${exp}`;
  const sig = createHmac("sha256", getSigningSecret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token?: string): boolean {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expStr, sig] = parts;
  if (role !== "admin") return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const payload = `${role}.${expStr}`;
  const expectedSig = createHmac("sha256", getSigningSecret()).update(payload).digest("hex");
  const expectedBuf = Buffer.from(expectedSig, "utf-8");
  const actualBuf = Buffer.from(sig, "utf-8");
  if (expectedBuf.length !== actualBuf.length) return false;
  return timingSafeEqual(expectedBuf, actualBuf);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export const SESSION_COOKIE_OPTIONS = {
  name: ADMIN_COOKIE_NAME,
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: Math.floor(SESSION_TTL_MS / 1000),
};
