const PHP_BASE = process.env.NEXT_PUBLIC_PHP_API_URL || "";

export function getEndpoint(name) {
  if (PHP_BASE) {
    return `${PHP_BASE.replace(/\/$/, "")}/${name}.php`;
  }
  return `/api/${name}`;
}

async function safeJson(res) {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { error: text.slice(0, 200) };
  }
}

export async function fetchProducts(slug = "") {
  const base = getEndpoint("products");
  const url = slug ? `${base}?slug=${encodeURIComponent(slug)}` : base;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return slug ? null : [];
  const data = await safeJson(res);
  return slug ? data.product || null : data.products || [];
}

export async function createProduct(formData) {
  const res = await fetch(getEndpoint("products"), {
    method: "POST",
    body: formData,
  });
  const data = await safeJson(res);
  if (!res.ok) throw new Error(data.error || "Failed to save product");
  return data.product;
}

export async function updateProduct(payload) {
  const isFormData = typeof FormData !== "undefined" && payload instanceof FormData;
  const res = await fetch(getEndpoint("products"), {
    method: "PATCH",
    ...(isFormData
      ? { body: payload }
      : {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }),
  });
  const data = await safeJson(res);
  if (!res.ok) throw new Error(data.error || "Failed to update product");
  return data.product;
}

export async function deleteProduct(id) {
  const base = getEndpoint("products");
  const res = await fetch(`${base}?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  return res.ok;
}

export async function fetchCategories() {
  const res = await fetch(getEndpoint("categories"), { cache: "no-store" });
  if (!res.ok) return ["Car Diffusers", "Fragrances"];
  const data = await safeJson(res);
  return data.categories || ["Car Diffusers", "Fragrances"];
}

export async function fetchCategoryDetails() {
  const res = await fetch(getEndpoint("categories"), { cache: "no-store" });
  if (!res.ok) {
    return [
      { name: "Car Diffusers", image: "/assets/product1.png" },
      { name: "Fragrances", image: "/assets/product2.png" },
    ];
  }
  const data = await safeJson(res);
  return (
    data.categoryDetails ||
    (data.categories || ["Car Diffusers", "Fragrances"]).map((name) => ({
      name,
      image: "/assets/productnew.jpg",
    }))
  );
}

export async function addCategory(payload) {
  const isFormData = typeof FormData !== "undefined" && payload instanceof FormData;
  const res = await fetch(getEndpoint("categories"), {
    method: "POST",
    ...(isFormData
      ? { body: payload }
      : {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: payload }),
        }),
  });
  const data = await safeJson(res);
  return data.categoryDetails || data.categories || [];
}

export async function authRequest(payload) {
  const res = await fetch(getEndpoint("auth"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!res.ok) throw new Error(data.error || "Authentication failed");
  return data;
}
