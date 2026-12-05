"use client";

import { useEffect, useState } from "react";
import { FiClock, FiMail, FiUpload, FiX } from "react-icons/fi";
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
          offerEnabled: false,
          offerLine: p.offerLine || p.discountLabel || "",
          offerDiscount: parseInt(p.discountLabel, 10) || 20,
          days: 2,
          time: "12:00",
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
  const [notifySubject, setNotifySubject] = useState("");
  const [notifyBody, setNotifyBody] = useState("");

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

  const saveMarquee = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        "aviorr_marquee_config",
        JSON.stringify({ enabled: marqueeEnabled, text: marqueeText })
      );
      window.dispatchEvent(new Event("aviorr-marquee-update"));
    } catch {
      // ignore
    }
    showToast("Top marquee updated on website.");
  };

  const saveProductOffer = (e) => {
    e.preventDefault();
    if (!modalProduct) return;
    setProducts((prev) =>
      prev.map((p) =>
        p.id === modalProduct.id ? { ...modalProduct, offerEnabled: true } : p
      )
    );
    setModalProduct(null);
    showToast("Product offer updated.");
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
                    <button
                      type="button"
                      className="admin-small-btn"
                      onClick={() => setModalProduct({ ...item })}
                    >
                      {item.offerEnabled ? "Edit Offer" : "Enable Offer"}
                    </button>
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
        <label className="admin-file-drop">
          <FiUpload size={16} />
          <span>Upload New Slide Image</span>
          <input
            type="file"
            accept="image/*,.webp"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                setSlides((prev) => [...prev, URL.createObjectURL(f)]);
                showToast("Slide preview added.");
              }
            }}
          />
        </label>
        <div className="admin-mini-previews">
          {slides.map((src, i) => (
            <div key={i} className="admin-mini-preview-item">
              <img src={src} alt={`Slide ${i + 1}`} className="admin-slide-thumb" />
              <button
                type="button"
                className="admin-mini-remove"
                onClick={() => setSlides((prev) => prev.filter((_, idx) => idx !== i))}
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
          try {
            const res = await fetch("/api/broadcast", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                subject: notifySubject,
                message: notifyBody,
              }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to send");
            setNotifySubject("");
            setNotifyBody("");
            showToast(data.message || "Offer emails sent to all customers.");
          } catch (err) {
            showToast(err.message || "Failed to send offer emails.");
          }
        }}
      >
        <h2>Send Offer Notification to Customers</h2>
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
        <button type="submit" className="admin-primary-btn" style={{ width: "fit-content" }}>
          <FiMail size={15} />
          <span>Send Email Notification</span>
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
              <button type="submit" className="auth-submit-btn">
                Save &amp; Enable Offer
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
