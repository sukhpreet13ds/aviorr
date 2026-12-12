import { readDataJson, writeDataJson } from "@/lib/storage";

const PROMOCODES_FILE = "promocodes.json";
const SETTINGS_FILE = "website_settings.json";

export async function readPromocodes() {
  const parsed = await readDataJson(PROMOCODES_FILE, []);
  return Array.isArray(parsed) ? parsed : [];
}

export async function writePromocodes(list) {
  await writeDataJson(PROMOCODES_FILE, list);
}

export async function isPromocodeEnabled() {
  const settings = await readDataJson(SETTINGS_FILE, {});
  if (settings && !Array.isArray(settings) && typeof settings.promocodeEnabled === "boolean") {
    return settings.promocodeEnabled;
  }
  return true;
}

export async function setPromocodeEnabled(enabled) {
  const existing = await readDataJson(SETTINGS_FILE, {});
  const next = {
    ...(existing && !Array.isArray(existing) ? existing : {}),
    promocodeEnabled: Boolean(enabled),
  };
  await writeDataJson(SETTINGS_FILE, next);
  return next.promocodeEnabled;
}

export async function evaluatePromocode({ code, items }) {
  const enabled = await isPromocodeEnabled();
  if (!enabled) {
    return { valid: false, error: "Promocodes are currently disabled." };
  }

  const normalizedCode = String(code || "").trim().toUpperCase();
  if (!normalizedCode) {
    return { valid: false, error: "Please enter a promocode." };
  }

  const promocodes = await readPromocodes();
  const promo = promocodes.find(
    (p) => String(p.code || "").trim().toUpperCase() === normalizedCode
  );
  if (!promo) {
    return { valid: false, error: "Invalid promocode." };
  }
  if (promo.active === false) {
    return { valid: false, error: "This promocode is currently inactive." };
  }

  const maxUses = Number(promo.maxUses) || 0;
  const usedCount = Number(promo.usedCount) || 0;
  if (maxUses > 0 && usedCount >= maxUses) {
    return {
      valid: false,
      error: `This promocode was limited to the first ${maxUses} customer(s) and is no longer valid.`,
    };
  }

  const lineItems = Array.isArray(items) ? items : [];
  if (lineItems.length === 0) {
    return { valid: false, error: "No items found to apply promocode." };
  }

  const eligibleSet = new Set(
    Array.isArray(promo.productIds) ? promo.productIds.map(String) : []
  );

  let subtotal = 0;
  let totalDiscount = 0;

  const adjustedItems = lineItems.map((item) => {
    const qty = Math.max(1, Number(item.quantity) || 1);
    const unitPrice = Math.max(0, Number(item.price) || 0);
    subtotal += unitPrice * qty;

    const isEligible =
      promo.scope === "all" || eligibleSet.has(String(item.id || ""));

    let unitDiscount = 0;
    if (isEligible && unitPrice > 0) {
      if (promo.discountType === "fixed_price") {
        const promoPrice = Math.max(0, Number(promo.discountValue) || 0);
        unitDiscount = unitPrice > promoPrice ? +(unitPrice - promoPrice).toFixed(2) : 0;
      } else {
        const pct = Math.min(99, Math.max(1, Number(promo.discountValue) || 0));
        unitDiscount = +((unitPrice * pct) / 100).toFixed(2);
      }
    }

    totalDiscount += unitDiscount * qty;
    const discountedUnitPrice = Math.max(0.5, +(unitPrice - unitDiscount).toFixed(2));

    return {
      ...item,
      originalUnitPrice: unitPrice,
      unitDiscount,
      price: discountedUnitPrice,
    };
  });

  subtotal = +subtotal.toFixed(2);
  totalDiscount = +totalDiscount.toFixed(2);

  if (totalDiscount <= 0) {
    return {
      valid: false,
      error: "This promocode is not applicable to the selected product(s).",
    };
  }

  const discountedTotal = Math.max(1, +(subtotal - totalDiscount).toFixed(2));
  const actualDiscount = +(subtotal - discountedTotal).toFixed(2);

  return {
    valid: true,
    code: promo.code,
    discountType: promo.discountType,
    discountValue: Number(promo.discountValue) || 0,
    subtotal,
    discountAmount: actualDiscount,
    discountedTotal,
    adjustedItems,
    remainingUses: maxUses > 0 ? Math.max(0, maxUses - usedCount) : null,
  };
}

export async function recordPromocodeUsage({
  code,
  email,
  customerName,
  orderId,
  discountAmount,
}) {
  const normalizedCode = String(code || "").trim().toUpperCase();
  if (!normalizedCode) return null;

  const promocodes = await readPromocodes();
  let updatedPromo = null;

  const next = promocodes.map((p) => {
    if (String(p.code || "").trim().toUpperCase() !== normalizedCode) {
      return p;
    }
    const usedBy = Array.isArray(p.usedBy) ? p.usedBy : [];
    // Prevent double-counting the same order
    if (orderId && usedBy.some((u) => u.orderId === orderId)) {
      updatedPromo = p;
      return p;
    }
    updatedPromo = {
      ...p,
      usedCount: (Number(p.usedCount) || 0) + 1,
      usedBy: [
        {
          orderId: orderId || "—",
          email: String(email || "").trim().toLowerCase(),
          customerName: customerName || "Customer",
          discountAmount: Number(discountAmount || 0),
          usedAt: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        },
        ...usedBy,
      ],
    };
    return updatedPromo;
  });

  if (updatedPromo) {
    await writePromocodes(next);
  }
  return updatedPromo;
}
