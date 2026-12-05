import { NextResponse } from "next/server";
import { readDataJson, writeDataJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/adminAuth";

const STRIPE_FILE = "stripe_settings.json";

function maskKey(key) {
  if (!key || key.length < 12) return "";
  return `${key.slice(0, 10)}...${key.slice(-4)}`;
}

export async function GET(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const saved = await readDataJson(STRIPE_FILE, {});
  const publishableKey =
    saved?.publishableKey || process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "";
  const secretKey = saved?.secretKey || process.env.STRIPE_SECRET_KEY || "";

  return NextResponse.json({
    publishableKey,
    secretKeyMasked: maskKey(secretKey),
    hasCustomKeys: Boolean(saved?.publishableKey || saved?.secretKey),
  });
}

export async function POST(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const body = await req.json();
    const publishableKey = String(body.publishableKey || "").trim();
    const secretKey = String(body.secretKey || "").trim();

    const existing = await readDataJson(STRIPE_FILE, {});
    const next = {
      publishableKey: publishableKey || existing.publishableKey || "",
      secretKey:
        secretKey && !secretKey.includes("...")
          ? secretKey
          : existing.secretKey || "",
      updatedAt: new Date().toISOString(),
    };

    await writeDataJson(STRIPE_FILE, next);
    return NextResponse.json({
      ok: true,
      publishableKey: next.publishableKey,
      secretKeyMasked: maskKey(next.secretKey),
      message: "Stripe keys saved successfully!",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to save Stripe keys" },
      { status: 500 }
    );
  }
}
