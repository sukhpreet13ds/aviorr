import { NextResponse } from "next/server";
import { translateEnToAr } from "@/lib/translateAr";

export async function POST(req) {
  try {
    const body = await req.json();
    const text = String(body?.text || "").trim();
    if (!text) {
      return NextResponse.json({ textAr: "" });
    }
    const textAr = await translateEnToAr(text);
    return NextResponse.json({ textAr: textAr || text });
  } catch {
    return NextResponse.json({ textAr: "" });
  }
}
