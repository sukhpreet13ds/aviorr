"use client";

import { useEffect, useState } from "react";
import { FiPercent, FiPlus, FiTrash2, FiUsers, FiX } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";
import { fetchProducts } from "@/lib/api";

export default function AdminPromocodesPage() {
  const [promocodes, setPromocodes] = useState([]);
  const [globalEnabled, setGlobalEnabled] = useState(true);
  const [products, setProducts] = useState([]);
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState("percent");
  const [discountValue, setDiscountValue] = useState("20");
  const [maxUses, setMaxUses] = useState("100");
  const [scope, setScope] = useState("all");
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  const [saving, setSaving] = useState(false);
  const [usageModalPromo, setUsageModalPromo] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  useEffect(() => {
    fetch("/api/promocodes", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.promocodes)) setPromocodes(d.promocodes);
        if (typeof d.enabled === "boolean") setGlobalEnabled(d.enabled);
      })
      .catch(() => {});

    fetchProducts().then((list) => setProducts(list));
  }, []);

  const handleToggleGlobal = async (nextVal) => {
    setGlobalEnabled(nextVal);
    try {
      const res = await fetch("/api/promocodes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle_global", enabled: nextVal }),
      });
      if (!res.ok) throw new Error("Failed to update setting");
      showToast(
        nextVal
          ? "Promocode field enabled on checkout."
          : "Promocode field hidden on checkout."
      );
    } catch (err) {
      showToast(err.message || "Failed to update setting.");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/promocodes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          discountType,
          discountValue: Number(discountValue),
          maxUses: Number(maxUses) || 0,
          scope,
          productIds: scope === "selected" ? selectedProductIds : [],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create promocode");
      if (data.promocode) {
        setPromocodes((prev) => [data.promocode, ...prev]);
      }
      setCode("");
      setDiscountValue("20");
      setMaxUses("100");
      setScope("all");
      setSelectedProductIds([]);
      showToast(`Promocode ${data.promocode?.code || ""} created!`);
    } catch (err) {
      showToast(err.message || "Failed to create promocode.");
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (promo) => {
    const nextActive = promo.active === false;
    try {
      const res = await fetch("/api/promocodes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: promo.id, active: nextActive }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      setPromocodes((prev) =>
        prev.map((p) => (p.id === promo.id ? { ...p, active: nextActive } : p))
      );
      showToast(`Promocode ${promo.code} ${nextActive ? "enabled" : "disabled"}.`);
    } catch (err) {
      showToast(err.message || "Failed to update promocode.");
    }
  };

  const handleDelete = async (id) => {
    setPromocodes((prev) => prev.filter((p) => p.id !== id));
    await fetch(`/api/promocodes?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    }).catch(() => {});
    showToast("Promocode deleted.");
  };

  const previewPrice = (unitPrice) => {
    const val = Number(discountValue) || 0;
    const price = Number(unitPrice) || 0;
    if (discountType === "fixed_price") {
      return Math.min(price, Math.max(0, val));
    }
    return Math.max(0, +(price * (1 - Math.min(99, Math.max(0, val)) / 100)).toFixed(2));
  };

  return (
    <AdminShell title="Promocodes">
      {toast && <div className="admin-toast-popup">{toast}</div>}

      {/* 1. Global Enable / Disable Promocode Field */}
      <div className="admin-form-card">
        <h2>Checkout Promocode Visibility</h2>
        <label className="admin-toggle-card">
          <input
            type="checkbox"
            checked={globalEnabled}
            onChange={(e) => handleToggleGlobal(e.target.checked)}
          />
          <span>Show Promocode Input &amp; Verify Option to Customers at Checkout</span>
        </label>
      </div>

      {/* 2. Create New Promocode */}
      <form className="admin-form-card" onSubmit={handleCreate}>
        <h2>Create New Promocode</h2>
        <div className="admin-form-grid-2">
          <div className="auth-field">
            <label htmlFor="promo-code">Promocode Name</label>
            <input
              id="promo-code"
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase().replace(/\s+/g, ""))}
              placeholder="e.g. AVIORR50"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="promo-limit">Customer Limit (0 = Unlimited)</label>
            <input
              id="promo-limit"
              type="number"
              min={0}
              value={maxUses}
              onChange={(e) => setMaxUses(e.target.value)}
              placeholder="e.g. 100"
            />
          </div>
        </div>

        <div className="admin-form-grid-2">
          <div className="auth-field">
            <label htmlFor="promo-type">Discount Type</label>
            <select
              id="promo-type"
              value={discountType}
              onChange={(e) => setDiscountType(e.target.value)}
            >
              <option value="percent">Percentage Discount (%)</option>
              <option value="fixed_price">Fixed Promo Price per Product (AED)</option>
            </select>
          </div>

          <div className="auth-field">
            <label htmlFor="promo-val">
              {discountType === "percent" ? "Discount Percentage (%)" : "Promo Price (AED)"}
            </label>
            <input
              id="promo-val"
              type="number"
              min={1}
              max={discountType === "percent" ? 99 : undefined}
              step="0.01"
              required
              value={discountValue}
              onChange={(e) => setDiscountValue(e.target.value)}
              placeholder={discountType === "percent" ? "e.g. 20" : "e.g. 49"}
            />
          </div>
        </div>

        <div className="auth-field">
          <label>Apply Promocode To</label>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <label className="admin-toggle-card" style={{ margin: 0, flex: "1 1 200px" }}>
              <input
                type="radio"
                name="promoScope"
                value="all"
                checked={scope === "all"}
                onChange={() => setScope("all")}
                style={{ width: "16px" }}
              />
              <span>All Products ({products.length})</span>
            </label>
            <label className="admin-toggle-card" style={{ margin: 0, flex: "1 1 200px" }}>
              <input
                type="radio"
                name="promoScope"
                value="selected"
                checked={scope === "selected"}
                onChange={() => setScope("selected")}
                style={{ width: "16px" }}
              />
              <span>Specific Products ({selectedProductIds.length} selected)</span>
            </label>
          </div>
        </div>

        {scope === "selected" && (
          <div
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              padding: "12px",
              background: "#f8fafc",
            }}
          >
            <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
              <button
                type="button"
                className="admin-small-btn"
                onClick={() => setSelectedProductIds(products.map((p) => p.id))}
              >
                Select All
              </button>
              <button
                type="button"
                className="admin-small-btn"
                onClick={() => setSelectedProductIds([])}
              >
                Clear
              </button>
            </div>
            <div
              style={{
                maxHeight: "220px",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              {products.map((prod) => {
                const checked = selectedProductIds.includes(prod.id);
                return (
                  <label
                    key={prod.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "10px",
                      padding: "8px 10px",
                      borderRadius: "8px",
                      background: checked ? "#eff6ff" : "#ffffff",
                      border: `1px solid ${checked ? "#bfdbfe" : "#e2e8f0"}`,
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedProductIds((prev) => [...prev, prod.id]);
                          } else {
                            setSelectedProductIds((prev) =>
                              prev.filter((id) => id !== prod.id)
                            );
                          }
                        }}
                      />
                      <strong>{prod.name}</strong>
                    </span>
                    <span style={{ fontSize: "12px", color: "#475569" }}>
                      {formatINR(prod.price)} →{" "}
                      <strong style={{ color: "#15803d" }}>
                        {formatINR(previewPrice(prod.price))}
                      </strong>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="admin-primary-btn"
          style={{ width: "fit-content" }}
        >
          <FiPlus size={15} />
          <span>{saving ? "Saving..." : "Create Promocode"}</span>
        </button>
      </form>

      {/* 3. Promocodes List & Usage */}
      <div className="admin-table-card">
        <h2 style={{ marginBottom: 14, fontSize: 18 }}>Active &amp; Past Promocodes</h2>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Offer</th>
                <th>Scope</th>
                <th>Used / Limit</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {promocodes.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "28px" }}>
                    No promocodes created yet.
                  </td>
                </tr>
              ) : (
                promocodes.map((promo) => {
                  const isActive = promo.active !== false;
                  const limit = Number(promo.maxUses) || 0;
                  const used = Number(promo.usedCount) || 0;
                  const limitReached = limit > 0 && used >= limit;
                  return (
                    <tr key={promo.id}>
                      <td>
                        <strong style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                          <FiPercent size={13} /> {promo.code}
                        </strong>
                      </td>
                      <td>
                        {promo.discountType === "fixed_price"
                          ? `Promo Price: ${formatINR(promo.discountValue)}`
                          : `${promo.discountValue}% OFF`}
                      </td>
                      <td>
                        {promo.scope === "selected"
                          ? `${promo.productIds?.length || 0} Product(s)`
                          : "All Products"}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-small-btn"
                          onClick={() => setUsageModalPromo(promo)}
                        >
                          <FiUsers size={12} style={{ marginRight: 4 }} />
                          {used} / {limit > 0 ? limit : "∞"}
                          {limitReached ? " (Full)" : ""}
                        </button>
                      </td>
                      <td>
                        <span
                          className={`admin-status-pill ${
                            isActive && !limitReached ? "is-active" : "is-draft"
                          }`}
                        >
                          {limitReached ? "Limit Reached" : isActive ? "Active" : "Disabled"}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <button
                            type="button"
                            className="admin-small-btn"
                            onClick={() => toggleActive(promo)}
                          >
                            {isActive ? "Disable" : "Enable"}
                          </button>
                          <button
                            type="button"
                            className="admin-icon-btn danger"
                            aria-label="Delete promocode"
                            onClick={() => handleDelete(promo.id)}
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Usage Details Modal */}
      {usageModalPromo && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setUsageModalPromo(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>Promocode Usage — {usageModalPromo.code}</h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setUsageModalPromo(null)}
              >
                <FiX size={16} />
              </button>
            </div>
            {Array.isArray(usageModalPromo.usedBy) && usageModalPromo.usedBy.length > 0 ? (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Email</th>
                      <th>Discount</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usageModalPromo.usedBy.map((u, idx) => (
                      <tr key={`${u.orderId}-${idx}`}>
                        <td><strong>{u.orderId}</strong></td>
                        <td>{u.customerName}</td>
                        <td>{u.email}</td>
                        <td>{formatINR(u.discountAmount || 0)}</td>
                        <td>{u.usedAt || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                No customers have completed a purchase with this promocode yet.
              </p>
            )}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
