import { NextResponse } from "next/server";
import { readDataJson, writeDataJson } from "@/lib/storage";
import { sendOrderStatusEmail } from "@/lib/brevo";
import { requireAdmin } from "@/lib/adminAuth";

async function readOrders() {
  const parsed = await readDataJson("orders.json", []);
  return Array.isArray(parsed) ? parsed : [];
}

export async function GET() {
  const orders = await readOrders();
  return NextResponse.json({ orders });
}

export async function PATCH(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const body = await req.json();
    const { id, status, estimatedDeliveryDate, sendEmail } = body;
    if (!id) {
      return NextResponse.json({ error: "Order ID required" }, { status: 400 });
    }

    const orders = await readOrders();
    let updatedOrder = null;
    const next = orders.map((o) => {
      if (o.id === id) {
        updatedOrder = {
          ...o,
          ...(status ? { status } : {}),
          ...(estimatedDeliveryDate !== undefined
            ? { estimatedDeliveryDate: String(estimatedDeliveryDate || "").trim() }
            : {}),
        };
        return updatedOrder;
      }
      return o;
    });

    if (!updatedOrder) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    await writeDataJson("orders.json", next);

    if (sendEmail) {
      const users = await readDataJson("users.json", []);
      const matchedUser = Array.isArray(users)
        ? users.find(
            (u) =>
              (u.email || "").toLowerCase() ===
              (updatedOrder.email || "").toLowerCase()
          )
        : null;
      const customerId =
        updatedOrder.customerId || matchedUser?.id || "GUEST";

      await sendOrderStatusEmail({
        order: updatedOrder,
        customerId,
        estimatedDeliveryDate: updatedOrder.estimatedDeliveryDate || "",
      });
    }

    return NextResponse.json({ updated: true, order: updatedOrder });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update order" },
      { status: 500 }
    );
  }
}
