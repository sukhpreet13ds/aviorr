"use client";

import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    fetch("/api/orders", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setOrders(d.orders || []))
      .catch(() => setOrders([]));
  }, []);

  const updateOrderStatus = async (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  };

  const filtered = orders.filter((o) => {
    const mSearch =
      !search.trim() ||
      (o.id || "").toLowerCase().includes(search.toLowerCase()) ||
      (o.customer || "").toLowerCase().includes(search.toLowerCase());
    const mStatus = statusFilter === "ALL" || o.status === statusFilter;
    return mSearch && mStatus;
  });

  return (
    <AdminShell title="Orders">
      <div className="admin-table-card">
        <div className="admin-list-toolbar">
          <div className="admin-search-box">
            <FiSearch size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Order ID or customer..."
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="admin-filter-select"
          >
            <option value="ALL">All Orders</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: "28px" }}>
                    No orders placed yet.
                  </td>
                </tr>
              ) : (
                filtered.map((ord) => (
                  <tr key={ord.id}>
                    <td>
                      <strong>{ord.id}</strong>
                    </td>
                    <td>{ord.customer}</td>
                    <td>{ord.items}</td>
                    <td>{formatINR(ord.total)}</td>
                    <td>{ord.date}</td>
                    <td>
                      <span
                        style={{
                          padding: "3px 10px",
                          borderRadius: "999px",
                          fontSize: "11px",
                          fontWeight: 600,
                          display: "inline-block",
                          background: (ord.payment || "").includes("Paid")
                            ? "#dcfce7"
                            : (ord.payment || "").includes("Cancelled")
                            ? "#fee2e2"
                            : "#fef3c7",
                          color: (ord.payment || "").includes("Paid")
                            ? "#15803d"
                            : (ord.payment || "").includes("Cancelled")
                            ? "#b91c1c"
                            : "#b45309",
                        }}
                      >
                        {ord.payment}
                      </span>
                    </td>
                    <td>
                      <select
                        value={ord.status}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                        className="admin-filter-select"
                      >
                        {["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map(
                          (st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          )
                        )}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
