// Static catalog removed — products are now loaded dynamically from the PHP/JSON backend.
export const PRODUCTS_CATALOG = [];

export function formatINR(amount, lang = "EN") {
  const num = Number(amount) || 0;
  if (lang === "AR") {
    return `${num.toLocaleString("en-AE")}.00 د.إ`;
  }
  return `AED ${num.toLocaleString("en-AE")}.00`;
}

const EXACT_AR_MAP = {
  "car diffusers": "معطرات السيارات",
  "car diffuser": "معطر سيارة",
  fragrances: "العطور",
  fragrance: "عطر",
  "smart car diffuser": "معطر سيارة ذكي",
  "aroma oil refill": "عبوة زيت عطري",
  "made in dubai": "صُنع في دبي",
  brand: "العلامة التجارية",
  type: "النوع",
  volume: "الحجم",
  origin: "المنشأ",
  "suitable for": "مناسب لـ",
  model: "الموديل",
  colour: "اللون",
  color: "اللون",
  dimensions: "الأبعاد",
  weight: "الوزن",
  "power & input": "الطاقة والمدخل",
  "oil capacity": "سعة الزيت",
  coverage: "نطاق التغطية",
  "connectivity & app": "الاتصال والتطبيق",
  "included fragrance": "العطر المرفق",
  warranty: "الضمان",
  "fragrance family": "عائلة العطر",
  "scent family": "عائلة العطر",
  black: "أسود",
  white: "أبيض",
  silver: "فضي",
  "12 months": "12 شهراً",
  "bluetooth · scent lab": "بلوتوث · Scent Lab",
  "5w · type-c, 5v": "5 واط · Type-C، 5 فولت",
  "compatible aviorr scent diffusers": "معطرات Aviorr المتوافقة",
  allday: "طوال اليوم",
  unisex: "للجنسين",
  oriental: "شرقي",
  woody: "خشبي",
  floral: "زهري",
  amber: "عنبر",
  fresh: "منعش",
  leather: "جلدي",
  musk: "مسك",
  citrus: "حمضي",
  aviorr: "Aviorr",
};

function translateExactOrStructured(text) {
  if (!text || typeof text !== "string") return text;
  const trimmed = text.trim();
  const key = trimmed.toLowerCase();
  if (EXACT_AR_MAP[key]) return EXACT_AR_MAP[key];

  // Handle pipe-separated metadata like "CAR DIFFUSERS | ALLDAY | UNISEX"
  if (trimmed.includes("|")) {
    return trimmed
      .split("|")
      .map((part) => {
        const p = part.trim();
        return EXACT_AR_MAP[p.toLowerCase()] || p.replace(/\bAVIORR\b/gi, "Aviorr");
      })
      .join(" | ");
  }

  // Handle discount badges like "20% OFF"
  const pctMatch = trimmed.match(/^(\d+%)\s*OFF$/i);
  if (pctMatch) return `خصم ${pctMatch[1]}`;

  return trimmed.replace(/\bAVIORR\b/gi, "Aviorr");
}

export function getLocalizedProduct(product, lang = "EN") {
  if (!product || lang !== "AR") return product;
  return {
    ...product,
    name: product.nameAr || translateExactOrStructured(product.name),
    category: product.categoryAr || translateExactOrStructured(product.category),
    notes: product.notesAr || translateExactOrStructured(product.notes),
    discountLabel:
      product.discountLabelAr || translateExactOrStructured(product.discountLabel),
    offerLine: product.offerLineAr || translateExactOrStructured(product.offerLine),
    description: product.descriptionAr || product.description,
    bullets: product.bulletsAr || product.bullets,
    scentNotes: product.scentNotesAr || product.scentNotes,
    specs:
      product.specsAr ||
      (Array.isArray(product.specs)
        ? product.specs.map((s) => ({
            ...s,
            label: translateExactOrStructured(s.label),
            value: translateExactOrStructured(s.value),
          }))
        : product.specs),
  };
}
