"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiGrid,
  FiHeadphones,
  FiLogOut,
  FiPackage,
  FiRotateCcw,
  FiShoppingBag,
  FiTag,
  FiUser,
  FiX,
} from "react-icons/fi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { useCart } from "@/context/CartContext";

const DEFAULT_USER = {
  firstName: "Aviorr",
  lastName: "Member",
  email: "member@aviorr.com",
  phone: "+971 50 123 4567",
  country: "United Arab Emirates",
  city: "Dubai",
  zipCode: "00000",
  fullAddress: "Downtown Dubai, Sheikh Mohammed bin Rashid Blvd",
};

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [user, setUser] = useState(DEFAULT_USER);
  const [savedMsg, setSavedMsg] = useState("");
  const [orders, setOrders] = useState([]);
  const [returns, setReturns] = useState([]);
  const [returnModalOrder, setReturnModalOrder] = useState(null);
  const [returnProduct, setReturnProduct] = useState("");
  const [returnReason, setReturnReason] = useState("");
  const [refundAccountDetails, setRefundAccountDetails] = useState("");
  const [submittingReturn, setSubmittingReturn] = useState(false);
  const [returnMsg, setReturnMsg] = useState("");
  const [returnErr, setReturnErr] = useState("");
  const { setCartOpen, totalCount } = useCart();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("aviorr_user");
      if (!stored) {
        window.location.href = "/login";
        return;
      }
      const parsed = JSON.parse(stored);
      if (!parsed?.email) {
        window.location.href = "/login";
        return;
      }
      setUser((prev) => ({ ...prev, ...parsed }));
      fetch("/api/orders", { cache: "no-store" })
        .then((r) => r.json())
        .then((d) => {
          const all = Array.isArray(d.orders) ? d.orders : [];
          const mine = all.filter(
            (o) => (o.email || "").toLowerCase() === parsed.email.toLowerCase()
          );
          setOrders(mine);
        })
        .catch(() => setOrders([]));
      fetch(`/api/returns?email=${encodeURIComponent(parsed.email)}`, { cache: "no-store" })
        .then((r) => r.json())
        .then((d) => setReturns(Array.isArray(d.returns) ? d.returns : []))
        .catch(() => setReturns([]));
    } catch {
      window.location.href = "/login";
    }
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem("aviorr_user", JSON.stringify(user));
    } catch {
      // ignore
    }
    setSavedMsg("Your profile details have been updated.");
  };

  const formatRawItem = (i) => {
    const label = i?.name || i?.title || i?.productName || "";
    if (!label) return "";
    return `${label}${i?.size ? ` (${i.size})` : ""}`;
  };

  const openReturnModal = (ord) => {
    setReturnErr("");
    setReturnMsg("");
    const mapped = Array.isArray(ord.rawItems)
      ? ord.rawItems.map(formatRawItem).filter(Boolean)
      : [];
    const defaultProd = mapped.length > 0 ? mapped.join(", ") : ord.items || "";
    setReturnProduct(defaultProd);
    setReturnReason("");
    setRefundAccountDetails("");
    setReturnModalOrder(ord);
  };

  const handleReturnSubmit = async (e) => {
    e.preventDefault();
    if (!returnModalOrder) return;
    setReturnErr("");
    setSubmittingReturn(true);
    try {
      const res = await fetch("/api/returns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: returnModalOrder.id,
          email: user.email,
          productName: returnProduct,
          reason: returnReason,
          refundAccountDetails,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit return request");
      if (data.returnRequest) {
        setReturns((prev) => [data.returnRequest, ...prev]);
      }
      setReturnMsg(
        data.message || "Return request submitted! Admin has been notified via email."
      );
      setReturnModalOrder(null);
    } catch (err) {
      setReturnErr(err.message || "Failed to submit return request.");
    } finally {
      setSubmittingReturn(false);
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("aviorr_user");
    } catch {
      // ignore
    }
    window.location.href = "/login";
  };

  return (
    <>
      <Header />
      <main className="account-page">
        <div className="account-container">
          <div className="account-header">
            <div>
              <p className="auth-eyebrow">MY ACCOUNT</p>
              <h1>
                Welcome, {user.firstName} {user.lastName}
              </h1>
            </div>
          </div>

          <div className="account-layout">
            {/* Left Vertical Sharp Attached Sidebar */}
            <aside className="account-sidebar" role="tablist" aria-label="Account menu">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "profile"}
                className={`account-side-btn ${activeTab === "profile" ? "is-active" : ""}`}
                onClick={() => setActiveTab("profile")}
              >
                <FiUser size={16} />
                <span>Profile Details</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "orders"}
                className={`account-side-btn ${activeTab === "orders" ? "is-active" : ""}`}
                onClick={() => setActiveTab("orders")}
              >
                <FiPackage size={16} />
                <span>Your Orders</span>
              </button>

              <button
                type="button"
                className="account-side-btn"
                onClick={() => setCartOpen(true)}
              >
                <FiShoppingBag size={16} />
                <span>My Cart ({totalCount})</span>
              </button>

              <Link href="/offers" className="account-side-btn">
                <FiTag size={16} />
                <span>Exclusive Offers</span>
              </Link>

              <Link href="/all-products" className="account-side-btn">
                <FiGrid size={16} />
                <span>All Products</span>
              </Link>

              <Link href="/customer-service" className="account-side-btn">
                <FiHeadphones size={16} />
                <span>Services</span>
              </Link>

              <button
                type="button"
                className="account-side-btn account-side-logout"
                onClick={handleLogout}
              >
                <FiLogOut size={16} />
                <span>Logout</span>
              </button>
            </aside>

            {/* Right Content Area */}
            <div className="account-content-panel">
              {activeTab === "profile" && (
                <form className="account-card" onSubmit={handleSave}>
                  <h2>Personal Information</h2>
                  {savedMsg && <p className="auth-success">{savedMsg}</p>}

                  <div className="auth-grid-2">
                    <div className="auth-field">
                      <label htmlFor="acc-first">First Name</label>
                      <input
                        id="acc-first"
                        type="text"
                        value={user.firstName}
                        onChange={(e) => setUser({ ...user, firstName: e.target.value })}
                      />
                    </div>
                    <div className="auth-field">
                      <label htmlFor="acc-last">Last Name</label>
                      <input
                        id="acc-last"
                        type="text"
                        value={user.lastName}
                        onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="auth-grid-2">
                    <div className="auth-field">
                      <label htmlFor="acc-email">Email (Cannot be changed)</label>
                      <input
                        id="acc-email"
                        type="email"
                        value={user.email}
                        disabled
                        className="account-disabled-input"
                      />
                    </div>
                    <div className="auth-field">
                      <label htmlFor="acc-phone">Phone Number</label>
                      <input
                        id="acc-phone"
                        type="tel"
                        value={user.phone}
                        onChange={(e) => setUser({ ...user, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="auth-grid-3">
                    <div className="auth-field">
                      <label htmlFor="acc-country">Country</label>
                      <input
                        id="acc-country"
                        type="text"
                        value={user.country}
                        onChange={(e) => setUser({ ...user, country: e.target.value })}
                      />
                    </div>
                    <div className="auth-field">
                      <label htmlFor="acc-city">City</label>
                      <input
                        id="acc-city"
                        type="text"
                        value={user.city}
                        onChange={(e) => setUser({ ...user, city: e.target.value })}
                      />
                    </div>
                    <div className="auth-field">
                      <label htmlFor="acc-zip">Zip Code (Optional)</label>
                      <input
                        id="acc-zip"
                        type="text"
                        value={user.zipCode}
                        onChange={(e) => setUser({ ...user, zipCode: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="acc-address">Full Address</label>
                    <textarea
                      id="acc-address"
                      rows={3}
                      value={user.fullAddress}
                      onChange={(e) => setUser({ ...user, fullAddress: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="auth-submit-btn account-save-btn">
                    Save Changes
                  </button>
                </form>
              )}

              {activeTab === "orders" && (
                <div className="account-card account-orders-empty">
                  {orders.length === 0 ? (
                    <>
                      <div className="empty-cart-anim" aria-hidden="true">
                        <svg viewBox="0 0 220 160" className="empty-cart-svg">
                          <g className="anim-box">
                            <rect x="92" y="28" width="44" height="34" rx="4" fill="#D59755" />
                            <rect x="92" y="36" width="44" height="26" rx="2" fill="#9F7140" />
                          </g>
                          <g className="anim-cart">
                            <path
                              d="M36 44h22l16 64h78l16-48H70"
                              fill="none"
                              stroke="#8FA3AD"
                              strokeWidth="6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <circle cx="84" cy="126" r="10" fill="#4E6874" />
                            <circle cx="84" cy="126" r="5" fill="#BFD4DE" />
                            <circle cx="144" cy="126" r="10" fill="#4E6874" />
                            <circle cx="144" cy="126" r="5" fill="#BFD4DE" />
                          </g>
                        </svg>
                      </div>

                      <h3>No Orders Yet</h3>
                      <p>You haven&apos;t placed any orders yet.</p>
                      <Link href="/all-products" className="account-explore-link">
                        <span>Explore Products</span>
                        <FiArrowRight size={17} />
                      </Link>
                    </>
                  ) : (
                    <div className="admin-table-wrap" style={{ width: "100%", textAlign: "left" }}>
                      {returnMsg && (
                        <p className="auth-success" style={{ marginBottom: 14 }}>
                          {returnMsg}
                        </p>
                      )}
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Order ID</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Booking Date</th>
                            <th>Est. Delivery</th>
                            <th>Status</th>
                            <th>Return / Refund</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.map((ord) => {
                            const existingRet = returns.find((r) => r.orderId === ord.id);
                            return (
                              <tr key={ord.id}>
                                <td><strong>{ord.id}</strong></td>
                                <td>{ord.items}</td>
                                <td>AED {Number(ord.total || 0).toFixed(2)}</td>
                                <td>{ord.date || "—"}</td>
                                <td>{ord.estimatedDeliveryDate || "—"}</td>
                                <td>
                                  <span
                                    style={{
                                      padding: "3px 10px",
                                      borderRadius: "999px",
                                      fontSize: "11px",
                                      fontWeight: 600,
                                      display: "inline-block",
                                      background:
                                        ord.status === "Delivered"
                                          ? "#dcfce7"
                                          : ord.status === "Cancelled"
                                          ? "#fee2e2"
                                          : "#fef3c7",
                                      color:
                                        ord.status === "Delivered"
                                          ? "#15803d"
                                          : ord.status === "Cancelled"
                                          ? "#b91c1c"
                                          : "#b45309",
                                    }}
                                  >
                                    {ord.status}
                                  </span>
                                </td>
                                <td>
                                  {existingRet ? (
                                    <span
                                      style={{
                                        padding: "3px 10px",
                                        borderRadius: "999px",
                                        fontSize: "11px",
                                        fontWeight: 600,
                                        display: "inline-block",
                                        background:
                                          existingRet.status === "Approved"
                                            ? "#dcfce7"
                                            : existingRet.status === "Review"
                                            ? "#dbeafe"
                                            : "#fef3c7",
                                        color:
                                          existingRet.status === "Approved"
                                            ? "#15803d"
                                            : existingRet.status === "Review"
                                            ? "#1d4ed8"
                                            : "#b45309",
                                      }}
                                    >
                                      Return: {existingRet.status}
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      className="admin-small-btn"
                                      onClick={() => openReturnModal(ord)}
                                    >
                                      <FiRotateCcw size={12} style={{ marginRight: 4 }} />
                                      Request Return
                                    </button>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>

                      {returns.length > 0 && (
                        <div style={{ marginTop: 28 }}>
                          <h3 style={{ fontSize: 16, marginBottom: 12 }}>
                            Your Return &amp; Refund Requests
                          </h3>
                          <table className="admin-table">
                            <thead>
                              <tr>
                                <th>Return ID</th>
                                <th>Order ID</th>
                                <th>Product</th>
                                <th>Amount</th>
                                <th>Requested Date</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {returns.map((ret) => (
                                <tr key={ret.id}>
                                  <td><strong>{ret.id}</strong></td>
                                  <td>{ret.orderId}</td>
                                  <td>{ret.productName}</td>
                                  <td>AED {Number(ret.amountSpent || 0).toFixed(2)}</td>
                                  <td>{ret.requestedAt || "—"}</td>
                                  <td>
                                    <span
                                      style={{
                                        padding: "3px 10px",
                                        borderRadius: "999px",
                                        fontSize: "11px",
                                        fontWeight: 600,
                                        display: "inline-block",
                                        background:
                                          ret.status === "Approved"
                                            ? "#dcfce7"
                                            : ret.status === "Review"
                                            ? "#dbeafe"
                                            : "#fef3c7",
                                        color:
                                          ret.status === "Approved"
                                            ? "#15803d"
                                            : ret.status === "Review"
                                            ? "#1d4ed8"
                                            : "#b45309",
                                      }}
                                    >
                                      {ret.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {returnModalOrder && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setReturnModalOrder(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="admin-modal-card"
            style={{ color: "#0f172a" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-head">
              <h3 style={{ color: "#0f172a" }}>Request Return &amp; Refund — {returnModalOrder.id}</h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setReturnModalOrder(null)}
              >
                <FiX size={16} />
              </button>
            </div>
            <form onSubmit={handleReturnSubmit} className="auth-form">
              {returnErr && <p className="auth-error">{returnErr}</p>}
              <p style={{ fontSize: 13, color: "#475569", margin: 0 }}>
                <strong>Purchase Date:</strong> {returnModalOrder.date || "—"} ·{" "}
                <strong>Amount Paid:</strong> AED{" "}
                {Number(returnModalOrder.total || 0).toFixed(2)}
              </p>

              <div className="auth-field">
                <label htmlFor="ret-product">Product to Return</label>
                {Array.isArray(returnModalOrder.rawItems) &&
                returnModalOrder.rawItems.map(formatRawItem).filter(Boolean).length > 1 ? (
                  <select
                    id="ret-product"
                    value={returnProduct}
                    onChange={(e) => setReturnProduct(e.target.value)}
                  >
                    <option
                      value={returnModalOrder.rawItems
                        .map(formatRawItem)
                        .filter(Boolean)
                        .join(", ")}
                    >
                      All Items ({returnModalOrder.items})
                    </option>
                    {returnModalOrder.rawItems.map((it, idx) => {
                      const label = formatRawItem(it);
                      if (!label) return null;
                      return (
                        <option key={`${label}-${idx}`} value={label}>
                          {label} × {it.quantity || 1}
                        </option>
                      );
                    })}
                  </select>
                ) : (
                  <input
                    id="ret-product"
                    type="text"
                    required
                    value={returnProduct}
                    onChange={(e) => setReturnProduct(e.target.value)}
                  />
                )}
              </div>

              <div className="auth-field">
                <label htmlFor="ret-reason">Reason for Return</label>
                <textarea
                  id="ret-reason"
                  rows={3}
                  required
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  placeholder="Describe the reason for your return request..."
                />
              </div>

              <div className="auth-field">
                <label htmlFor="ret-account">
                  Refund Account Details (Optional — defaults to original payment method)
                </label>
                <input
                  id="ret-account"
                  type="text"
                  value={refundAccountDetails}
                  onChange={(e) => setRefundAccountDetails(e.target.value)}
                  placeholder="e.g. Bank IBAN / Account Holder Name"
                />
              </div>

              <button
                type="submit"
                disabled={submittingReturn}
                className="auth-submit-btn"
              >
                {submittingReturn ? "Submitting..." : "Submit Return Request"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
