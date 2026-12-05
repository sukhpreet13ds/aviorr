import crypto from "crypto";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "aviorr_admin_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

// In-memory brute-force tracker per IP
const failedAttempts = new Map();

function getSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.STRIPE_SECRET_KEY ||
    process.env.BREVO_API_KEY ||
    "aviorr-admin-fallback-secret-change-in-env"
  );
}

export function getClientIp(req) {
  const fwd = req.headers.get("x-forwarded-for") || "";
  return fwd.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

export function checkAdminRateLimit(ip) {
  const entry = failedAttempts.get(ip);
  if (!entry) return { blocked: false };
  if (Date.now() > entry.resetAt) {
    failedAttempts.delete(ip);
    return { blocked: false };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    const mins = Math.ceil((entry.resetAt - Date.now()) / 60000);
    return {
      blocked: true,
      message: `Too many failed login attempts. Try again in ${mins} minute(s).`,
    };
  }
  return { blocked: false };
}

export function recordAdminFailure(ip) {
  const entry = failedAttempts.get(ip);
  if (!entry || Date.now() > entry.resetAt) {
    failedAttempts.set(ip, { count: 1, resetAt: Date.now() + LOCKOUT_MS });
  } else {
    entry.count += 1;
    failedAttempts.set(ip, entry);
  }
}

export function clearAdminFailures(ip) {
  failedAttempts.delete(ip);
}

export function createAdminSessionToken(email) {
  const payload = JSON.stringify({
    email,
    role: "admin",
    exp: Date.now() + SESSION_TTL_MS,
  });
  const encoded = Buffer.from(payload).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const data = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!data || data.role !== "admin" || Date.now() > Number(data.exp || 0)) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

export function isAdminRequest(req) {
  const token = req.cookies?.get(ADMIN_COOKIE_NAME)?.value;
  return Boolean(verifyAdminSessionToken(token));
}

export function requireAdmin(req) {
  if (!isAdminRequest(req)) {
    return NextResponse.json(
      { error: "Unauthorized: Admin login required" },
      { status: 401 }
    );
  }
  return null;
}
