"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiSliders, FiStar, FiX } from "react-icons/fi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { formatINR, getLocalizedProduct } from "@/data/products";
import { fetchProducts } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

export default function CategoryProductsView({ title, categoryKey }) {
  const [loading, setLoading] = useState(true);
  const [liveProducts, setLiveProducts] = useState([]);

  useEffect(() => {
    fetchProducts()
      .then((list) =>
        setLiveProducts(list.filter((p) => (p.status || "Active") === "Active"))
      )
      .finally(() => setLoading(false));
  }, []);
  const [selectedFamilies, setSelectedFamilies] = useState([]);
  const [maxPrice, setMaxPrice] = useState(500);
  const [idealFor, setIdealFor] = useState("ALL");
  const [minRating, setMinRating] = useState(0);
  const [minDiscount, setMinDiscount] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [sortBy, setSortBy] = useState("FEATURED");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const { addToCart, setCartOpen } = useCart();
  const { lang, t } = useLanguage();
  const displayTitle =
    lang === "AR"
      ? categoryKey === "CAR_DIFFUSERS"
        ? t.nav.carDiffusers
        : t.nav.fragrances
      : title;

  const baseList = liveProducts.filter((item) => {
    const cat = (item.category || "").toUpperCase();
    if (categoryKey === "CAR_DIFFUSERS") {
      return cat.includes("DIFFUSER");
    }
    return !cat.includes("DIFFUSER");
  });

  const toggleFamily = (fam) => {
    setSelectedFamilies((prev) =>
      prev.includes(fam) ? prev.filter((f) => f !== fam) : [...prev, fam]
    );
  };

  const toggleSize = (sz) => {
    setSelectedSizes((prev) =>
      prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
    );
  };

  const resetFilters = () => {
    setSelectedFamilies([]);
    setMaxPrice(500);
    setIdealFor("ALL");
    setMinRating(0);
    setMinDiscount(0);
    setInStockOnly(false);
    setSelectedSizes([]);
    setSortBy("FEATURED");
  };

  let filtered = baseList.filter((item) => {
    const searchable = `${item.name || ""} ${item.notes || ""} ${item.description || ""} ${(item.bullets || []).join(" ")}`.toUpperCase();
    if (
      selectedFamilies.length > 0 &&
      !selectedFamilies.some((f) => searchable.includes(f.toUpperCase()))
    ) {
      return false;
    }
    if ((Number(item.price) || 0) > maxPrice) return false;
    if (idealFor !== "ALL" && !searchable.includes(idealFor)) return false;
    if (parseFloat(item.rating || "0") < minRating) return false;
    const discNum = parseInt(item.discountLabel, 10) || 0;
    if (discNum < minDiscount) return false;
    if (inStockOnly && (Number(item.stock) || 0) <= 0) return false;
    if (
      selectedSizes.length > 0 &&
      !selectedSizes.some((sz) =>
        (item.sizes || []).some(
          (s) => (s.label || "").toLowerCase() === sz.toLowerCase()
        )
      )
    ) {
      return false;
    }
    return true;
  });

  if (sortBy === "PRICE_ASC") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "PRICE_DESC") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "RATING") {
    filtered = [...filtered].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
  }

  const filterPanelContent = (
    <div className="ap-filter-inner">
      <div className="ap-filter-top">
        <h3>FILTERS</h3>
        <button type="button" className="ap-filter-reset" onClick={resetFilters}>
          Reset
        </button>
      </div>

      <div className="ap-filter-group">
        <h4>{categoryKey === "CAR_DIFFUSERS" ? "Model & Colour" : "Fragrance Notes"}</h4>
        {(categoryKey === "CAR_DIFFUSERS"
          ? ["Nexo", "Onyx", "Black", "White", "Silver"]
          : ["Bergamot", "Jasmine", "Amber", "Musk", "Oud", "Leather", "Rose", "Saffron"]
        ).map((fam) => (
          <label key={fam} className="ap-filter-check">
            <input
              type="checkbox"
              checked={selectedFamilies.includes(fam)}
              onChange={() => toggleFamily(fam)}
            />
            <span>{fam}</span>
          </label>
        ))}
      </div>

      <div className="ap-filter-group">
        <div className="ap-price-head">
          <h4>Price Range</h4>
          <span>Up to AED {maxPrice.toLocaleString("en-AE")}</span>
        </div>
        <input
          type="range"
          min={0}
          max={500}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="ap-price-slider"
        />
        <div className="ap-price-bounds">
          <span>AED 0</span>
          <span>AED 500</span>
        </div>
      </div>

      <div className="ap-filter-group">
        <h4>Discount</h4>
        {[
          { val: 0, label: "All Offers" },
          { val: 20, label: "20% OFF or more" },
          { val: 24, label: "24% OFF or more" },
        ].map((d) => (
          <label key={d.val} className="ap-filter-check">
            <input
              type="radio"
              name="catMinDiscount"
              checked={minDiscount === d.val}
              onChange={() => setMinDiscount(d.val)}
            />
            <span>{d.label}</span>
          </label>
        ))}
      </div>

      <div className="ap-filter-group">
        <h4>Pack Size</h4>
        {["20ml", "50ml", "100ml"].map((sz) => (
          <label key={sz} className="ap-filter-check">
            <input
              type="checkbox"
              checked={selectedSizes.includes(sz)}
              onChange={() => toggleSize(sz)}
            />
            <span>{sz}</span>
          </label>
        ))}
      </div>

      <div className="ap-filter-group">
        <h4>Availability</h4>
        <label className="ap-filter-check">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          <span>In Stock Only</span>
        </label>
      </div>

      <div className="ap-filter-group">
        <h4>Sort By</h4>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="ap-filter-select"
        >
          <option value="FEATURED">Featured</option>
          <option value="PRICE_ASC">Price: Low to High</option>
          <option value="PRICE_DESC">Price: High to Low</option>
          <option value="RATING">Top Rated</option>
        </select>
      </div>
    </div>
  );

  return (
    <>
      <Header />
      <main className="all-products-page">
        <div className="all-products-container">
          <h1 className="ap-page-title">{displayTitle}</h1>

          <div className="ap-main-layout" style={{ display: "block", maxWidth: "1200px", margin: "0 auto" }}>
            <div className="ap-right-content">
              {loading ? (
                <div className="ap-grid-3">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div key={idx} className="ap-skeleton-card">
                      <div className="ap-skeleton-img ap-skeleton-shimmer" />
                      <div className="ap-skeleton-body">
                        <div className="ap-skeleton-line ap-skeleton-shimmer" style={{ width: "70%" }} />
                        <div className="ap-skeleton-line ap-skeleton-shimmer" style={{ width: "90%" }} />
                        <div className="ap-skeleton-line ap-skeleton-shimmer" style={{ width: "45%" }} />
                        <div className="ap-skeleton-btn ap-skeleton-shimmer" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
              <div className="ap-grid-3">
                {filtered.map((rawItem) => {
                  const item = getLocalizedProduct(rawItem, lang);
                  return (
                  <div key={item.id} className="best-seller-card">
                    <Link
                      href={`/products/${item.slug}`}
                      className={`best-seller-img-wrap ${(rawItem.category || "").toLowerCase().includes("diffuser") ? "is-diffuser" : ""}`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="best-seller-img"
                      />
                    </Link>
                    <div className="best-seller-body">
                      <div className="best-seller-title-row">
                        <Link href={`/products/${item.slug}`} className="best-seller-link">
                          <h3 className="best-seller-name">{item.name}</h3>
                        </Link>
                        {(Number(item.reviewCount) || 0) > 0 && (
                          <span className="best-seller-rating">
                            <FiStar className="rating-star" /> {item.rating}
                          </span>
                        )}
                      </div>
                      <p className="best-seller-notes">
                        {item.scentNotes &&
                        (item.scentNotes.top ||
                          item.scentNotes.middle ||
                          item.scentNotes.base)
                          ? [
                              item.scentNotes.top,
                              item.scentNotes.middle,
                              item.scentNotes.base,
                            ]
                              .filter(Boolean)
                              .join(" | ")
                          : item.notes}
                      </p>
                      <div className="best-seller-price-row">
                        <span className="best-seller-price">{formatINR(item.price, lang)}</span>
                        {Number(item.originalPrice) > Number(item.price) && (
                          <span className="best-seller-original">
                            {formatINR(item.originalPrice, lang)}
                          </span>
                        )}
                        <span className="best-seller-discount">{item.discountLabel}</span>
                      </div>
                      <button
                        type="button"
                        className="quick-add-btn"
                        onClick={() => {
                          addToCart(rawItem, rawItem.sizes?.[0]?.label || "20ml", 1);
                          setCartOpen(true);
                        }}
                      >
                        {t.sections.quickAdd}
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {mobileFilterOpen && (
        <div className="ap-mobile-filter-overlay" role="dialog" aria-modal="true">
          <div className="ap-mobile-filter-head">
            <span>FILTER &amp; SORT</span>
            <button type="button" onClick={() => setMobileFilterOpen(false)}>
              <FiX size={20} />
            </button>
          </div>
          <div className="ap-mobile-filter-body">{filterPanelContent}</div>
          <div className="ap-mobile-filter-foot">
            <button
              type="button"
              className="auth-submit-btn"
              onClick={() => setMobileFilterOpen(false)}
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
