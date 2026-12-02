import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/ProductDetailView";
import { PageLoader } from "@/components/PageLoader";
import { readDataJson } from "@/lib/storage";

async function readBackendProducts() {
  const parsed = await readDataJson("products.json", []);
  return Array.isArray(parsed) ? parsed : [];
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
    <Suspense fallback={<PageLoader />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
