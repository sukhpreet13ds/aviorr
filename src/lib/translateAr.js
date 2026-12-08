function normalizeBrand(text) {
  if (!text || typeof text !== "string") return text;
  return text
    .replace(/\bAVIORR\b/gi, "Aviorr")
    .replace(/أفيور|افييور|أفيوور|آفيور/g, "Aviorr");
}

export async function translateEnToAr(text) {
  const input = String(text || "").trim();
  if (!input) return "";
  // Keep brand placeholder intact during translation
  const protectedInput = input.replace(/\bAVIORR\b/gi, "AviorrBrandToken");
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=${encodeURIComponent(
      protectedInput
    )}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return "";
    const data = await res.json();
    const segments = Array.isArray(data?.[0]) ? data[0] : [];
    const translated = segments.map((s) => (Array.isArray(s) ? s[0] || "" : "")).join("");
    return normalizeBrand(translated.replace(/AviorrBrandToken/gi, "Aviorr")).trim();
  } catch {
    return "";
  }
}

export async function buildProductArabicFields(product) {
  if (!product) return {};
  const result = {};

  if (product.description) {
    const ar = await translateEnToAr(product.description);
    if (ar) result.descriptionAr = ar;
  }

  if (product.offerLine) {
    const ar = await translateEnToAr(product.offerLine);
    if (ar) result.offerLineAr = ar;
  }

  if (Array.isArray(product.bullets) && product.bullets.length > 0) {
    const translatedBullets = await Promise.all(
      product.bullets.map(async (b) => (await translateEnToAr(b)) || b)
    );
    result.bulletsAr = translatedBullets;
  }

  if (Array.isArray(product.specs) && product.specs.length > 0) {
    const translatedSpecs = await Promise.all(
      product.specs.map(async (s) => ({
        label: (await translateEnToAr(s.label)) || s.label,
        value: (await translateEnToAr(s.value)) || s.value,
      }))
    );
    result.specsAr = translatedSpecs;
  }

  if (product.scentNotes && typeof product.scentNotes === "object") {
    const [top, middle, base] = await Promise.all([
      product.scentNotes.top ? translateEnToAr(product.scentNotes.top) : "",
      product.scentNotes.middle ? translateEnToAr(product.scentNotes.middle) : "",
      product.scentNotes.base ? translateEnToAr(product.scentNotes.base) : "",
    ]);
    result.scentNotesAr = {
      top: top || product.scentNotes.top || "",
      middle: middle || product.scentNotes.middle || "",
      base: base || product.scentNotes.base || "",
    };
  }

  return result;
}
