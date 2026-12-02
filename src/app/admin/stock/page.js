"use client";

import { useEffect, useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { fetchProducts, updateProduct } from "@/lib/api";

export default function AdminStockPage() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    fetchProducts().then((list) =>
      setRows(
        list.map((p) => ({
          id: p.id,
          name: p.name,
          image: p.image,
          category: p.category || "Fragrances",
          totalStock: p.stock ?? 50,
          soldQty: p.soldQty ?? 0,
        }))
      )
    );
  }, []);

  const updateTotalStock = async (id, value) => {
    const num = Math.max(0, parseInt(value, 10) || 0);
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, totalStock: num } : r))
    );
    await updateProduct({ id, stock: num });
  };

  const adjustSold = async (id, delta) => {
    const target = rows.find((r) => r.id === id);
    if (!target) return;
    const nextSold = Math.max(0, Math.min(target.totalStock, target.soldQty + delta));
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, soldQty: nextSold } : r))
    );
    await updateProduct({ id, soldQty: nextSold });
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
