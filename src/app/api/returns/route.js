import { NextResponse } from "next/server";
import { readDataJson, writeDataJson } from "@/lib/storage";
import {
  sendReturnRequestAdminEmail,
  sendReturnStatusCustomerEmail,
} from "@/lib/brevo";
import { requireAdmin } from "@/lib/adminAuth";

const RETURNS_FILE = "returns.json";
const ALLOWED_STATUSES = ["Pending", "Review", "Approved"];

async function readReturns() {
  const parsed = await readDataJson(RETURNS_FILE, []);
  return Array.isArray(parsed) ? parsed : [];
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const email = String(searchParams.get("email") || "").trim().toLowerCase();

  if (email) {
    const returns = await readReturns();
    const mine = returns.filter(
      (r) => String(r.email || "").trim().toLowerCase() === email
    );
    return NextResponse.json({ returns: mine });
  }

  const denied = requireAdmin(req);
  if (denied) return denied;
  const returns = await readReturns();
  return NextResponse.json({ returns });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const orderId = String(body.orderId || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const productName = String(body.productName || "").trim();
    const reason = String(body.reason || "").trim();
    const refundAccountDetails = String(body.refundAccountDetails || "").trim();

    if (!orderId || !email || !productName || !reason) {
      return NextResponse.json(
        { error: "Order ID, email, product, and return reason are required." },
        { status: 400 }
      );
    }

    const users = await readDataJson("users.json", []);
    const userList = Array.isArray(users) ? users : [];
    const registeredUser = userList.find(
      (u) =>
        String(u.email || "").trim().toLowerCase() === email &&
        (u.verified || u.password)
    );

    if (!registeredUser) {
      return NextResponse.json(
        { error: "Only registered customers can submit a return request." },
        { status: 403 }
      );
    }

    const orders = await readDataJson("orders.json", []);
    const orderList = Array.isArray(orders) ? orders : [];
    const matchedOrder = orderList.find(
      (o) =>
        o.id === orderId &&
        String(o.email || "").trim().toLowerCase() === email
    );

    if (!matchedOrder) {
      return NextResponse.json(
        { error: "Order not found for your account." },
        { status: 404 }
      );
    }

    const returns = await readReturns();
    const duplicate = returns.find(
      (r) =>
        r.orderId === orderId &&
        String(r.email || "").trim().toLowerCase() === email
    );
    if (duplicate) {
      return NextResponse.json(
        { error: `A return request (${duplicate.id}) already exists for order ${orderId}.` },
        { status: 409 }
      );
    }

    const customerName =
      `${registeredUser.firstName || ""} ${registeredUser.lastName || ""}`.trim() ||
      matchedOrder.customer ||
      "Customer";
    const phone =
      `${registeredUser.countryCode || ""} ${registeredUser.phone || ""}`.trim() ||
      matchedOrder.phone ||
      "";

    const newReturn = {
      id: `RET-${Math.floor(1000 + Math.random() * 9000)}`,
      orderId: matchedOrder.id,
      purchaseDate: matchedOrder.date || "—",
      amountSpent: Number(matchedOrder.total || 0),
      customerId: registeredUser.id || matchedOrder.customerId || "REG",
      customerName,
      email,
      phone,
      productName,
      reason,
      refundAccountDetails: refundAccountDetails || "Original payment method",
      customerAccount: {
        id: registeredUser.id || "—",
        firstName: registeredUser.firstName || "",
        lastName: registeredUser.lastName || "",
        email,
        phone,
        country: registeredUser.country || matchedOrder.country || "",
        city: registeredUser.city || matchedOrder.city || "",
        zipCode: registeredUser.zipCode || "",
        fullAddress: registeredUser.fullAddress || matchedOrder.address || "",
      },
      status: "Pending",
      requestedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    const next = [newReturn, ...returns];
    await writeDataJson(RETURNS_FILE, next);

    let emailSent = false;
    let emailError = "";
    try {
      await sendReturnRequestAdminEmail(newReturn);
      emailSent = true;
    } catch (err) {
      emailError = err.message || "Admin email notification failed";
    }

    return NextResponse.json(
      {
        ok: true,
        returnRequest: newReturn,
        emailSent,
        ...(emailError ? { emailError } : {}),
        message: "Return request submitted successfully! Admin has been notified.",
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to submit return request." },
      { status: 500 }
    );
  }
}

export async function PATCH(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    const status = body.status ? String(body.status).trim() : undefined;
    const sendEmail = Boolean(body.sendEmail);
    const customMessage = String(body.customMessage || "").trim();

    if (!id) {
      return NextResponse.json({ error: "Return ID required" }, { status: 400 });
    }
    if (status && !ALLOWED_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Invalid status. Allowed: Pending, Review, Approved." },
        { status: 400 }
      );
    }

    const returns = await readReturns();
    let updatedReturn = null;
    const next = returns.map((r) => {
      if (r.id === id) {
        updatedReturn = {
          ...r,
          ...(status ? { status } : {}),
        };
        return updatedReturn;
      }
      return r;
    });

    if (!updatedReturn) {
      return NextResponse.json({ error: "Return request not found" }, { status: 404 });
    }

    await writeDataJson(RETURNS_FILE, next);

    if (sendEmail) {
      await sendReturnStatusCustomerEmail(updatedReturn, customMessage);
    }

    return NextResponse.json({
      updated: true,
      returnRequest: updatedReturn,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update return request." },
      { status: 500 }
    );
  }
}
