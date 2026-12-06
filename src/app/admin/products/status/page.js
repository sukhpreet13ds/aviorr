"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";
import { fetchProducts, updateProduct } from "@/lib/api";

export default function AdminProductStatusPage() {
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState("Active");

  useEffect(() => {
    fetchProducts().then(setItems);
  }, []);

  const toggleStatus = async (item) => {
    const nextStatus = item.status === "Active" ? "Draft" : "Active";
    await updateProduct({ id: item.id, status: nextStatus });
    setItems((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, status: nextStatus } : p))
    );
  };

  const toggleMegaMenu = async (item) => {
    const nextVal = !item.showInMegaMenu;
    await updateProduct({ id: item.id, showInMegaMenu: nextVal });
    setItems((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, showInMegaMenu: nextVal } : p))
    );
  };

  const visible = items.filter((p) => (p.status || "Active") === tab);

  return (
    <AdminShell title="Active / Draft Products">
      <div className="admin-table-card">
        <div className="admin-status-tabs">
          <button
            type="button"
            className={`admin-status-tab ${tab === "Active" ? "is-active" : ""}`}
            onClick={() => setTab("Active")}
          >
            Active ({items.filter((i) => (i.status || "Active") === "Active").length})
          </button>
          <button
            type="button"
            className={`admin-status-tab ${tab === "Draft" ? "is-active" : ""}`}
            onClick={() => setTab("Draft")}
          >
            Draft ({items.filter((i) => i.status === "Draft").length})
          </button>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Product ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Status</th>
                <th>Mega Menu</th>
                <th>Switch</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item, idx) => (
                <tr key={item.id}>
                  <td>{idx + 1}</td>
                  <td>{item.id.toUpperCase()}</td>
                  <td>
                    <img src={item.image} alt={item.name} className="admin-table-thumb" />
                  </td>
                  <td>
                    <strong>{item.name}</strong>
                  </td>
                  <td>{formatINR(item.price)}</td>
                  <td>
                    <span
                      className={`admin-status-pill ${
                        item.status === "Active" ? "is-active" : "is-draft"
                      }`}
                    >
                      {item.status || "Active"}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="admin-small-btn"
                      onClick={() => toggleMegaMenu(item)}
                    >
                      {item.showInMegaMenu ? "Enabled (Hide)" : "Disabled (Show)"}
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="admin-small-btn"
                      onClick={() => toggleStatus(item)}
                    >
                      Move to {item.status === "Active" ? "Draft" : "Active"}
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
