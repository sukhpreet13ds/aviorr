// Static catalog removed — products are now loaded dynamically from the PHP/JSON backend.
export const PRODUCTS_CATALOG = [];

export function formatINR(amount, lang = "EN") {
  const num = Number(amount) || 0;
  if (lang === "AR") {
    return `${num.toLocaleString("en-AE")}.00 د.إ`;
  }
  return `AED ${num.toLocaleString("en-AE")}.00`;
}

export function getLocalizedProduct(product, lang = "EN") {
  if (!product || lang !== "AR") return product;
  return {
    ...product,
    name: product.nameAr || product.name,
    notes: product.notesAr || product.notes,
    discountLabel: product.discountLabelAr || product.discountLabel,
    description: product.descriptionAr || product.description,
    specs: product.specsAr || product.specs,
  };
}
