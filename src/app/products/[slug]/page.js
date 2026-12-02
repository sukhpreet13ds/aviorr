import { Suspense } from "react";
import fs from "fs/promises";
import path from "path";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/ProductDetailView";

async function readBackendProducts() {
  try {
    const filePath = path.join(process.cwd(), "php-backend", "data", "products.json");
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function ProductDetails({ params }) {
  const { slug } = await params;
  const allProducts = await readBackendProducts();
  const product = allProducts.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} allProducts={allProducts} />;
}

export default function ProductSlugPage({ params }) {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#fff" }} />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
