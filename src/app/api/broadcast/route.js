import { NextResponse } from "next/server";
import { readDataJson } from "@/lib/storage";
import { sendBroadcastEmail } from "@/lib/brevo";
import { requireAdmin } from "@/lib/adminAuth";

export async function POST(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const body = await req.json();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();
    const includeSubscribers = body.includeSubscribers !== false;
    const recipientMode = body.recipientMode === "selected" ? "selected" : "all";

    if (!subject || !message) {
      return NextResponse.json(
        { error: "Subject and message are required." },
        { status: 400 }
      );
    }

    let emails = [];
    if (recipientMode === "selected") {
      const selected = Array.isArray(body.selectedEmails) ? body.selectedEmails : [];
      emails = Array.from(
        new Set(
          selected
            .map((e) => String(e || "").trim().toLowerCase())
            .filter((e) => e && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))
        )
      );
      if (emails.length === 0) {
        return NextResponse.json(
          { error: "Please select at least one valid customer email." },
          { status: 400 }
        );
      }
    } else {
      const users = await readDataJson("users.json", []);
      const subscribers = includeSubscribers
        ? await readDataJson("subscribers.json", [])
        : [];

      emails = [
        ...(Array.isArray(users) ? users.map((u) => u.email) : []),
        ...(Array.isArray(subscribers) ? subscribers.map((s) => s.email) : []),
      ].filter(Boolean);

      if (emails.length === 0) {
        return NextResponse.json(
          { error: "No customer or subscriber emails found to send to." },
          { status: 400 }
        );
      }
    }

    const result = await sendBroadcastEmail({
      recipients: emails,
      subject,
      message,
    });

    return NextResponse.json({
      ok: true,
      sentCount: result.sentCount,
      message: `Offer email sent to ${result.sentCount} recipient(s).`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to send broadcast emails." },
      { status: 500 }
    );
  }
}
