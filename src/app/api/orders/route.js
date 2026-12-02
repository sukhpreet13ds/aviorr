import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const ORDERS_FILE = path.join(process.cwd(), "php-backend", "data", "orders.json");

async function readOrders() {
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET() {
  const orders = await readOrders();
  return NextResponse.json({ orders });
}

export async function PATCH(req) {
  const body = await req.json();
  const orders = await readOrders();
  const next = orders.map((o) =>
    o.id === body.id ? { ...o, status: body.status } : o
  );
  await fs.mkdir(path.dirname(ORDERS_FILE), { recursive: true });
  await fs.writeFile(ORDERS_FILE, JSON.stringify(next, null, 2), "utf8");
  return NextResponse.json({ updated: true });
}
