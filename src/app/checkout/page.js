"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Country, State } from "country-state-city";
import { FiCreditCard, FiLock, FiTag } from "react-icons/fi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/products";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const isDirect = searchParams.get("mode") === "direct";
  const cancelled = searchParams.get("cancelled") === "true";
  const cancelledOrderId = searchParams.get("orderId") || "";

  const { cartItems } = useCart();
  const [items, setItems] = useState([]);
  const [paymentMethod] = useState("stripe");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [promoEnabled, setPromoEnabled] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [verifyingPromo, setVerifyingPromo] = useState(false);

  useEffect(() => {
    fetch("/api/promocodes?public=1", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setPromoEnabled(Boolean(d?.enabled)))
      .catch(() => setPromoEnabled(false));
  }, []);

  const allCountries = useMemo(() => Country.getAllCountries(), []);
  const [countryCode, setCountryCode] = useState("AE");
  const statesForCountry = useMemo(
    () => State.getStatesOfCountry(countryCode),
    [countryCode]
  );

  const [loggedUser, setLoggedUser] = useState(null);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    country: "United Arab Emirates",
    city: "Dubai",
    address: "",
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem("aviorr_user");
      if (!raw) return;
      const u = JSON.parse(raw);
      if (!u || !u.email) return;
      setLoggedUser(u);

      const matchedCountry = allCountries.find(
        (c) =>
          c.name.toLowerCase() === (u.country || "").trim().toLowerCase() ||
          c.isoCode.toLowerCase() === (u.country || "").trim().toLowerCase()
      );
      const nextCode = matchedCountry ? matchedCountry.isoCode : "AE";
      const nextStates = State.getStatesOfCountry(nextCode);
      const matchedState = nextStates.find(
        (s) => s.name.toLowerCase() === (u.city || "").trim().toLowerCase()
      );
      setCountryCode(nextCode);
      setCustomer({
        name: `${u.firstName || ""} ${u.lastName || ""}`.trim(),
        email: u.email || "",
        phone: `${u.countryCode || ""}${u.phone || ""}`.trim(),
        country: matchedCountry ? matchedCountry.name : "United Arab Emirates",
        city: matchedState
          ? matchedState.name
          : u.city || (nextCode === "AE" ? "Dubai" : nextStates[0]?.name || ""),
        address: u.fullAddress || "",
      });
    } catch {
      // ignore invalid localStorage
    }
  }, [allCountries]);

  useEffect(() => {
    if (cancelled && cancelledOrderId) {
      fetch("/api/checkout", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "cancel", orderId: cancelledOrderId }),
      }).catch(() => {});
    }
  }, [cancelled, cancelledOrderId]);

  const handleCountryChange = (code) => {
    setCountryCode(code);
    const found = allCountries.find((c) => c.isoCode === code);
    const nextStates = State.getStatesOfCountry(code);
    const defaultCity =
      code === "AE"
        ? "Dubai"
        : nextStates.length > 0
        ? nextStates[0].name
        : "";
    setCustomer((prev) => ({
      ...prev,
      country: found ? found.name : code,
      city: defaultCity,
    }));
  };

  useEffect(() => {
    if (isDirect) {
      try {
        const direct = JSON.parse(
          localStorage.getItem("aviorr_direct_checkout") || "[]"
        );
        setItems(Array.isArray(direct) ? direct : []);
        return;
      } catch {
        setItems([]);
        return;
      }
    }
    setItems(cartItems);
  }, [isDirect, cartItems]);

  const subtotal = items.reduce(
    (s, i) => s + (Number(i.price) || 0) * (Number(i.quantity) || 1),
    0
  );
  const finalTotal = appliedPromo ? Number(appliedPromo.discountedTotal) : subtotal;

  const handleVerifyPromo = async () => {
    setPromoError("");
    if (!promoCode.trim()) {
      setPromoError("Please enter a promocode.");
      return;
    }
    setVerifyingPromo(true);
    try {
      const res = await fetch("/api/promocodes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify",
          code: promoCode.trim(),
          items,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setAppliedPromo(null);
        throw new Error(data.error || "Invalid promocode.");
      }
      setAppliedPromo(data);
      setPromoCode(data.code);
    } catch (err) {
      setPromoError(err.message || "Invalid promocode.");
    } finally {
      setVerifyingPromo(false);
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer,
          items,
          paymentMethod,
          promocode: appliedPromo?.code || "",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setError(err.message || "Unable to process checkout.");
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="cs-page">
        <div className="cs-container">
          <div className="cs-header">
            <p className="auth-eyebrow">
              {loggedUser ? "ACCOUNT CHECKOUT" : "GUEST CHECKOUT"}
            </p>
            <h1>Delivery &amp; Payment</h1>
            {loggedUser && (
              <p style={{ fontSize: 13, color: "#555", marginTop: 6 }}>
                Signed in as <strong>{loggedUser.email}</strong> — your saved delivery details are pre-filled (editable).
              </p>
            )}
            {cancelled && (
              <p className="auth-error" style={{ marginTop: 12 }}>
                Payment was cancelled. You can retry below.
              </p>
            )}
          </div>

          {items.length === 0 ? (
            <div className="cs-form-card">
              <p>No items selected for checkout.</p>
              <Link href="/all-products" className="auth-submit-btn pd-card-link-btn" style={{ paddingTop: 12 }}>
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="cs-grid">
              <form className="cs-form-card" onSubmit={handleCheckout}>
                <h2>Delivery Information</h2>
                {error && <p className="auth-error">{error}</p>}

                <div className="auth-field">
                  <label htmlFor="chk-name">Full Name</label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="Your full name"
                  />
                </div>

                <div className="auth-grid-2">
                  <div className="auth-field">
                    <label htmlFor="chk-email">Email ID</label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="auth-field">
                    <label htmlFor="chk-phone">Phone Number</label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      placeholder="+971 50 123 4567"
                    />
                  </div>
                </div>

                <div className="auth-grid-2">
                  <div className="auth-field">
                    <label htmlFor="chk-country">Country</label>
                    <select
                      id="chk-country"
                      required
                      value={countryCode}
                      onChange={(e) => handleCountryChange(e.target.value)}
                    >
                      {allCountries.map((c) => (
                        <option key={c.isoCode} value={c.isoCode}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="chk-city">State / Emirate / City</label>
                    {statesForCountry.length > 0 ? (
                      <select
                        id="chk-city"
                        required
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                      >
                        {statesForCountry.map((st) => (
                          <option key={`${st.countryCode}-${st.isoCode}`} value={st.name}>
                            {st.name}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id="chk-city"
                        type="text"
                        required
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                        placeholder="Enter state or city"
                      />
                    )}
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="chk-addr">Full Delivery Address</label>
                  <textarea
                    id="chk-addr"
                    rows={3}
                    required
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder="Building, Street, Apartment / Villa No."
                  />
                </div>

                <div className="admin-sub-section">
                  <h3>Payment Method</h3>
                  <div className="admin-toggle-card" style={{ cursor: "default" }}>
                    <FiCreditCard size={16} />
                    <span>Online Payment (Stripe Secure Card Checkout)</span>
                  </div>
                </div>

                <button type="submit" disabled={loading} className="auth-submit-btn">
                  <FiLock size={14} style={{ marginRight: 6 }} />
                  {loading
                    ? "Processing..."
                    : `Pay ${formatINR(finalTotal)} with Stripe`}
                </button>
              </form>

              <aside className="cs-info-card">
                <h2>Order Summary</h2>
                <div className="cart-items-list">
                  {items.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="cart-item-row">
                      <div className="cart-item-img-wrap">
                        <img src={item.image} alt={item.name} className="cart-item-img" />
                      </div>
                      <div className="cart-item-info">
                        <p className="cart-item-title">{item.name}</p>
                        <p className="cart-item-size">
                          {item.size || "100ml"} × {item.quantity || 1}
                        </p>
                      </div>
                      <strong>
                        {formatINR((Number(item.price) || 0) * (Number(item.quantity) || 1))}
                      </strong>
                    </div>
                  ))}
                </div>
                {promoEnabled && (
                  <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #eee" }}>
                    <label
                      htmlFor="chk-promo"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 13,
                        fontWeight: 600,
                        marginBottom: 8,
                        color: "#111",
                      }}
                    >
                      <FiTag size={14} />
                      <span>Promocode</span>
                    </label>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        id="chk-promo"
                        type="text"
                        value={promoCode}
                        disabled={Boolean(appliedPromo)}
                        onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                        placeholder="Enter promocode (e.g. AVIORR50)"
                        style={{
                          flex: 1,
                          padding: "9px 12px",
                          border: "1px solid #d1d5db",
                          borderRadius: 8,
                          fontSize: 13,
                        }}
                      />
                      {appliedPromo ? (
                        <button
                          type="button"
                          className="admin-small-btn"
                          onClick={() => {
                            setAppliedPromo(null);
                            setPromoCode("");
                            setPromoError("");
                          }}
                        >
                          Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="admin-primary-btn"
                          disabled={verifyingPromo}
                          onClick={handleVerifyPromo}
                          style={{ padding: "8px 16px" }}
                        >
                          {verifyingPromo ? "Checking..." : "Verify"}
                        </button>
                      )}
                    </div>
                    {promoError && (
                      <p style={{ color: "#b91c1c", fontSize: 12, margin: "6px 0 0" }}>
                        {promoError}
                      </p>
                    )}
                    {appliedPromo && (
                      <p style={{ color: "#15803d", fontSize: 12, fontWeight: 600, margin: "6px 0 0" }}>
                        {appliedPromo.code} applied! You save {formatINR(appliedPromo.discountAmount)}.
                      </p>
                    )}
                  </div>
                )}

                <div className="cart-total-row" style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #eee" }}>
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {appliedPromo && (
                  <div className="cart-total-row" style={{ color: "#15803d", fontSize: 14 }}>
                    <span>Discount ({appliedPromo.code})</span>
                    <span>- {formatINR(appliedPromo.discountAmount)}</span>
                  </div>
                )}
                <div className="cart-total-row" style={{ marginTop: 6 }}>
                  <span>Total</span>
                  <strong>{formatINR(finalTotal)}</strong>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="admin-loading">Loading Checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
