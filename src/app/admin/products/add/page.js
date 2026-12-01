"use client";

import { useState } from "react";
import { FiPlus, FiTrash2, FiUpload } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";

const DEFAULT_SIZES = ["20ml", "50ml", "100ml"];

export default function AdminAddProductPage() {
  const [showImport, setShowImport] = useState(false);
  const [importFileName, setImportFileName] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Car Diffusers");
  const [status, setStatus] = useState("Active");
  const [offerLine, setOfferLine] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");

  const [sizes, setSizes] = useState({
    "20ml": { enabled: true, price: "" },
    "50ml": { enabled: true, price: "" },
    "100ml": { enabled: true, price: "" },
  });
  const [customEnabled, setCustomEnabled] = useState(false);
  const [customSizes, setCustomSizes] = useState([{ label: "", price: "" }]);

  const [mainImagePreview, setMainImagePreview] = useState("");
  const [miniPreviews, setMiniPreviews] = useState([]);

  const [paragraph, setParagraph] = useState("");
  const [bullets, setBullets] = useState([""]);
  const [specs, setSpecs] = useState([{ label: "Fragrance Family", value: "" }]);

  const [isFeatured, setIsFeatured] = useState(false);
  const [isPopular, setIsPopular] = useState(false);
  const [enableReview, setEnableReview] = useState(true);
  const [ratingValue, setRatingValue] = useState("4.5");

  const numPrice = parseFloat(price) || 0;
  const numOrig = parseFloat(originalPrice) || 0;
  const calcDiscount = () =>
    numOrig > 0 && numOrig > numPrice
      ? Math.round(((numOrig - numPrice) / numOrig) * 100)
      : 0;
  const discountPct = calcDiscount();

  const numericRating = Math.max(1, Math.min(5, parseFloat(ratingValue) || 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedMsg("Product saved with auto-generated Arabic translation (ready for backend).");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  return (
    <AdminShell title="Add Product">
      <div className="admin-add-header">
        <button
          type="button"
          className="admin-secondary-btn"
          onClick={() => setShowImport((s) => !s)}
        >
          <FiUpload size={16} />
          <span>Import Products (XLSX / CSV)</span>
        </button>
      </div>

      {showImport && (
        <div className="admin-import-box">
          <h3>Bulk Import Products</h3>
          <p>Upload an .xlsx or .csv file to import multiple products at once.</p>
          <label className="admin-file-drop">
            <FiUpload size={18} />
            <span>{importFileName || "Choose .xlsx or .csv file"}</span>
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setImportFileName(f.name);
              }}
            />
          </label>
        </div>
      )}

      {savedMsg && (
        <div className="admin-toast-popup" role="status">
          {savedMsg}
        </div>
      )}

      <form className="admin-form-card" onSubmit={handleSubmit}>

        {/* Basic Details */}
        <div className="admin-form-grid-3">
          <div className="auth-field">
            <label htmlFor="ap-title">Product Title</label>
            <input
              id="ap-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Apex Prime"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="ap-cat">Category</label>
            <select
              id="ap-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {["Car Diffusers", "Fragrances"].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="auth-field">
            <label htmlFor="ap-status">Status</label>
            <select
              id="ap-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        {/* Pricing & Auto Discount */}
        <div className="admin-form-grid-4">
          <div className="auth-field">
            <label htmlFor="ap-price">Price (AED)</label>
            <input
              id="ap-price"
              type="number"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="2099"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="ap-orig">Original / Line-Through Price (AED)</label>
            <input
              id="ap-orig"
              type="number"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              placeholder="2799"
            />
          </div>

          <div className="auth-field">
            <label>Auto Discount (%)</label>
            <div className="admin-discount-row">
              <input
                type="text"
                readOnly
                value={`${discountPct}% OFF`}
                className="account-disabled-input"
              />
              <button
                type="button"
                className="admin-small-btn"
                onClick={() => setPrice((p) => p)}
              >
                Calculate
              </button>
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="ap-offer">Offer Line</label>
            <input
              id="ap-offer"
              type="text"
              value={offerLine}
              onChange={(e) => setOfferLine(e.target.value)}
              placeholder="e.g. Black Friday Deal"
            />
          </div>
        </div>

        {/* Sizes & Per-ml Price */}
        <div className="admin-sub-section">
          <h3>Sizes &amp; Pricing</h3>
          <div className="admin-sizes-grid">
            {DEFAULT_SIZES.map((sz) => (
              <div key={sz} className="admin-size-row">
                <label className="ap-filter-check">
                  <input
                    type="checkbox"
                    checked={sizes[sz].enabled}
                    onChange={(e) =>
                      setSizes((prev) => ({
                        ...prev,
                        [sz]: { ...prev[sz], enabled: e.target.checked },
                      }))
                    }
                  />
                  <span>{sz}</span>
                </label>
                {sizes[sz].enabled && (
                  <input
                    type="number"
                    placeholder={`Price for ${sz} (AED)`}
                    value={sizes[sz].price}
                    onChange={(e) =>
                      setSizes((prev) => ({
                        ...prev,
                        [sz]: { ...prev[sz], price: e.target.value },
                      }))
                    }
                  />
                )}
              </div>
            ))}

            <div className="admin-size-row">
              <div className="admin-sub-head">
                <label className="ap-filter-check">
                  <input
                    type="checkbox"
                    checked={customEnabled}
                    onChange={(e) => setCustomEnabled(e.target.checked)}
                  />
                  <span>Custom Sizes</span>
                </label>
                {customEnabled && (
                  <button
                    type="button"
                    className="admin-small-btn"
                    onClick={() =>
                      setCustomSizes((prev) => [...prev, { label: "", price: "" }])
                    }
                  >
                    <FiPlus size={13} /> Add More
                  </button>
                )}
              </div>
              {customEnabled &&
                customSizes.map((cs, idx) => (
                  <div key={idx} className="admin-custom-size-inputs">
                    <input
                      type="text"
                      placeholder="Size (e.g. 200ml)"
                      value={cs.label}
                      onChange={(e) =>
                        setCustomSizes((prev) =>
                          prev.map((x, i) =>
                            i === idx ? { ...x, label: e.target.value } : x
                          )
                        )
                      }
                    />
                    <input
                      type="number"
                      placeholder="Price (AED)"
                      value={cs.price}
                      onChange={(e) =>
                        setCustomSizes((prev) =>
                          prev.map((x, i) =>
                            i === idx ? { ...x, price: e.target.value } : x
                          )
                        )
                      }
                    />
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Images Upload */}
        <div className="admin-form-grid-2">
          <div className="auth-field">
            <label>Main Image</label>
            <label className="admin-file-drop">
              <FiUpload size={16} />
              <span>Upload Main Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setMainImagePreview(URL.createObjectURL(f));
                }}
              />
            </label>
            {mainImagePreview && (
              <img src={mainImagePreview} alt="Main preview" className="admin-img-preview" />
            )}
          </div>

          <div className="auth-field">
            <label>Mini Images</label>
            <label className="admin-file-drop">
              <FiUpload size={16} />
              <span>Add Mini Images</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  const urls = files.map((f) => URL.createObjectURL(f));
                  setMiniPreviews((prev) => [...prev, ...urls]);
                }}
              />
            </label>
            {miniPreviews.length > 0 && (
              <div className="admin-mini-previews">
                {miniPreviews.map((src, i) => (
                  <div key={i} className="admin-mini-preview-item">
                    <img src={src} alt={`Mini ${i + 1}`} className="admin-img-preview-sm" />
                    <button
                      type="button"
                      className="admin-mini-remove"
                      aria-label="Remove image"
                      onClick={() =>
                        setMiniPreviews((prev) => prev.filter((_, idx) => idx !== i))
                      }
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Paragraph Description */}
        <div className="auth-field">
          <label htmlFor="ap-desc">
            Product Paragraph Description (Arabic translation auto-generated on save)
          </label>
          <textarea
            id="ap-desc"
            rows={3}
            value={paragraph}
            onChange={(e) => setParagraph(e.target.value)}
            placeholder="Write detailed product description..."
          />
        </div>

        {/* Bullet Points */}
        <div className="admin-sub-section">
          <div className="admin-sub-head">
            <h3>Bullet Points</h3>
            <button
              type="button"
              className="admin-small-btn"
              onClick={() => setBullets((b) => [...b, ""])}
            >
              <FiPlus size={14} /> Add Bullet
            </button>
          </div>
          {bullets.map((b, i) => (
            <div key={i} className="admin-dynamic-row">
              <input
                type="text"
                value={b}
                onChange={(e) =>
                  setBullets((prev) => prev.map((x, idx) => (idx === i ? e.target.value : x)))
                }
                placeholder={`Bullet point ${i + 1}`}
              />
              {bullets.length > 1 && (
                <button
                  type="button"
                  className="admin-icon-btn is-danger"
                  onClick={() => setBullets((prev) => prev.filter((_, idx) => idx !== i))}
                >
                  <FiTrash2 size={14} />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Tabular Specifications */}
        <div className="admin-sub-section">
          <div className="admin-sub-head">
            <h3>Product Information (Tabular)</h3>
            <button
              type="button"
              className="admin-small-btn"
              onClick={() => setSpecs((s) => [...s, { label: "", value: "" }])}
            >
              <FiPlus size={14} /> Add Row
            </button>
          </div>
          {specs.map((row, i) => (
            <div key={i} className="admin-dynamic-row-2">
              <input
                type="text"
                value={row.label}
                onChange={(e) =>
                  setSpecs((prev) =>
                    prev.map((x, idx) => (idx === i ? { ...x, label: e.target.value } : x))
                  )
                }
                placeholder="Specification (e.g. Top Notes)"
              />
              <input
                type="text"
                value={row.value}
                onChange={(e) =>
                  setSpecs((prev) =>
                    prev.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x))
                  )
                }
                placeholder="Value (e.g. Bergamot, Saffron)"
              />
              {specs.length > 1 && (
                <button
                  type="button"
                  className="admin-icon-btn is-danger"
                  onClick={() => setSpecs((prev) => prev.filter((_, idx) => idx !== i))}
                >
                  <FiTrash2 size={14} />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Visibility Toggles & Non-Editable Star Rating */}
        <div className="admin-form-grid-3">
          <label className="admin-toggle-card">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            <span>Show in Featured Products</span>
          </label>

          <label className="admin-toggle-card">
            <input
              type="checkbox"
              checked={isPopular}
              onChange={(e) => setIsPopular(e.target.checked)}
            />
            <span>Show in Popular Products</span>
          </label>

          <label className="admin-toggle-card">
            <input
              type="checkbox"
              checked={enableReview}
              onChange={(e) => setEnableReview(e.target.checked)}
            />
            <span>Enable Product Review</span>
          </label>

          {enableReview && (
            <div className="auth-field">
              <label htmlFor="ap-rating">Product Rating (1 – 5, e.g. 2.5)</label>
              <div className="admin-rating-input-row">
                <input
                  id="ap-rating"
                  type="number"
                  min={1}
                  max={5}
                  step={0.5}
                  value={ratingValue}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    if (e.target.value === "") {
                      setRatingValue("");
                    } else if (!Number.isNaN(v)) {
                      setRatingValue(String(Math.max(1, Math.min(5, v))));
                    }
                  }}
                />
                <div className="admin-stars-preview" aria-label={`Rating ${numericRating} out of 5`}>
                  {[1, 2, 3, 4, 5].map((n) => {
                    const full = numericRating >= n;
                    const half = !full && numericRating >= n - 0.5;
                    return (
                      <span
                        key={n}
                        className={`admin-star-glyph ${
                          full ? "is-full" : half ? "is-half" : ""
                        }`}
                      >
                        ★
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        <button type="submit" className="auth-submit-btn admin-save-product-btn">
          Save Product
        </button>
      </form>
    </AdminShell>
  );
}
