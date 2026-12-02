import { NextResponse } from "next/server";
import { readDataJson, writeDataJson } from "@/lib/storage";

async function readOrders() {
  const parsed = await readDataJson("orders.json", []);
  return Array.isArray(parsed) ? parsed : [];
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
  await writeDataJson("orders.json", next);
  return NextResponse.json({ updated: true });
}
