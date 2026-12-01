"use client";

import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { PRODUCTS_CATALOG, formatINR } from "@/data/products";

const INITIAL_CATEGORIES = ["Car Diffusers", "Fragrances"];

const PRODUCT_ROWS = PRODUCTS_CATALOG.map((p, idx) => ({
  ...p,
  category: idx < 2 ? "Car Diffusers" : "Fragrances",
}));

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [newCat, setNewCat] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");

  const handleAddCategory = (e) => {
    e.preventDefault();
    const trimmed = newCat.trim();
    if (!trimmed || categories.includes(trimmed)) return;
    setCategories((prev) => [...prev, trimmed]);
    setNewCat("");
  };

  const visibleProducts =
    activeFilter === "ALL"
      ? PRODUCT_ROWS
      : PRODUCT_ROWS.filter((p) => p.category === activeFilter);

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
              All ({PRODUCT_ROWS.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`admin-status-tab ${activeFilter === cat ? "is-active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat} ({PRODUCT_ROWS.filter((p) => p.category === cat).length})
              </button>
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
