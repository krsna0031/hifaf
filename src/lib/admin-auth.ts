import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "hifaf_admin_session";

function getAdminPin(): string {
  return process.env.ADMIN_PIN || "hifaf2026";
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    `${getAdminPin()}::hifaf-manali-devlok-2026`
  );
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminPin(pin: string): boolean {
  if (!pin || typeof pin !== "string") return false;
  return safeEqual(pin.trim(), getAdminPin());
}

export function createSessionToken(): string {
  const issuedAt = Date.now().toString();
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(issuedAt)
    .digest("hex");
  return `${issuedAt}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token || !token.includes(".")) return false;
  const [issuedAt, sig] = token.split(".");
  if (!issuedAt || !sig) return false;

  const ts = Number(issuedAt);
  if (!Number.isFinite(ts)) return false;
  // Valid for 7 days
  if (Date.now() - ts > 7 * 24 * 60 * 60 * 1000) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(issuedAt)
    .digest("hex");
  return safeEqual(sig, expectedSig);
}

export async function isRequestAdminAuthenticated(
  request?: Request
): Promise<boolean> {
  if (request) {
    const headerPin = request.headers.get("x-admin-pin");
    if (headerPin && verifyAdminPin(headerPin)) {
      return true;
    }
  }
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
