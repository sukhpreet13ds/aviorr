"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiPlus, FiTrash2, FiUpload } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import {
  createProduct,
  fetchCategories,
  fetchProducts,
  updateProduct,
} from "@/lib/api";

const DEFAULT_SIZES = ["20ml", "50ml", "100ml"];

function AddOrEditProductForm() {
  const searchParams = useSearchParams();
  const editId = searchParams.get("id") || "";

  const [showImport, setShowImport] = useState(false);
  const [importFileName, setImportFileName] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [categories, setCategories] = useState(["Car Diffusers", "Fragrances"]);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Car Diffusers");
  const [status, setStatus] = useState("Active");
  const [offerLine, setOfferLine] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");

  const [sizes, setSizes] = useState({
    "20ml": { enabled: false, price: "" },
    "50ml": { enabled: false, price: "" },
    "100ml": { enabled: true, price: "" },
  });
  const [customEnabled, setCustomEnabled] = useState(false);
  const [customSizes, setCustomSizes] = useState([{ label: "", price: "" }]);

  const [mainImageFile, setMainImageFile] = useState(null);
  const [mainImageUrl, setMainImageUrl] = useState("");
  const [mainImagePreview, setMainImagePreview] = useState("");
  const [miniItems, setMiniItems] = useState([]);
  const [miniImageUrlInput, setMiniImageUrlInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [paragraph, setParagraph] = useState("");
  const [scentNotes, setScentNotes] = useState({ top: "", middle: "", base: "" });
  const [bullets, setBullets] = useState([""]);
  const [specs, setSpecs] = useState([{ label: "Fragrance Family", value: "" }]);

  const [isFeatured, setIsFeatured] = useState(false);
  const [isPopular, setIsPopular] = useState(false);
  const [showInMegaMenu, setShowInMegaMenu] = useState(false);
  const [showInEightFragrances, setShowInEightFragrances] = useState(true);
  const [enableReview, setEnableReview] = useState(true);
  const [ratingValue, setRatingValue] = useState("4.5");

  useEffect(() => {
    fetchCategories().then((cats) => {
      if (cats.length) setCategories(cats);
    });
  }, []);

  useEffect(() => {
    if (!editId) return;
    fetchProducts().then((list) => {
      const found = list.find((p) => p.id === editId);
      if (!found) return;

      setTitle(found.name || "");
      setCategory(found.category || "Car Diffusers");
      setStatus(found.status || "Active");
      setOfferLine(found.offerLine || "");
      setPrice(found.price != null ? String(found.price) : "");
      setOriginalPrice(
        found.originalPrice != null ? String(found.originalPrice) : ""
      );
      setParagraph(found.description || "");
      setScentNotes({
        top: found.scentNotes?.top || "",
        middle: found.scentNotes?.middle || "",
        base: found.scentNotes?.base || "",
      });
      setBullets(found.bullets?.length ? found.bullets : [""]);
      setSpecs(
        found.specs?.length
          ? found.specs
          : [{ label: "Fragrance Family", value: "" }]
      );
      setIsFeatured(Boolean(found.isFeatured));
      setIsPopular(Boolean(found.isPopular));
      setShowInMegaMenu(Boolean(found.showInMegaMenu));
      setShowInEightFragrances(found.showInEightFragrances !== false);
      setEnableReview(found.enableReview !== false);
      setRatingValue(String(found.rating || "4.5"));

      if (found.image) {
        setMainImagePreview(found.image);
        setMainImageUrl(found.image);
      }
      if (Array.isArray(found.gallery) && found.gallery.length > 1) {
        const minis = found.gallery.slice(1).filter(Boolean);
        setMiniItems(minis.map((u) => ({ type: "url", url: u, preview: u })));
      }

      if (Array.isArray(found.sizes) && found.sizes.length > 0) {
        const nextSizes = {
          "20ml": { enabled: false, price: "" },
          "50ml": { enabled: false, price: "" },
          "100ml": { enabled: false, price: "" },
        };
        const customs = [];
        for (const sz of found.sizes) {
          if (DEFAULT_SIZES.includes(sz.label)) {
            nextSizes[sz.label] = {
              enabled: true,
              price: sz.price != null ? String(sz.price) : "",
            };
          } else if (sz.label) {
            customs.push({
              label: sz.label,
              price: sz.price != null ? String(sz.price) : "",
            });
          }
        }
        setSizes(nextSizes);
        if (customs.length > 0) {
          setCustomEnabled(true);
          setCustomSizes(customs);
        }
      }
    });
  }, [editId]);

  const numPrice = parseFloat(price) || 0;
  const numOrig = parseFloat(originalPrice) || 0;
  const calcDiscount = () =>
    numOrig > 0 && numOrig > numPrice
      ? Math.round(((numOrig - numPrice) / numOrig) * 100)
      : 0;
  const discountPct = calcDiscount();
  const numericRating = Math.max(1, Math.min(5, parseFloat(ratingValue) || 1));

  const compiledSizes = [
    ...Object.entries(sizes)
      .filter(([, v]) => v.enabled)
      .map(([label, v]) => ({ label, price: v.price })),
    ...(customEnabled ? customSizes.filter((c) => c.label.trim()) : []),
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      if (editId) fd.append("id", editId);
      fd.append("name", title);
      fd.append("category", category);
      fd.append("status", status);
      fd.append("offerLine", offerLine);
      fd.append("price", String(numPrice));
      fd.append("originalPrice", String(numOrig || numPrice));
      fd.append("description", paragraph);
      if (category === "Fragrances") {
        fd.append("scentNotes", JSON.stringify(scentNotes));
      }
      fd.append("rating", String(numericRating));
      fd.append("enableReview", String(enableReview));
      fd.append("isFeatured", String(isFeatured));
      fd.append("isPopular", String(isPopular));
      fd.append("showInMegaMenu", String(showInMegaMenu));
      fd.append(
        "showInEightFragrances",
        String(category === "Fragrances" ? showInEightFragrances : false)
      );
      fd.append("bullets", JSON.stringify(bullets.filter(Boolean)));
      fd.append("specs", JSON.stringify(specs.filter((s) => s.label && s.value)));
      fd.append("sizes", JSON.stringify(compiledSizes));
      if (mainImageFile) fd.append("mainImage", mainImageFile);
      if (mainImageUrl.trim()) fd.append("imageUrl", mainImageUrl.trim());
      const pendingMiniUrl = miniImageUrlInput.trim();
      const finalMiniUrls = miniItems
        .filter((item) => item.type === "url")
        .map((item) => item.url);
      if (pendingMiniUrl) {
        finalMiniUrls.push(pendingMiniUrl);
        setMiniImageUrlInput("");
      }
      miniItems
        .filter((item) => item.type === "file")
        .forEach((item) => fd.append("miniImages", item.file));
      fd.append("miniImageUrls", JSON.stringify(finalMiniUrls));

      if (editId) {
        const updated = await updateProduct(fd);
        if (updated?.image) {
          setMainImageUrl(updated.image);
          setMainImagePreview(updated.image);
        }
        setMainImageFile(null);
        if (updated && Array.isArray(updated.gallery)) {
          const minis = updated.gallery.slice(1).filter(Boolean);
          setMiniItems(minis.map((u) => ({ type: "url", url: u, preview: u })));
        }
        setSavedMsg("Product updated successfully!");
      } else {
        await createProduct(fd);
        setSavedMsg("Product uploaded and saved to backend!");
        setTitle("");
        setPrice("");
        setOriginalPrice("");
        setOfferLine("");
        setParagraph("");
        setMainImageFile(null);
        setMainImageUrl("");
        setMainImagePreview("");
        setMiniItems([]);
      }
    } catch (err) {
      setSavedMsg(err.message || "Failed to save product.");
    } finally {
      setSubmitting(false);
      setTimeout(() => setSavedMsg(""), 3000);
    }
  };

  return (
    <AdminShell title={editId ? "Edit Product" : "Add Product"}>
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
              {categories.map((c) => (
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

        <div className="admin-form-grid-2">
          <div className="auth-field">
            <label>Main Image (Upload or URL)</label>
            <label className="admin-file-drop">
              <FiUpload size={16} />
              <span>Upload Main Image</span>
              <input
                type="file"
                accept="image/*,.webp"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    setMainImageFile(f);
                    setMainImagePreview(URL.createObjectURL(f));
                  }
                  e.target.value = "";
                }}
              />
            </label>
            <input
              type="text"
              placeholder="Or paste Main Image URL (https://...)"
              value={mainImageUrl}
              onChange={(e) => {
                setMainImageUrl(e.target.value);
                if (e.target.value.trim()) setMainImagePreview(e.target.value.trim());
              }}
            />
            {mainImagePreview && (
              <img src={mainImagePreview} alt="Main preview" className="admin-img-preview" />
            )}
          </div>

          <div className="auth-field">
            <label>Mini Images (Upload or URL)</label>
            <label className="admin-file-drop">
              <FiUpload size={16} />
              <span>Add Mini Images</span>
              <input
                type="file"
                accept="image/*,.webp"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  if (files.length === 0) return;
                  setMiniItems((prev) => [
                    ...prev,
                    ...files.map((file) => ({
                      type: "file",
                      file,
                      preview: URL.createObjectURL(file),
                    })),
                  ]);
                  e.target.value = "";
                }}
              />
            </label>
            <div className="admin-discount-row">
              <input
                type="text"
                placeholder="Or paste Mini Image URL"
                value={miniImageUrlInput}
                onChange={(e) => setMiniImageUrlInput(e.target.value)}
              />
              <button
                type="button"
                className="admin-small-btn"
                onClick={() => {
                  const u = miniImageUrlInput.trim();
                  if (!u) return;
                  setMiniItems((prev) => [...prev, { type: "url", url: u, preview: u }]);
                  setMiniImageUrlInput("");
                }}
              >
                Add URL
              </button>
            </div>
            {miniItems.length > 0 && (
              <div className="admin-mini-previews">
                {miniItems.map((item, i) => (
                  <div key={i} className="admin-mini-preview-item">
                    <img src={item.preview} alt={`Mini ${i + 1}`} className="admin-img-preview-sm" />
                    <button
                      type="button"
                      className="admin-mini-remove"
                      aria-label="Remove image"
                      onClick={() => {
                        setMiniItems((prev) => prev.filter((_, idx) => idx !== i));
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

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

        {category === "Fragrances" && (
          <div className="admin-sub-section">
            <h3>Scent Notes (Top / Middle / Base)</h3>
            <div className="admin-form-grid-3">
              <div className="auth-field">
                <label htmlFor="ap-note-top">Top Notes</label>
                <input
                  id="ap-note-top"
                  type="text"
                  value={scentNotes.top}
                  onChange={(e) =>
                    setScentNotes((prev) => ({ ...prev, top: e.target.value }))
                  }
                  placeholder="e.g. Bergamot, Black Currant, Apple"
                />
              </div>
              <div className="auth-field">
                <label htmlFor="ap-note-mid">Middle Notes</label>
                <input
                  id="ap-note-mid"
                  type="text"
                  value={scentNotes.middle}
                  onChange={(e) =>
                    setScentNotes((prev) => ({ ...prev, middle: e.target.value }))
                  }
                  placeholder="e.g. Pineapple, Patchouli, Jasmine"
                />
              </div>
              <div className="auth-field">
                <label htmlFor="ap-note-base">Base Notes</label>
                <input
                  id="ap-note-base"
                  type="text"
                  value={scentNotes.base}
                  onChange={(e) =>
                    setScentNotes((prev) => ({ ...prev, base: e.target.value }))
                  }
                  placeholder="e.g. Birch, Musk, Cedarwood"
                />
              </div>
            </div>
          </div>
        )}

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
              checked={showInMegaMenu}
              onChange={(e) => setShowInMegaMenu(e.target.checked)}
            />
            <span>Show in Mega Menu</span>
          </label>

          {category === "Fragrances" && (
            <label className="admin-toggle-card">
              <input
                type="checkbox"
                checked={showInEightFragrances}
                onChange={(e) => setShowInEightFragrances(e.target.checked)}
              />
              <span>Show in FRAGRANCES Section</span>
            </label>
          )}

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

        <button
          type="submit"
          disabled={submitting}
          className="auth-submit-btn admin-save-product-btn"
        >
          {submitting ? "Saving..." : editId ? "Update Product" : "Save Product"}
        </button>
      </form>
    </AdminShell>
  );
}

export default function AdminAddProductPage() {
  return (
    <Suspense fallback={<div className="admin-loading">Loading...</div>}>
      <AddOrEditProductForm />
    </Suspense>
  );
}
