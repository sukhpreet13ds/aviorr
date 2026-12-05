"use client";

import { useEffect, useState } from "react";
import { FiPlus, FiTrash2, FiUpload } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";
import { addCategory, fetchCategoryDetails, fetchProducts } from "@/lib/api";

export default function AdminCategoriesPage() {
  const [categoryDetails, setCategoryDetails] = useState([
    { name: "Car Diffusers", image: "/assets/product1.png" },
    { name: "Fragrances", image: "/assets/product2.png" },
  ]);
  const [productRows, setProductRows] = useState([]);
  const [newCat, setNewCat] = useState("");
  const [newCatFile, setNewCatFile] = useState(null);
  const [activeFilter, setActiveFilter] = useState("ALL");

  useEffect(() => {
    fetchCategoryDetails().then(setCategoryDetails);
    fetchProducts().then(setProductRows);
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    const trimmed = newCat.trim();
    if (!trimmed) return;
    if (!categoryDetails.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      try {
        const fd = new FormData();
        fd.append("name", trimmed);
        if (newCatFile) fd.append("image", newCatFile);
        const updated = await addCategory(fd);
        if (Array.isArray(updated) && updated.length > 0) {
          setCategoryDetails(updated);
        }
      } catch {
        // keep current state
      }
    }
    setNewCat("");
    setNewCatFile(null);
  };

  const handleUpdateCategoryImage = async (catName, file) => {
    if (!file) return;
    const fd = new FormData();
    fd.append("name", catName);
    fd.append("image", file);
    try {
      const res = await fetch("/api/categories", { method: "PATCH", body: fd });
      const data = await res.json();
      if (Array.isArray(data.categoryDetails)) {
        setCategoryDetails(data.categoryDetails);
      }
    } catch {
      // ignore
    }
  };

  const visibleProducts =
    activeFilter === "ALL"
      ? productRows
      : productRows.filter((p) => p.category === activeFilter);

  return (
    <AdminShell title="Categories">
      <div className="admin-table-card">
        <div className="admin-list-toolbar">
          <div className="admin-status-tabs" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`admin-status-tab ${activeFilter === "ALL" ? "is-active" : ""}`}
              onClick={() => setActiveFilter("ALL")}
            >
              All ({productRows.length})
            </button>
            {categoryDetails.map((cat) => (
              <div key={cat.name} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <button
                  type="button"
                  className={`admin-status-tab ${activeFilter === cat.name ? "is-active" : ""}`}
                  onClick={() => setActiveFilter(cat.name)}
                  style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                >
                  <img
                    src={cat.image || "/assets/productnew.jpg"}
                    alt={cat.name}
                    style={{ width: 22, height: 22, borderRadius: 4, objectFit: "cover" }}
                  />
                  <span>
                    {cat.name} ({productRows.filter((p) => p.category === cat.name).length})
                  </span>
                </button>
                <label
                  title={`Upload image for ${cat.name}`}
                  className="admin-icon-btn"
                  style={{ cursor: "pointer" }}
                >
                  <FiUpload size={13} />
                  <input
                    type="file"
                    accept="image/*,.webp"
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUpdateCategoryImage(cat.name, f);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddCategory} className="admin-toolbar-right">
            <input
              type="text"
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              placeholder="New category name..."
              className="admin-filter-select"
            />
            <label className="admin-file-drop" style={{ padding: "7px 10px", fontSize: 12 }}>
              <FiUpload size={13} />
              <span>{newCatFile ? newCatFile.name : "Image"}</span>
              <input
                type="file"
                accept="image/*,.webp"
                onChange={(e) => setNewCatFile(e.target.files?.[0] || null)}
              />
            </label>
            <button type="submit" className="admin-primary-btn">
              <FiPlus size={15} />
              <span>Add Category</span>
            </button>
          </form>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Product ID</th>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleProducts.map((item, idx) => (
                <tr key={item.id}>
                  <td>{idx + 1}</td>
                  <td>{item.id.toUpperCase()}</td>
                  <td>
                    <img src={item.image} alt={item.name} className="admin-table-thumb" />
                  </td>
                  <td>
                    <strong>{item.name}</strong>
                  </td>
                  <td>
                    <span className="admin-status-pill is-active">{item.category}</span>
                  </td>
                  <td>{formatINR(item.price)}</td>
                  <td>
                    <button
                      type="button"
                      className="admin-icon-btn is-danger"
                      aria-label="Remove"
                      onClick={() => {}}
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
