import { NextResponse } from "next/server";
import Stripe from "stripe";
import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "php-backend", "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");

async function readJson(filePath, fallback = []) {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

async function writeJson(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { customer, items } = body;

    if (
      !customer?.name ||
      !customer?.email ||
      !customer?.phone ||
      !customer?.country ||
      !customer?.city ||
      !customer?.address
    ) {
      return NextResponse.json(
        { error: "Name, email, phone, country, state/city, and full address are required." },
        { status: 400 }
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Your checkout has no items." },
        { status: 400 }
      );
    }

    const total = items.reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
      0
    );

    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const itemsSummary = items
      .map((i) => `${i.name} (${i.size || "100ml"}) × ${i.quantity || 1}`)
      .join(", ");

    // 1. Save / Update Customer in users.json immediately (paymentStatus: Pending until Stripe confirms)
    const users = await readJson(USERS_FILE, []);
    const emailLower = customer.email.trim().toLowerCase();
    const existingIdx = users.findIndex(
      (u) => (u.email || "").toLowerCase() === emailLower
    );
    const nameParts = String(customer.name || "Guest Customer").trim().split(/\s+/);
    const firstName = nameParts[0] || "Guest";
    const lastName = nameParts.slice(1).join(" ") || "";

    if (existingIdx > -1) {
      users[existingIdx] = {
        ...users[existingIdx],
        firstName: firstName || users[existingIdx].firstName,
        lastName: lastName || users[existingIdx].lastName,
        phone: customer.phone,
        country: customer.country,
        city: customer.city,
        fullAddress: customer.address,
        lastOrderId: orderId,
        paymentStatus: "Pending",
      };
    } else {
      users.unshift({
        id: `CUST-${Math.floor(100 + Math.random() * 899)}`,
        firstName,
        lastName,
        email: emailLower,
        countryCode: "",
        phone: customer.phone,
        country: customer.country,
        city: customer.city,
        zipCode: "00000",
        fullAddress: customer.address,
        ordersCount: 0,
        totalSpent: 0,
        lastOrderId: orderId,
        paymentStatus: "Pending",
      });
    }
    await writeJson(USERS_FILE, users);

    // 2. Save Order in orders.json as Pending (stock is decremented only when Paid)
    const orders = await readJson(ORDERS_FILE, []);
    const newOrder = {
      id: orderId,
      customer: customer.name || emailLower,
      email: emailLower,
      phone: customer.phone,
      country: customer.country,
      city: customer.city,
      address: customer.address,
      items: itemsSummary,
      rawItems: items.map((i) => ({ id: i.id, quantity: Number(i.quantity) || 1 })),
      stockUpdated: false,
      total,
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      payment: "Stripe (Pending)",
      paymentStatus: "Pending",
      status: "Pending",
    };
    orders.unshift(newOrder);
    await writeJson(ORDERS_FILE, orders);

    // 3. Create Stripe Checkout Session using test secret key
    const stripeKey =
      process.env.STRIPE_SECRET_KEY;
    const stripe = new Stripe(stripeKey);

    const origin =
      req.headers.get("origin") ||
      `http://${req.headers.get("host") || "localhost:3000"}`;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: emailLower,
      metadata: { orderId },
      line_items: items.map((item) => ({
        price_data: {
          currency: "aed",
          product_data: {
            name: `${item.name} (${item.size || "100ml"})`,
          },
          unit_amount: Math.round((Number(item.price) || 1) * 100),
        },
        quantity: Number(item.quantity) || 1,
      })),
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&orderId=${encodeURIComponent(orderId)}`,
      cancel_url: `${origin}/checkout?cancelled=true&orderId=${encodeURIComponent(orderId)}`,
    });

    return NextResponse.json({ orderId, url: session.url });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Checkout failed" },
      { status: 500 }
    );
  }
}

export async function PATCH(req) {
  try {
    const body = await req.json();
    const { action, orderId, sessionId } = body;

    if (action === "cancel" && orderId) {
      const orders = await readJson(ORDERS_FILE, []);
      let targetEmail = "";
      const updatedOrders = orders.map((o) => {
        if (o.id === orderId && o.paymentStatus !== "Paid") {
          targetEmail = o.email || "";
          return {
            ...o,
            payment: "Stripe (Cancelled)",
            paymentStatus: "Cancelled",
            status: "Cancelled",
          };
        }
        return o;
      });
      await writeJson(ORDERS_FILE, updatedOrders);

      const users = await readJson(USERS_FILE, []);
      const updatedUsers = users.map((u) => {
        if (
          u.lastOrderId === orderId ||
          (targetEmail && (u.email || "").toLowerCase() === targetEmail.toLowerCase())
        ) {
          return { ...u, paymentStatus: "Cancelled" };
        }
        return u;
      });
      await writeJson(USERS_FILE, updatedUsers);

      return NextResponse.json({ ok: true, status: "Cancelled" });
    }

    if (action === "verify" && (sessionId || orderId)) {
      const stripeKey =
        process.env.STRIPE_SECRET_KEY;
      const stripe = new Stripe(stripeKey);

      let isPaid = false;
      let resolvedOrderId = orderId;
      if (sessionId) {
        const session = await stripe.checkout.sessions.retrieve(sessionId);
        isPaid = session.payment_status === "paid";
        if (!resolvedOrderId && session.metadata?.orderId) {
          resolvedOrderId = session.metadata.orderId;
        }
      }

      if (!isPaid || !resolvedOrderId) {
        return NextResponse.json({ ok: false, paid: false });
      }

      const orders = await readJson(ORDERS_FILE, []);
      let matchedOrder = null;
      let shouldUpdateStockAndCustomer = false;

      const updatedOrders = orders.map((o) => {
        if (o.id === resolvedOrderId) {
          if (!o.stockUpdated) shouldUpdateStockAndCustomer = true;
          matchedOrder = {
            ...o,
            payment: "Stripe (Paid)",
            paymentStatus: "Paid",
            status: o.status === "Pending" || o.status === "Cancelled" ? "Processing" : o.status,
            stockUpdated: true,
          };
          return matchedOrder;
        }
        return o;
      });
      await writeJson(ORDERS_FILE, updatedOrders);

      if (matchedOrder && shouldUpdateStockAndCustomer) {
        // Update product stock & soldQty once
        const rawItems = Array.isArray(matchedOrder.rawItems) ? matchedOrder.rawItems : [];
        if (rawItems.length > 0) {
          const products = await readJson(PRODUCTS_FILE, []);
          const updatedProducts = products.map((p) => {
            const bought = rawItems
              .filter((i) => i.id === p.id)
              .reduce((s, i) => s + (Number(i.quantity) || 1), 0);
            if (!bought) return p;
            return {
              ...p,
              soldQty: (Number(p.soldQty) || 0) + bought,
              stock: Math.max(0, (Number(p.stock) || 50) - bought),
            };
          });
          await writeJson(PRODUCTS_FILE, updatedProducts);
        }

        // Update customer ordersCount, totalSpent, and paymentStatus
        const users = await readJson(USERS_FILE, []);
        const updatedUsers = users.map((u) => {
          if (
            u.lastOrderId === resolvedOrderId ||
            (matchedOrder.email &&
              (u.email || "").toLowerCase() === matchedOrder.email.toLowerCase())
          ) {
            return {
              ...u,
              ordersCount: (Number(u.ordersCount) || 0) + 1,
              totalSpent: (Number(u.totalSpent) || 0) + (Number(matchedOrder.total) || 0),
              paymentStatus: "Paid",
            };
          }
          return u;
        });
        await writeJson(USERS_FILE, updatedUsers);
      }

      return NextResponse.json({ ok: true, paid: true, order: matchedOrder });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update payment status" },
      { status: 500 }
    );
  }
}
