"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";

const INITIAL_ORDERS = [
  {
    id: "ORD-9041",
    customer: "Zayd Al Maktoum",
    items: "Apex Prime (100ml) × 2",
    total: 4198,
    date: "30 Nov 2026",
    payment: "Paid (Card)",
    status: "Delivered",
  },
  {
    id: "ORD-9042",
    customer: "Aisha Al Mansoori",
    items: "Midnight Ember (100ml) × 1",
    total: 2099,
    date: "01 Dec 2026",
    payment: "Paid (Apple Pay)",
    status: "Shipped",
  },
  {
    id: "ORD-9043",
    customer: "Omar Hassan",
    items: "Aviorr Nexo + White Haven",
    total: 2598,
    date: "01 Dec 2026",
    payment: "COD",
    status: "Processing",
  },
  {
    id: "ORD-9044",
    customer: "Fatima Al Nahyan",
    items: "Golden Noir (100ml) × 1",
    total: 1799,
    date: "01 Dec 2026",
    payment: "Paid (Card)",
    status: "Pending",
  },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const filtered = orders.filter((o) => {
    const mSearch =
      !search.trim() ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase());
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
              {filtered.map((ord) => (
                <tr key={ord.id}>
                  <td>
                    <strong>{ord.id}</strong>
                  </td>
                  <td>{ord.customer}</td>
                  <td>{ord.items}</td>
                  <td>{formatINR(ord.total)}</td>
                  <td>{ord.date}</td>
                  <td>{ord.payment}</td>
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
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
