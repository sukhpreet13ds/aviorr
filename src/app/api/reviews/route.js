import { NextResponse } from "next/server";
import { readDataJson, writeDataJson } from "@/lib/storage";

export async function POST(req) {
  try {
    const body = await req.json();
    const productId = String(body.productId || "").trim();
    const userName = String(body.userName || "Customer").trim();
    const userEmail = String(body.userEmail || "").trim().toLowerCase();
    const stars = Math.max(1, Math.min(5, Number(body.stars) || 0));
    const message = String(body.message || "").trim();

    if (!productId || !stars || !userEmail) {
      return NextResponse.json(
        { error: "Product ID, logged-in user, and star rating (1-5) are required." },
        { status: 400 }
      );
    }

    const products = await readDataJson("products.json", []);
    let updatedProduct = null;

    const next = (Array.isArray(products) ? products : []).map((p) => {
      if (p.id !== productId) return p;
      const existingReviews = Array.isArray(p.reviews) ? p.reviews : [];
      const newReview = {
        id: `REV-${Date.now()}`,
        userName,
        userEmail,
        stars,
        message,
        date: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };
      const reviews = [newReview, ...existingReviews];
      const avg =
        reviews.reduce((sum, r) => sum + (Number(r.stars) || 0), 0) /
        reviews.length;
      updatedProduct = {
        ...p,
        reviews,
        reviewCount: reviews.length,
        rating: avg.toFixed(1),
      };
      return updatedProduct;
    });

    if (!updatedProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await writeDataJson("products.json", next);
    return NextResponse.json({ ok: true, product: updatedProduct }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to submit rating" },
      { status: 500 }
    );
  }
}
