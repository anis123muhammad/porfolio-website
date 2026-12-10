import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getAuthenticatedAdmin } from "@/lib/auth/admin";
import { getPreviewSecret } from "@/lib/supabase/env";

const PREVIEW_COOKIE_NAME = "portfolio_admin_preview";
const PREVIEW_TTL_SECONDS = 60 * 60 * 2; // 2 hours

function signToken(payload: string): string {
  return crypto
    .createHmac("sha256", getPreviewSecret())
    .update(payload)
    .digest("hex");
}

export async function enablePreviewCookie(userId: string): Promise<void> {
  const exp = Math.floor(Date.now() / 1000) + PREVIEW_TTL_SECONDS;
  const payload = `${userId}.${exp}`;
  const sig = signToken(payload);
  const cookieStore = await cookies();

  cookieStore.set(PREVIEW_COOKIE_NAME, `${payload}.${sig}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: PREVIEW_TTL_SECONDS,
  });
}

export async function clearPreviewCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(PREVIEW_COOKIE_NAME);
}

/**
 * Verifies BOTH a valid HMAC-signed preview cookie AND an active authenticated admin session.
 * Never exposes drafts to unauthenticated public visitors.
 */
export async function isPreviewModeActive(): Promise<boolean> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(PREVIEW_COOKIE_NAME)?.value;
  if (!raw) {
    return false;
  }

  const parts = raw.split(".");
  if (parts.length !== 3) {
    return false;
  }

  const [userId, expStr, sig] = parts;
  const exp = Number.parseInt(expStr, 10);
  if (Number.isNaN(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expectedSig = signToken(`${userId}.${expStr}`);
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return false;
  }

  const admin = await getAuthenticatedAdmin();
  return Boolean(admin && admin.userId === userId);
}
