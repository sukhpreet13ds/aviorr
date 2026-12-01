"use client";

import { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { PRODUCTS_CATALOG } from "@/data/products";

const INITIAL_STOCK = PRODUCTS_CATALOG.map((p, idx) => ({
  id: p.id,
  name: p.name,
  image: p.image,
  category: idx < 2 ? "Car Diffusers" : "Fragrances",
  totalStock: [200, 160, 120, 180, 90][idx % 5],
  soldQty: [60, 65, 58, 62, 42][idx % 5],
}));

export default function AdminStockPage() {
  const [rows, setRows] = useState(INITIAL_STOCK);

  const updateTotalStock = (id, value) => {
    const num = Math.max(0, parseInt(value, 10) || 0);
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, totalStock: num } : r))
    );
  };

  const adjustSold = (id, delta) => {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              soldQty: Math.max(0, Math.min(r.totalStock, r.soldQty + delta)),
            }
          : r
      )
    );
  };

  return (
    <AdminShell title="Stock Management">
      <div className="admin-table-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Product</th>
                <th>Category</th>
                <th>Total Stock Added</th>
                <th>Sold Quantity</th>
                <th>Available Stock</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((item, idx) => {
                const available = Math.max(0, item.totalStock - item.soldQty);
                const statusLabel =
                  available === 0
                    ? "Out of Stock"
                    : available <= 35
                    ? "Low Stock"
                    : "In Stock";

                return (
                  <tr key={item.id}>
                    <td>{idx + 1}</td>
                    <td>
                      <div className="admin-product-cell">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="admin-table-thumb"
                        />
                        <strong>{item.name}</strong>
                      </div>
                    </td>
                    <td>{item.category}</td>
                    <td>
                      <input
                        type="number"
                        min={0}
                        value={item.totalStock}
                        onChange={(e) => updateTotalStock(item.id, e.target.value)}
                        className="admin-stock-input"
                        aria-label={`Total stock for ${item.name}`}
                      />
                    </td>
                    <td>
                      <div className="admin-qty-inline">
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => adjustSold(item.id, -1)}
                          aria-label="Decrease sold"
                        >
                          <FiMinus size={13} />
                        </button>
                        <span>{item.soldQty}</span>
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => adjustSold(item.id, 1)}
                          aria-label="Increase sold"
                        >
                          <FiPlus size={13} />
                        </button>
                      </div>
                    </td>
                    <td>
                      <strong>{available}</strong>
                    </td>
                    <td>
                      <span
                        className={`admin-status-pill ${
                          available === 0
                            ? "is-danger"
                            : available <= 35
                            ? "is-draft"
                            : "is-active"
                        }`}
                      >
                        {statusLabel}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
