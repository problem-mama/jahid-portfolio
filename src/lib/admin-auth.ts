import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "admin_session";
const SESSION_SECONDS = 7 * 24 * 60 * 60;

function config() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  return email && password && secret ? { email, password, secret } : null;
}

function safeEqual(a: string, b: string) {
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(a), hash(b));
}

// The credentials are part of the signature, so changing them ends old sessions.
function sign(expires: string, { email, password, secret }: NonNullable<ReturnType<typeof config>>) {
  return createHmac("sha256", secret)
    .update(JSON.stringify([expires, email, password]))
    .digest("hex");
}

export function isAdminConfigured() {
  return config() !== null;
}

export function checkCredentials(email: string, password: string) {
  const cfg = config();
  if (!cfg) return false;
  const emailOk = safeEqual(
    email.trim().toLowerCase(),
    cfg.email.trim().toLowerCase()
  );
  const passwordOk = safeEqual(password, cfg.password);
  return emailOk && passwordOk;
}

export async function createSession() {
  const cfg = config();
  if (!cfg) throw new Error("Admin login is not configured");
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, cfg)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const cfg = config();
  const [expires, signature] =
    (await cookies()).get(COOKIE)?.value.split(".") ?? [];
  if (!cfg || !expires || !signature) return false;
  return safeEqual(signature, sign(expires, cfg)) && Number(expires) > Date.now();
}
