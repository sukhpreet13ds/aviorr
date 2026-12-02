import { NextResponse } from "next/server";
import { readDataJson, writeDataJson } from "@/lib/storage";

const DEFAULT_CATS = ["Car Diffusers", "Fragrances"];

async function readCats() {
  const parsed = await readDataJson("categories.json", DEFAULT_CATS);
  return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_CATS;
}

export async function GET() {
  const categories = await readCats();
  return NextResponse.json({ categories });
}

export async function POST(req) {
  const body = await req.json();
  const name = String(body.name || "").trim();
  if (!name) {
    return NextResponse.json({ error: "Category name required" }, { status: 400 });
  }
  const categories = await readCats();
  if (!categories.includes(name)) {
    categories.push(name);
    await writeDataJson("categories.json", categories);
  }
  return NextResponse.json({ categories }, { status: 201 });
}
