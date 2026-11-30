"use client";

import { useState } from "react";
import AdminShell from "@/components/Admin/AdminShell";
import { PRODUCTS_CATALOG, formatINR } from "@/data/products";

const INITIAL = PRODUCTS_CATALOG.map((p, idx) => ({
  ...p,
  status: idx === 4 ? "Draft" : "Active",
}));

export default function AdminProductStatusPage() {
  const [items, setItems] = useState(INITIAL);
  const [tab, setTab] = useState("Active");

  const toggleStatus = (id) => {
    setItems((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "Active" ? "Draft" : "Active" }
          : p
      )
    );
  };

  const visible = items.filter((p) => p.status === tab);

  return (
    <AdminShell title="Active / Draft Products">
      <div className="admin-table-card">
        <div className="admin-status-tabs">
          <button
            type="button"
            className={`admin-status-tab ${tab === "Active" ? "is-active" : ""}`}
            onClick={() => setTab("Active")}
          >
            Active ({items.filter((i) => i.status === "Active").length})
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
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="admin-small-btn"
                      onClick={() => toggleStatus(item.id)}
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
