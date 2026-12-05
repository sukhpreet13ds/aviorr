"use client";

import { useEffect, useState } from "react";
import { FiMail, FiSearch, FiX } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [emailModalOrder, setEmailModalOrder] = useState(null);
  const [estDeliveryInput, setEstDeliveryInput] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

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
    showToast(`Order ${id} status updated to ${status}.`);
  };

  const handleSendStatusEmail = async (e) => {
    e.preventDefault();
    if (!emailModalOrder) return;
    setSendingEmail(true);
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: emailModalOrder.id,
          status: emailModalOrder.status,
          estimatedDeliveryDate: estDeliveryInput.trim(),
          sendEmail: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send email");
      setOrders((prev) =>
        prev.map((o) =>
          o.id === emailModalOrder.id
            ? { ...o, estimatedDeliveryDate: estDeliveryInput.trim() }
            : o
        )
      );
      showToast(`Status email sent to ${emailModalOrder.email}!`);
      setEmailModalOrder(null);
      setEstDeliveryInput("");
    } catch (err) {
      showToast(err.message || "Failed to send status email.");
    } finally {
      setSendingEmail(false);
    }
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
      {toast && <div className="admin-toast-popup">{toast}</div>}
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
                <th>Est. Delivery</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Notify</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: "center", padding: "28px" }}>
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
                    <td>{ord.estimatedDeliveryDate || "—"}</td>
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
                    <td>
                      <button
                        type="button"
                        className="admin-small-btn"
                        title="Send status email to customer"
                        onClick={() => {
                          setEmailModalOrder(ord);
                          setEstDeliveryInput(ord.estimatedDeliveryDate || "");
                        }}
                      >
                        <FiMail size={14} />
                        <span>Send Email</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {emailModalOrder && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setEmailModalOrder(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>Send Status Email — {emailModalOrder.id}</h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setEmailModalOrder(null)}
              >
                <FiX size={16} />
              </button>
            </div>
            <form onSubmit={handleSendStatusEmail} className="auth-form">
              <p style={{ fontSize: 13, color: "#555", margin: 0 }}>
                Customer: <strong>{emailModalOrder.customer}</strong> ({emailModalOrder.email})<br />
                Current Status: <strong>{emailModalOrder.status}</strong>
              </p>
              <div className="auth-field">
                <label htmlFor="est-deliv">Estimated Delivery Date (Optional)</label>
                <input
                  id="est-deliv"
                  type="text"
                  value={estDeliveryInput}
                  onChange={(e) => setEstDeliveryInput(e.target.value)}
                  placeholder="e.g. 08 Dec 2026 (leave blank to omit)"
                />
              </div>
              <button type="submit" disabled={sendingEmail} className="admin-primary-btn">
                <FiMail size={15} />
                <span>{sendingEmail ? "Sending..." : "Send Status Email"}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
