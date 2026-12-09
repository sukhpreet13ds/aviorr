import { NextResponse } from "next/server";
import { readDataJson, saveUploadedImage, writeDataJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/adminAuth";
import { buildProductArabicFields } from "@/lib/translateAr";

async function readProducts() {
  const parsed = await readDataJson("products.json", []);
  return Array.isArray(parsed) ? parsed : [];
}

async function writeProducts(list) {
  await writeDataJson("products.json", list);
}

async function saveUploadedFile(file) {
  return saveUploadedImage(file);
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  const products = await readProducts();

  if (slug) {
    const found = products.find((p) => p.slug === slug);
    if (!found) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ product: found });
  }

  return NextResponse.json({ products });
}

export async function POST(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const formData = await req.formData();
    const title = String(formData.get("name") || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Product title is required" }, { status: 400 });
    }

    const products = await readProducts();
    const id = `av${String(Date.now()).slice(-4)}${Math.floor(10 + Math.random() * 89)}`;
    const slugBase = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const slug = `${slugBase}-${id}`;

    let mainImage = String(formData.get("imageUrl") || "").trim();
    const uploadedMain = await saveUploadedFile(formData.get("mainImage"));
    if (uploadedMain) mainImage = uploadedMain;
    if (!mainImage) mainImage = "/assets/productnew.jpg";

    const gallery = [mainImage];
    const miniFiles = formData.getAll("miniImages");
    for (const mf of miniFiles) {
      const saved = await saveUploadedFile(mf);
      if (saved) gallery.push(saved);
    }

    let miniUrls = [];
    try {
      miniUrls = JSON.parse(String(formData.get("miniImageUrls") || "[]"));
    } catch {
      miniUrls = [];
    }
    for (const u of miniUrls) {
      const trimmed = String(u || "").trim();
      if (trimmed) gallery.push(trimmed);
    }

    const price = parseFloat(String(formData.get("price") || "0")) || 0;
    const originalPrice =
      parseFloat(String(formData.get("originalPrice") || price)) || price;
    const pct =
      originalPrice > 0 && originalPrice > price
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0;
    const offerLine = String(formData.get("offerLine") || "").trim();
    const category = String(formData.get("category") || "Car Diffusers");

    let sizes = [];
    let bullets = [];
    let specs = [];
    let scentNotes = null;
    try {
      sizes = JSON.parse(String(formData.get("sizes") || "[]"));
      bullets = JSON.parse(String(formData.get("bullets") || "[]"));
      specs = JSON.parse(String(formData.get("specs") || "[]"));
      if (formData.has("scentNotes")) {
        scentNotes = JSON.parse(String(formData.get("scentNotes") || "null"));
      }
    } catch {
      // ignore parse errors
    }

    const newProduct = {
      id,
      slug,
      name: title.toUpperCase(),
      category,
      notes: category.toLowerCase() === "car diffusers" ? "CAR DIFFUSER" : `${category.toUpperCase()} | ALLDAY | UNISEX`,
      rating: "0",
      reviewCount: 0,
      price,
      originalPrice,
      discountLabel: pct > 0 ? `${pct}% OFF` : offerLine,
      offerLine,
      image: mainImage,
      gallery: Array.from(new Set(gallery)),
      sizes,
      ...(scentNotes ? { scentNotes } : {}),
      description: String(formData.get("description") || ""),
      bullets,
      specs,
      stock: parseInt(String(formData.get("stock") || "50"), 10) || 50,
      soldQty: 0,
      enableReview: formData.get("enableReview") !== "false",
      isFeatured: formData.get("isFeatured") === "true",
      isPopular: formData.get("isPopular") === "true",
      showInMegaMenu: formData.get("showInMegaMenu") === "true",
      showInEightFragrances:
        category === "Fragrances"
          ? formData.get("showInEightFragrances") !== "false"
          : false,
      status: String(formData.get("status") || "Active"),
      reviews: [],
    };

    const arFields = await buildProductArabicFields(newProduct);
    Object.assign(newProduct, arFields);

    const updated = [newProduct, ...products];
    await writeProducts(updated);
    return NextResponse.json({ product: newProduct }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to create product" },
      { status: 500 }
    );
  }
}

export async function PATCH(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const contentType = req.headers.get("content-type") || "";
    const isMultipart = contentType.includes("multipart/form-data");

  if (isMultipart) {
    const formData = await req.formData();
    const id = String(formData.get("id") || "");
    if (!id) {
      return NextResponse.json({ error: "Product ID required" }, { status: 400 });
    }

    const products = await readProducts();
    const existing = products.find((p) => p.id === id);
    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    let mainImage = String(formData.get("imageUrl") || existing.image || "").trim();
    const uploadedMain = await saveUploadedFile(formData.get("mainImage"));
    if (uploadedMain) mainImage = uploadedMain;

    let miniUrls = [];
    try {
      miniUrls = JSON.parse(String(formData.get("miniImageUrls") || "[]"));
    } catch {
      miniUrls = [];
    }
    const gallery = [mainImage, ...miniUrls];
    const miniFiles = formData.getAll("miniImages");
    for (const mf of miniFiles) {
      const saved = await saveUploadedFile(mf);
      if (saved) gallery.push(saved);
    }

    const price = parseFloat(String(formData.get("price") ?? existing.price)) || 0;
    const originalPrice =
      parseFloat(String(formData.get("originalPrice") ?? existing.originalPrice)) || price;
    const pct =
      originalPrice > 0 && originalPrice > price
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0;
    const offerLine = String(formData.get("offerLine") ?? existing.offerLine ?? "").trim();
    const category = String(formData.get("category") ?? existing.category ?? "Car Diffusers");

    let sizes = existing.sizes || [];
    let bullets = existing.bullets || [];
    let specs = existing.specs || [];
    let scentNotes = existing.scentNotes || null;
    try {
      if (formData.has("sizes")) sizes = JSON.parse(String(formData.get("sizes")));
      if (formData.has("bullets")) bullets = JSON.parse(String(formData.get("bullets")));
      if (formData.has("specs")) specs = JSON.parse(String(formData.get("specs")));
      if (formData.has("scentNotes")) {
        scentNotes = JSON.parse(String(formData.get("scentNotes") || "null"));
      }
    } catch {
      // keep existing
    }

    const updatedItem = {
      ...existing,
      name: String(formData.get("name") || existing.name).toUpperCase(),
      category,
      notes: category.toLowerCase() === "car diffusers" ? "CAR DIFFUSER" : `${category.toUpperCase()} | ALLDAY | UNISEX`,
      status: String(formData.get("status") ?? existing.status ?? "Active"),
      offerLine,
      price,
      originalPrice,
      discountLabel: pct > 0 ? `${pct}% OFF` : offerLine,
      description: String(formData.get("description") ?? existing.description ?? ""),
      rating: String(formData.get("rating") ?? existing.rating ?? "4.5"),
      enableReview: formData.get("enableReview") !== "false",
      isFeatured: formData.get("isFeatured") === "true",
      isPopular: formData.get("isPopular") === "true",
      showInMegaMenu: formData.get("showInMegaMenu") === "true",
      showInEightFragrances:
        category === "Fragrances"
          ? formData.get("showInEightFragrances") !== "false"
          : false,
      sizes,
      ...(scentNotes ? { scentNotes } : {}),
      bullets,
      specs,
      image: mainImage,
      gallery: Array.from(new Set(gallery.filter(Boolean))),
    };

    const arFields = await buildProductArabicFields(updatedItem);
    Object.assign(updatedItem, arFields);

    const next = products.map((p) => (p.id === id ? updatedItem : p));
    await writeProducts(next);
    return NextResponse.json({ product: updatedItem });
  }

  const body = await req.json();
  if (!body.id) {
    return NextResponse.json({ error: "Product ID required" }, { status: 400 });
  }
  const products = await readProducts();
  let updatedItem = null;
  const next = products.map((p) => {
    if (p.id === body.id) {
      updatedItem = { ...p, ...body };
      return updatedItem;
    }
    return p;
  });
  if (!updatedItem) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  await writeProducts(next);
  return NextResponse.json({ product: updatedItem });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update product" },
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
    return NextResponse.json({ error: "Product ID required" }, { status: 400 });
  }
  const products = await readProducts();
  await writeProducts(products.filter((p) => p.id !== id));
  return NextResponse.json({ deleted: true });
}
