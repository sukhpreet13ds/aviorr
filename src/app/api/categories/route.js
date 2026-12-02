import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "php-backend", "data", "categories.json");
const DEFAULT_CATS = ["Car Diffusers", "Fragrances"];

async function readCats() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_CATS;
  } catch {
    return DEFAULT_CATS;
  }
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
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(categories, null, 2), "utf8");
  }
  return NextResponse.json({ categories }, { status: 201 });
}
