import { NextResponse } from "next/server";
import { z } from "zod";
import {
  checkCredentials,
  createSession,
  isAdminConfigured,
} from "@/lib/admin-auth";

const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; resetAt: number }>();

const bodySchema = z.object({ email: z.string(), password: z.string() });

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { message: "Admin login is not configured on the server" },
      { status: 500 }
    );
  }

  const now = Date.now();
  for (const [key, entry] of failures) {
    if (entry.resetAt <= now) failures.delete(key);
  }

  // The last address is the one our own proxy added; earlier ones can be faked.
  const ip =
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "unknown";
  const entry = failures.get(ip) ?? { count: 0, resetAt: now + WINDOW_MS };
  if (entry.count >= MAX_FAILURES) {
    return NextResponse.json(
      { message: "Too many attempts. Try again in 15 minutes." },
      { status: 429 }
    );
  }

  const body = bodySchema.safeParse(await request.json().catch(() => null));
  if (!body.success || !checkCredentials(body.data.email, body.data.password)) {
    failures.set(ip, { ...entry, count: entry.count + 1 });
    return NextResponse.json(
      { message: "Wrong email or password" },
      { status: 401 }
    );
  }

  failures.delete(ip);
  await createSession();
  return NextResponse.json({ message: "Logged in" });
}
