import { NextResponse } from "next/server";
import { readDataJson, saveUploadedImage, writeDataJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/adminAuth";

const DEFAULT_CAT_DETAILS = [
  { name: "Car Diffusers", image: "/assets/product1.png" },
  { name: "Fragrances", image: "/assets/product2.png" },
];

function normalizeCategories(raw) {
  if (!Array.isArray(raw) || raw.length === 0) return DEFAULT_CAT_DETAILS;
  return raw
    .map((item) => {
      if (typeof item === "string") {
        const found = DEFAULT_CAT_DETAILS.find(
          (d) => d.name.toLowerCase() === item.toLowerCase()
        );
        return { name: item, image: found?.image || "/assets/productnew.jpg" };
      }
      if (item && typeof item === "object" && item.name) {
        return {
          name: String(item.name).trim(),
          image: String(item.image || "/assets/productnew.jpg").trim(),
        };
      }
      return null;
    })
    .filter(Boolean);
}

async function readCats() {
  const parsed = await readDataJson("categories.json", DEFAULT_CAT_DETAILS);
  return normalizeCategories(parsed);
}

export async function GET() {
  const categoryDetails = await readCats();
  const categories = categoryDetails.map((c) => c.name);
  return NextResponse.json({ categories, categoryDetails });
}

export async function POST(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const contentType = req.headers.get("content-type") || "";
    let name = "";
    let image = "/assets/productnew.jpg";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      name = String(formData.get("name") || "").trim();
      const uploaded = await saveUploadedImage(formData.get("image"));
      const url = String(formData.get("imageUrl") || "").trim();
      if (uploaded) image = uploaded;
      else if (url) image = url;
    } else {
      const body = await req.json();
      name = String(body.name || "").trim();
      if (body.image) image = String(body.image).trim();
    }

    if (!name) {
      return NextResponse.json({ error: "Category name required" }, { status: 400 });
    }

    const categoryDetails = await readCats();
    if (!categoryDetails.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
      categoryDetails.push({ name, image });
      await writeDataJson("categories.json", categoryDetails);
    }

    return NextResponse.json(
      {
        categories: categoryDetails.map((c) => c.name),
        categoryDetails,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to add category" },
      { status: 500 }
    );
  }
}

export async function PATCH(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const contentType = req.headers.get("content-type") || "";
    let name = "";
    let image = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      name = String(formData.get("name") || "").trim();
      const uploaded = await saveUploadedImage(formData.get("image"));
      const url = String(formData.get("imageUrl") || "").trim();
      image = uploaded || url;
    } else {
      const body = await req.json();
      name = String(body.name || "").trim();
      image = String(body.image || "").trim();
    }

    if (!name || !image) {
      return NextResponse.json(
        { error: "Category name and image are required" },
        { status: 400 }
      );
    }

    const categoryDetails = await readCats();
    const updated = categoryDetails.map((c) =>
      c.name.toLowerCase() === name.toLowerCase() ? { ...c, image } : c
    );
    await writeDataJson("categories.json", updated);

    return NextResponse.json({
      categories: updated.map((c) => c.name),
      categoryDetails: updated,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update category" },
      { status: 500 }
    );
  }
}
