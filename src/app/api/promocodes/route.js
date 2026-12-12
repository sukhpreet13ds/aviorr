import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import {
  evaluatePromocode,
  isPromocodeEnabled,
  readPromocodes,
  setPromocodeEnabled,
  writePromocodes,
} from "@/lib/promocodes";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  if (searchParams.get("public") === "1") {
    const enabled = await isPromocodeEnabled();
    return NextResponse.json({ enabled });
  }

  const denied = requireAdmin(req);
  if (denied) return denied;

  const [promocodes, enabled] = await Promise.all([
    readPromocodes(),
    isPromocodeEnabled(),
  ]);
  return NextResponse.json({ promocodes, enabled });
}

export async function POST(req) {
  try {
    const body = await req.json();

    if (body.action === "verify") {
      const result = await evaluatePromocode({
        code: body.code,
        items: body.items,
      });
      if (!result.valid) {
        return NextResponse.json(
          { valid: false, error: result.error },
          { status: 400 }
        );
      }
      return NextResponse.json(result);
    }

    const denied = requireAdmin(req);
    if (denied) return denied;

    const code = String(body.code || "").trim().toUpperCase().replace(/\s+/g, "");
    const scope = body.scope === "selected" ? "selected" : "all";
    const productIds = Array.isArray(body.productIds) ? body.productIds.map(String) : [];
    const discountType =
      body.discountType === "fixed_price" ? "fixed_price" : "percent";
    const discountValue = Number(body.discountValue);
    const maxUses = Math.max(0, parseInt(String(body.maxUses || "0"), 10) || 0);

    if (!code) {
      return NextResponse.json({ error: "Promocode is required." }, { status: 400 });
    }
    if (scope === "selected" && productIds.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one product." },
        { status: 400 }
      );
    }
    if (!Number.isFinite(discountValue) || discountValue <= 0) {
      return NextResponse.json(
        { error: "Discount value must be greater than 0." },
        { status: 400 }
      );
    }
    if (discountType === "percent" && discountValue >= 100) {
      return NextResponse.json(
        { error: "Percentage discount must be between 1% and 99%." },
        { status: 400 }
      );
    }

    const existing = await readPromocodes();
    if (existing.some((p) => String(p.code || "").toUpperCase() === code)) {
      return NextResponse.json(
        { error: `Promocode ${code} already exists.` },
        { status: 409 }
      );
    }

    const newPromo = {
      id: `PROMO-${Math.floor(1000 + Math.random() * 9000)}`,
      code,
      scope,
      productIds: scope === "selected" ? productIds : [],
      discountType,
      discountValue,
      maxUses,
      usedCount: 0,
      usedBy: [],
      active: body.active !== false,
      createdAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    const next = [newPromo, ...existing];
    await writePromocodes(next);
    return NextResponse.json({ ok: true, promocode: newPromo }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Promocode request failed." },
      { status: 500 }
    );
  }
}

export async function PATCH(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const body = await req.json();

    if (body.action === "toggle_global") {
      const enabled = await setPromocodeEnabled(body.enabled);
      return NextResponse.json({ ok: true, enabled });
    }

    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "Promocode ID required." }, { status: 400 });
    }

    const list = await readPromocodes();
    let updated = null;
    const next = list.map((p) => {
      if (p.id === id) {
        updated = {
          ...p,
          ...(typeof body.active === "boolean" ? { active: body.active } : {}),
          ...(body.maxUses !== undefined
            ? { maxUses: Math.max(0, parseInt(String(body.maxUses), 10) || 0) }
            : {}),
          ...(body.discountValue !== undefined
            ? { discountValue: Number(body.discountValue) || p.discountValue }
            : {}),
        };
        return updated;
      }
      return p;
    });

    if (!updated) {
      return NextResponse.json({ error: "Promocode not found." }, { status: 404 });
    }

    await writePromocodes(next);
    return NextResponse.json({ ok: true, promocode: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update promocode." },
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
    return NextResponse.json({ error: "Promocode ID required." }, { status: 400 });
  }
  const list = await readPromocodes();
  await writePromocodes(list.filter((p) => p.id !== id));
  return NextResponse.json({ deleted: true });
}
