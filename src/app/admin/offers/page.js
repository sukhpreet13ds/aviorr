"use client";

import { useEffect, useState } from "react";
import { FiClock, FiMail, FiSearch, FiUpload, FiX } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";
import { fetchProducts } from "@/lib/api";

export default function AdminOffersPage() {
  const [marqueeEnabled, setMarqueeEnabled] = useState(true);
  const [marqueeText, setMarqueeText] = useState(
    "Black Friday Sale is LIVE! Grab the Deals Before 30 Nov"
  );
  const [toast, setToast] = useState("");

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then((list) =>
      setProducts(
        list.map((p) => ({
          ...p,
          offerEnabled: Boolean(p.offerEnabled),
          offerLine: p.offerLine || p.discountLabel || "",
          offerDiscount: Number(p.offerDiscount) || parseInt(p.discountLabel, 10) || 20,
          days: p.offerDays ?? 2,
          time: p.offerTime || "12:00",
          offerEndsAt: p.offerEndsAt || null,
        }))
      )
    );
  }, []);
  const [modalProduct, setModalProduct] = useState(null);
  const [slides, setSlides] = useState([
    "/assets/slide1.jpg",
    "/assets/slide2.jpg",
    "/assets/slide3.jpg",
  ]);
  const [slidesEnabled, setSlidesEnabled] = useState(true);

  useEffect(() => {
    fetch("/api/website-settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d?.settings) {
          if (typeof d.settings.offerSlidesEnabled === "boolean") {
            setSlidesEnabled(d.settings.offerSlidesEnabled);
          }
          if (Array.isArray(d.settings.offerSlides)) {
            setSlides(d.settings.offerSlides);
          }
        }
      })
      .catch(() => {});
  }, []);
  const [notifySubject, setNotifySubject] = useState("");
  const [notifyBody, setNotifyBody] = useState("");
  const [recipientMode, setRecipientMode] = useState("all");
  const [recipientsList, setRecipientsList] = useState([]);
  const [selectedEmails, setSelectedEmails] = useState([]);
  const [recipientSearch, setRecipientSearch] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth", { cache: "no-store" })
        .then((r) => r.json())
        .then((d) => (Array.isArray(d.customers) ? d.customers : []))
        .catch(() => []),
      fetch("/api/newsletter", { cache: "no-store" })
        .then((r) => r.json())
        .then((d) => (Array.isArray(d.subscribers) ? d.subscribers : []))
        .catch(() => []),
    ]).then(([customers, subscribers]) => {
      const map = new Map();
      customers.forEach((c) => {
        const email = String(c.email || "").trim().toLowerCase();
        if (!email) return;
        const name = `${c.firstName || ""} ${c.lastName || ""}`.trim();
        if (!map.has(email)) {
          map.set(email, { email, name: name || "Customer", type: "Customer" });
        }
      });
      subscribers.forEach((s) => {
        const email = String(s.email || "").trim().toLowerCase();
        if (!email) return;
        if (map.has(email)) {
          const existing = map.get(email);
          map.set(email, { ...existing, type: "Customer & Subscriber" });
        } else {
          map.set(email, { email, name: "Newsletter Subscriber", type: "Subscriber" });
        }
      });
      setRecipientsList(Array.from(map.values()));
    });
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aviorr_marquee_config");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.enabled === "boolean") setMarqueeEnabled(parsed.enabled);
        if (parsed.text) setMarqueeText(parsed.text);
      }
    } catch {
      // ignore
    }
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const saveMarquee = async (e) => {
    e.preventDefault();
    let textAr = "";
    try {
      const tr = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: marqueeText }),
      });
      const trData = await tr.json();
      if (trData?.textAr) textAr = trData.textAr;
    } catch {
      // ignore translation failure
    }
    try {
      localStorage.setItem(
        "aviorr_marquee_config",
        JSON.stringify({ enabled: marqueeEnabled, text: marqueeText, textAr })
      );
      window.dispatchEvent(new Event("aviorr-marquee-update"));
    } catch {
      // ignore
    }
    showToast("Top marquee updated on website.");
  };

  const saveProductOffer = async (e) => {
    e.preventDefault();
    if (!modalProduct) return;
    const daysNum = Math.max(0, Number(modalProduct.days) || 0);
    const [hhStr, mmStr] = String(modalProduct.time || "00:00").split(":");
    const hoursNum = Math.max(0, parseInt(hhStr, 10) || 0);
    const minsNum = Math.max(0, parseInt(mmStr, 10) || 0);
    const durationMs = ((daysNum * 24 + hoursNum) * 60 + minsNum) * 60 * 1000;
    const offerEndsAt = new Date(
      Date.now() + (durationMs > 0 ? durationMs : 60 * 60 * 1000)
    ).toISOString();

    try {
      const res = await fetch("/api/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: modalProduct.id,
          offerEnabled: true,
          offerLine: modalProduct.offerLine,
          offerDiscount: modalProduct.offerDiscount,
          offerDays: daysNum,
          offerTime: modalProduct.time || "12:00",
          offerEndsAt,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save offer");
      setProducts((prev) =>
        prev.map((p) =>
          p.id === modalProduct.id
            ? {
                ...p,
                ...modalProduct,
                offerEnabled: true,
                days: daysNum,
                offerEndsAt,
              }
            : p
        )
      );
      setModalProduct(null);
      showToast("Product offer enabled and saved.");
    } catch (err) {
      showToast(err.message || "Failed to update product offer.");
    }
  };

  const disableProductOffer = async (productId) => {
    try {
      const res = await fetch("/api/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: productId,
          offerEnabled: false,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to disable offer");
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, offerEnabled: false } : p))
      );
      if (modalProduct?.id === productId) {
        setModalProduct(null);
      }
      showToast("Product offer disabled.");
    } catch (err) {
      showToast(err.message || "Failed to disable product offer.");
    }
  };

  const saveSlidesConfig = async (nextSlides, nextEnabled) => {
    try {
      const res = await fetch("/api/website-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          offerSlides: nextSlides,
          offerSlidesEnabled: nextEnabled,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save slides");
      if (Array.isArray(data?.settings?.offerSlides)) {
        setSlides(data.settings.offerSlides);
      }
      if (typeof data?.settings?.offerSlidesEnabled === "boolean") {
        setSlidesEnabled(data.settings.offerSlidesEnabled);
      }
      showToast("Offer slides updated.");
    } catch (err) {
      showToast(err.message || "Failed to update offer slides.");
    }
  };

  return (
    <AdminShell title="Offers & Promotions">
      {toast && <div className="admin-toast-popup">{toast}</div>}

      {/* 1. Workable Top Marquee Line Control */}
      <form className="admin-form-card" onSubmit={saveMarquee}>
        <h2>Top Website Marquee Line (Live)</h2>
        <div className="admin-form-grid-2">
          <label className="admin-toggle-card">
            <input
              type="checkbox"
              checked={marqueeEnabled}
              onChange={(e) => setMarqueeEnabled(e.target.checked)}
            />
            <span>Enable Top Marquee Bar</span>
          </label>

          <div className="auth-field">
            <label htmlFor="marquee-text">Marquee Text</label>
            <input
              id="marquee-text"
              type="text"
              value={marqueeText}
              onChange={(e) => setMarqueeText(e.target.value)}
              placeholder="Enter announcement text..."
            />
          </div>
        </div>
        <button type="submit" className="auth-submit-btn admin-save-product-btn">
          Save Marquee
        </button>
      </form>

      {/* 2. Active Products Offers Table */}
      <div className="admin-table-card">
        <h2 style={{ marginBottom: 14, fontSize: 18 }}>Active Product Offers</h2>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Offer Line</th>
                <th>Countdown</th>
                <th>Offer Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="admin-product-cell">
                      <img src={item.image} alt={item.name} className="admin-table-thumb" />
                      <strong>{item.name}</strong>
                    </div>
                  </td>
                  <td>{formatINR(item.price)}</td>
                  <td>{item.offerLine}</td>
                  <td>
                    <span className="admin-countdown-badge">
                      <FiClock size={13} /> {item.days}d : {item.time}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`admin-status-pill ${
                        item.offerEnabled ? "is-active" : "is-draft"
                      }`}
                    >
                      {item.offerEnabled ? "Enabled" : "Disabled"}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="admin-small-btn"
                        onClick={() => setModalProduct({ ...item })}
                      >
                        {item.offerEnabled ? "Edit Offer" : "Enable Offer"}
                      </button>
                      {item.offerEnabled && (
                        <button
                          type="button"
                          className="admin-small-btn"
                          style={{ color: "#b91c1c", borderColor: "#fecaca" }}
                          onClick={() => disableProductOffer(item.id)}
                        >
                          Disable
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Home Slides Upload */}
      <div className="admin-form-card">
        <h2>Home Page Offer Slides</h2>
        <label className="admin-toggle-card" style={{ marginBottom: 12 }}>
          <input
            type="checkbox"
            checked={slidesEnabled}
            onChange={(e) => {
              const nextEnabled = e.target.checked;
              setSlidesEnabled(nextEnabled);
              saveSlidesConfig(slides, nextEnabled);
            }}
          />
          <span>Show Offer Slides on Home Page</span>
        </label>
        <label className="admin-file-drop">
          <FiUpload size={16} />
          <span>Upload New Slide Image</span>
          <input
            type="file"
            accept="image/*,.webp"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                const fd = new FormData();
                fd.append("offerSlideFile", f);
                fd.append(
                  "settings",
                  JSON.stringify({
                    offerSlides: slides,
                    offerSlidesEnabled: slidesEnabled,
                  })
                );
                const res = await fetch("/api/website-settings", {
                  method: "POST",
                  body: fd,
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || "Failed to upload slide");
                if (Array.isArray(data?.settings?.offerSlides)) {
                  setSlides(data.settings.offerSlides);
                }
                showToast("Slide uploaded and saved.");
              } catch (err) {
                showToast(err.message || "Failed to upload slide.");
              }
            }}
          />
        </label>
        <div className="admin-mini-previews">
          {slides.map((src, i) => (
            <div key={`${src}-${i}`} className="admin-mini-preview-item">
              <img src={src} alt={`Slide ${i + 1}`} className="admin-slide-thumb" />
              <button
                type="button"
                className="admin-mini-remove"
                onClick={() => {
                  const nextSlides = slides.filter((_, idx) => idx !== i);
                  setSlides(nextSlides);
                  saveSlidesConfig(nextSlides, slidesEnabled);
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Send Offer Email Notification */}
      <form
        className="admin-form-card"
        onSubmit={async (e) => {
          e.preventDefault();
          if (recipientMode === "selected" && selectedEmails.length === 0) {
            showToast("Please select at least one customer.");
            return;
          }
          setSendingEmail(true);
          try {
            const res = await fetch("/api/broadcast", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                subject: notifySubject,
                message: notifyBody,
                recipientMode,
                selectedEmails: recipientMode === "selected" ? selectedEmails : undefined,
              }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to send");
            setNotifySubject("");
            setNotifyBody("");
            showToast(data.message || "Offer emails sent.");
          } catch (err) {
            showToast(err.message || "Failed to send offer emails.");
          } finally {
            setSendingEmail(false);
          }
        }}
      >
        <h2>Send Offer Notification to Customers</h2>

        <div className="auth-field">
          <label>Recipients</label>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <label className="admin-toggle-card" style={{ margin: 0, flex: "1 1 220px" }}>
              <input
                type="radio"
                name="recipientMode"
                value="all"
                checked={recipientMode === "all"}
                onChange={() => setRecipientMode("all")}
                style={{width: "10px"}}
              />
              <span>All Customers &amp; Subscribers ({recipientsList.length})</span>
            </label>
            <label className="admin-toggle-card" style={{ margin: 0, flex: "1 1 220px" }}>
              <input
                type="radio"
                name="recipientMode"
                value="selected"
                checked={recipientMode === "selected"}
                onChange={() => setRecipientMode("selected")}
                style={{width: "10px"}}
              />
              <span>Specific Customers ({selectedEmails.length} selected)</span>
            </label>
          </div>
        </div>

        {recipientMode === "selected" && (
          <div
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              padding: "12px",
              background: "#f8fafc",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                marginBottom: "10px",
                flexWrap: "wrap",
              }}
            >
              <div className="admin-search-box" style={{ flex: "1 1 220px", background: "#fff" }}>
                <FiSearch size={15} />
                <input
                  type="text"
                  value={recipientSearch}
                  onChange={(e) => setRecipientSearch(e.target.value)}
                  placeholder="Search by name or email..."
                />
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  className="admin-small-btn"
                  onClick={() => {
                    const q = recipientSearch.trim().toLowerCase();
                    const visible = recipientsList
                      .filter(
                        (r) =>
                          !q ||
                          r.email.includes(q) ||
                          r.name.toLowerCase().includes(q)
                      )
                      .map((r) => r.email);
                    setSelectedEmails((prev) => Array.from(new Set([...prev, ...visible])));
                  }}
                >
                  Select All
                </button>
                <button
                  type="button"
                  className="admin-small-btn"
                  onClick={() => setSelectedEmails([])}
                >
                  Clear
                </button>
              </div>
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
              {recipientsList.length === 0 ? (
                <p style={{ fontSize: 13, color: "#64748b", margin: "8px 0" }}>
                  No customers or subscribers found.
                </p>
              ) : (
                recipientsList
                  .filter((r) => {
                    const q = recipientSearch.trim().toLowerCase();
                    if (!q) return true;
                    return r.email.includes(q) || r.name.toLowerCase().includes(q);
                  })
                  .map((r) => {
                    const checked = selectedEmails.includes(r.email);
                    return (
                      <label
                        key={r.email}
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
                                setSelectedEmails((prev) => [...prev, r.email]);
                              } else {
                                setSelectedEmails((prev) =>
                                  prev.filter((item) => item !== r.email)
                                );
                              }
                            }}
                          />
                          <span>
                            <strong>{r.name}</strong> — {r.email}
                          </span>
                        </span>
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            padding: "2px 8px",
                            borderRadius: "999px",
                            background: r.type === "Subscriber" ? "#fef3c7" : "#e0f2fe",
                            color: r.type === "Subscriber" ? "#b45309" : "#0369a1",
                          }}
                        >
                          {r.type}
                        </span>
                      </label>
                    );
                  })
              )}
            </div>
          </div>
        )}

        <div className="auth-field">
          <label htmlFor="offer-email-subj">Email Subject</label>
          <input
            id="offer-email-subj"
            type="text"
            required
            value={notifySubject}
            onChange={(e) => setNotifySubject(e.target.value)}
            placeholder="e.g. Exclusive 25% OFF on Aviorr Fragrances"
          />
        </div>
        <div className="auth-field">
          <label htmlFor="offer-email-body">Email Message</label>
          <textarea
            id="offer-email-body"
            rows={3}
            required
            value={notifyBody}
            onChange={(e) => setNotifyBody(e.target.value)}
            placeholder="Write offer details to email customers..."
          />
        </div>
        <button
          type="submit"
          className="admin-primary-btn"
          style={{ width: "fit-content" }}
          disabled={sendingEmail}
        >
          <FiMail size={15} />
          <span>{sendingEmail ? "Sending..." : "Send Email Notification"}</span>
        </button>
      </form>

      {/* Product Offer Modal */}
      {modalProduct && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setModalProduct(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>Configure Offer — {modalProduct.name}</h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setModalProduct(null)}
              >
                <FiX size={16} />
              </button>
            </div>
            <form onSubmit={saveProductOffer} className="auth-form">
              <div className="auth-field">
                <label>Offer Line</label>
                <input
                  type="text"
                  required
                  value={modalProduct.offerLine}
                  onChange={(e) =>
                    setModalProduct({ ...modalProduct, offerLine: e.target.value })
                  }
                />
              </div>
              <div className="auth-field">
                <label>Discount (%)</label>
                <input
                  type="number"
                  min={1}
                  max={90}
                  value={modalProduct.offerDiscount}
                  onChange={(e) =>
                    setModalProduct({
                      ...modalProduct,
                      offerDiscount: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div className="auth-grid-2">
                <div className="auth-field">
                  <label>Deadline (Days)</label>
                  <input
                    type="number"
                    min={0}
                    value={modalProduct.days}
                    onChange={(e) =>
                      setModalProduct({
                        ...modalProduct,
                        days: Number(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="auth-field">
                  <label>Deadline (Time)</label>
                  <input
                    type="time"
                    value={modalProduct.time}
                    onChange={(e) =>
                      setModalProduct({ ...modalProduct, time: e.target.value })
                    }
                  />
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button type="submit" className="auth-submit-btn" style={{ flex: 1 }}>
                  Save &amp; Enable Offer
                </button>
                {modalProduct.offerEnabled && (
                  <button
                    type="button"
                    className="admin-small-btn"
                    style={{
                      color: "#b91c1c",
                      borderColor: "#fecaca",
                      padding: "10px 16px",
                    }}
                    onClick={() => disableProductOffer(modalProduct.id)}
                  >
                    Disable Offer
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
