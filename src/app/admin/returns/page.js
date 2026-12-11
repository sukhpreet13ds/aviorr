"use client";

import { useEffect, useState } from "react";
import { FiMail, FiSearch, FiUser, FiX } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";

const STATUS_STYLES = {
  Pending: { background: "#fef3c7", color: "#b45309" },
  Review: { background: "#dbeafe", color: "#1d4ed8" },
  Approved: { background: "#dcfce7", color: "#15803d" },
};

export default function AdminReturnsPage() {
  const [returns, setReturns] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [emailModalReturn, setEmailModalReturn] = useState(null);
  const [customMessage, setCustomMessage] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  useEffect(() => {
    fetch("/api/returns", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setReturns(Array.isArray(d.returns) ? d.returns : []))
      .catch(() => setReturns([]));
  }, []);

  const updateReturnStatus = async (id, status) => {
    try {
      const res = await fetch("/api/returns", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update status");
      setReturns((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      showToast(`Return ${id} marked as ${status}.`);
    } catch (err) {
      showToast(err.message || "Failed to update return status.");
    }
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    if (!emailModalReturn) return;
    setSendingEmail(true);
    try {
      const res = await fetch("/api/returns", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: emailModalReturn.id,
          status: emailModalReturn.status,
          customMessage: customMessage.trim(),
          sendEmail: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send email");
      showToast(`Return update email sent to ${emailModalReturn.email}!`);
      setEmailModalReturn(null);
      setCustomMessage("");
    } catch (err) {
      showToast(err.message || "Failed to send email.");
    } finally {
      setSendingEmail(false);
    }
  };

  const filtered = returns.filter((r) => {
    const q = search.trim().toLowerCase();
    const mSearch =
      !q ||
      (r.id || "").toLowerCase().includes(q) ||
      (r.orderId || "").toLowerCase().includes(q) ||
      (r.customerName || "").toLowerCase().includes(q) ||
      (r.email || "").toLowerCase().includes(q) ||
      (r.productName || "").toLowerCase().includes(q);
    const mStatus = statusFilter === "ALL" || r.status === statusFilter;
    return mSearch && mStatus;
  });

  return (
    <AdminShell title="Return Orders">
      {toast && <div className="admin-toast-popup">{toast}</div>}

      <div className="admin-table-card">
        <div className="admin-list-toolbar">
          <div className="admin-search-box">
            <FiSearch size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Return ID, Order ID, customer, email, or product..."
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="admin-filter-select"
          >
            <option value="ALL">All Returns ({returns.length})</option>
            <option value="Pending">Pending</option>
            <option value="Review">Review</option>
            <option value="Approved">Approved</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Return / Order ID</th>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Contact No.</th>
                <th>Purchase Date</th>
                <th>Product to Return</th>
                <th>Amount Spent</th>
                <th>Status</th>
                <th>Actions</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} style={{ textAlign: "center", padding: "28px" }}>
                    No return requests yet.
                  </td>
                </tr>
              ) : (
                filtered.map((ret) => {
                  const badge = STATUS_STYLES[ret.status] || STATUS_STYLES.Pending;
                  return (
                    <tr key={ret.id}>
                      <td>
                        <strong>{ret.id}</strong>
                        <div style={{ fontSize: 11, color: "#64748b" }}>{ret.orderId}</div>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => setSelectedReturn(ret)}
                          style={{
                            background: "none",
                            border: "none",
                            padding: 0,
                            color: "#0f172a",
                            fontWeight: 600,
                            cursor: "pointer",
                            textDecoration: "underline",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                          }}
                          title="View customer account details"
                        >
                          <FiUser size={13} />
                          <span>{ret.customerName}</span>
                        </button>
                      </td>
                      <td>{ret.email}</td>
                      <td>{ret.phone || "—"}</td>
                      <td>{ret.purchaseDate || "—"}</td>
                      <td>{ret.productName}</td>
                      <td>
                        <strong>{formatINR(ret.amountSpent || 0)}</strong>
                      </td>
                      <td>
                        <span
                          style={{
                            ...badge,
                            padding: "3px 10px",
                            borderRadius: "999px",
                            fontSize: "11px",
                            fontWeight: 600,
                            display: "inline-block",
                          }}
                        >
                          {ret.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {["Pending", "Review", "Approved"].map((st) => (
                            <button
                              key={st}
                              type="button"
                              className="admin-small-btn"
                              style={
                                ret.status === st
                                  ? {
                                      background: "#0f172a",
                                      color: "#ffffff",
                                      borderColor: "#0f172a",
                                    }
                                  : undefined
                              }
                              onClick={() => updateReturnStatus(ret.id, st)}
                            >
                              {st}
                            </button>
                          ))}
                          <button
                            type="button"
                            className="admin-small-btn"
                            onClick={() => setSelectedReturn(ret)}
                          >
                            Account
                          </button>
                        </div>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-small-btn"
                          onClick={() => {
                            setEmailModalReturn(ret);
                            setCustomMessage("");
                          }}
                        >
                          <FiMail size={13} style={{ marginRight: 4 }} />
                          Email
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Account & Return Details Modal */}
      {selectedReturn && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setSelectedReturn(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>Customer &amp; Return Details — {selectedReturn.id}</h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setSelectedReturn(null)}
              >
                <FiX size={16} />
              </button>
            </div>

            <div className="admin-modal-details">
              <p><strong>Customer ID:</strong> {selectedReturn.customerAccount?.id || selectedReturn.customerId}</p>
              <p><strong>Name:</strong> {selectedReturn.customerName}</p>
              <p><strong>Email:</strong> {selectedReturn.email}</p>
              <p><strong>Contact Number:</strong> {selectedReturn.phone || "—"}</p>
              <p><strong>Country:</strong> {selectedReturn.customerAccount?.country || "—"}</p>
              <p><strong>City:</strong> {selectedReturn.customerAccount?.city || "—"}</p>
              <p><strong>Zip Code:</strong> {selectedReturn.customerAccount?.zipCode || "—"}</p>
              <p><strong>Full Address:</strong> {selectedReturn.customerAccount?.fullAddress || "—"}</p>
              <hr style={{ margin: "10px 0", border: "none", borderTop: "1px solid #e2e8f0" }} />
              <p><strong>Order ID:</strong> {selectedReturn.orderId}</p>
              <p><strong>Purchase Date:</strong> {selectedReturn.purchaseDate}</p>
              <p><strong>Product to Return:</strong> {selectedReturn.productName}</p>
              <p><strong>Amount Spent:</strong> {formatINR(selectedReturn.amountSpent || 0)}</p>
              <p><strong>Return Reason:</strong> {selectedReturn.reason}</p>
              <p><strong>Refund Account Details:</strong> {selectedReturn.refundAccountDetails || "Original payment method"}</p>
              <p><strong>Status:</strong> {selectedReturn.status}</p>
            </div>
          </div>
        </div>
      )}

      {/* Send Email Modal */}
      {emailModalReturn && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setEmailModalReturn(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>Send Return Email — {emailModalReturn.id}</h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setEmailModalReturn(null)}
              >
                <FiX size={16} />
              </button>
            </div>
            <form onSubmit={handleSendEmail} className="auth-form">
              <p style={{ fontSize: 13, color: "#475569", margin: 0 }}>
                Sending to: <strong>{emailModalReturn.email}</strong> (Status:{" "}
                <strong>{emailModalReturn.status}</strong>)
              </p>
              <div className="auth-field">
                <label htmlFor="ret-email-msg">Message / Refund Note (Optional)</label>
                <textarea
                  id="ret-email-msg"
                  rows={3}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="e.g. Your refund of AED 333.00 has been approved and will reflect in 5-7 business days."
                />
              </div>
              <button
                type="submit"
                disabled={sendingEmail}
                className="admin-primary-btn"
                style={{ width: "fit-content" }}
              >
                <FiMail size={14} />
                <span>{sendingEmail ? "Sending..." : "Send Email"}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
