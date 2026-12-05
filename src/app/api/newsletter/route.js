import { NextResponse } from "next/server";
import { readDataJson, writeDataJson } from "@/lib/storage";
import { sendNewsletterWelcomeEmail } from "@/lib/brevo";
import { requireAdmin } from "@/lib/adminAuth";

const SUBSCRIBERS_FILE = "subscribers.json";

export async function GET() {
  const list = await readDataJson(SUBSCRIBERS_FILE, []);
  return NextResponse.json({ subscribers: Array.isArray(list) ? list : [] });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const list = await readDataJson(SUBSCRIBERS_FILE, []);
    const subscribers = Array.isArray(list) ? list : [];

    const existing = subscribers.find(
      (s) => (s.email || "").toLowerCase() === email
    );
    if (existing) {
      return NextResponse.json({
        ok: true,
        alreadySubscribed: true,
        subscriber: existing,
        message: "You are already subscribed to Aviorr offers!",
      });
    }

    const newSub = {
      id: `SUB-${Math.floor(1000 + Math.random() * 9000)}`,
      email,
      source: "Footer Newsletter",
      subscribedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
    subscribers.unshift(newSub);
    await writeDataJson(SUBSCRIBERS_FILE, subscribers);

    try {
      await sendNewsletterWelcomeEmail(email);
    } catch {
      // Subscription is still saved even if welcome email fails transiently
    }

    return NextResponse.json(
      {
        ok: true,
        subscriber: newSub,
        message: "Subscribed successfully! Check your inbox for updates.",
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to subscribe." },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Subscriber ID required" }, { status: 400 });
  }
  const list = await readDataJson(SUBSCRIBERS_FILE, []);
  const next = (Array.isArray(list) ? list : []).filter((s) => s.id !== id);
  await writeDataJson(SUBSCRIBERS_FILE, next);
  return NextResponse.json({ deleted: true });
}
