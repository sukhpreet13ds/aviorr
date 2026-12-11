"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight, FiSliders, FiStar, FiX } from "react-icons/fi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { formatINR, getLocalizedProduct } from "@/data/products";
import { fetchProducts } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

const DEFAULT_CATEGORIES = [
  { key: "ALL", label: "All Products", image: "/assets/allCategory.webp" },
  { key: "Car Diffusers", label: "Car Diffusers", image: "/assets/product1.png" },
  { key: "Fragrances", label: "Fragrances", image: "/assets/product2.png" },
];

export default function AllProductsPage() {
  const [loading, setLoading] = useState(true);
  const [liveProducts, setLiveProducts] = useState([]);
  const [categoryTabs, setCategoryTabs] = useState(DEFAULT_CATEGORIES);

  useEffect(() => {
    fetchProducts()
      .then((list) =>
        setLiveProducts(list.filter((p) => (p.status || "Active") === "Active"))
      )
      .finally(() => setLoading(false));
    fetch("/api/categories", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        const details = d?.categoryDetails;
        if (Array.isArray(details) && details.length > 0) {
          setCategoryTabs([
            { key: "ALL", label: "All Products", image: "/assets/allCategory.webp" },
            ...details.map((c) => ({
              key: c.name,
              label: c.name,
              image: c.image || "/assets/productnew.jpg",
            })),
          ]);
        }
      })
      .catch(() => {});
  }, []);
  const [selectedCat, setSelectedCat] = useState("ALL");
  const [selectedFamilies, setSelectedFamilies] = useState([]);
  const [maxPrice, setMaxPrice] = useState(500);
  const [idealFor, setIdealFor] = useState("ALL");
  const [minRating, setMinRating] = useState(0);
  const [minDiscount, setMinDiscount] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [sortBy, setSortBy] = useState("FEATURED");
  const [visibleCount, setVisibleCount] = useState(6);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const popularRef = useRef(null);
  const picksRef = useRef(null);
  const { addToCart, setCartOpen } = useCart();
  const { lang, t } = useLanguage();
  const isAr = lang === "AR";

  const getCatLabel = (label) => {
    if (!isAr) return label;
    const low = String(label || "").toLowerCase();
    if (low === "all products") return t.nav.allProducts;
    if (low === "car diffusers") return t.nav.carDiffusers;
    if (low === "fragrances") return t.nav.fragrances;
    return label;
  };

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
    setSelectedCat("ALL");
    setSelectedFamilies([]);
    setMaxPrice(500);
    setIdealFor("ALL");
    setMinRating(0);
    setMinDiscount(0);
    setInStockOnly(false);
    setSelectedSizes([]);
    setSortBy("FEATURED");
  };

  const applyFilters = (list) => {
    let res = list.filter((item) => {
      const searchable = `${item.name || ""} ${item.notes || ""} ${item.description || ""} ${(item.bullets || []).join(" ")}`.toUpperCase();
      if (
        selectedCat !== "ALL" &&
        (item.category || "").toLowerCase() !== selectedCat.toLowerCase()
      ) {
        return false;
      }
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

    if (sortBy === "PRICE_ASC") res = [...res].sort((a, b) => a.price - b.price);
    if (sortBy === "PRICE_DESC") res = [...res].sort((a, b) => b.price - a.price);
    if (sortBy === "RATING") {
      res = [...res].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }
    return res;
  };

  const filteredPopular = applyFilters(liveProducts);
  const filteredAll = applyFilters(liveProducts);
  const visibleAllProducts = filteredAll.slice(0, visibleCount);

  const scrollRow = (ref, dir) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const renderCard = (rawItem, extraClass = "") => {
    const item = getLocalizedProduct(rawItem, lang);
    return (
    <div key={item.id} className={`best-seller-card ${extraClass}`}>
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
          (item.scentNotes.top || item.scentNotes.middle || item.scentNotes.base)
            ? [item.scentNotes.top, item.scentNotes.middle, item.scentNotes.base]
                .filter(Boolean)
                .join(" | ")
            : item.notes}
        </p>
        <div className="best-seller-price-row">
          <span className="best-seller-price">{formatINR(item.price, lang)}</span>
          {Number(item.originalPrice) > Number(item.price) && (
            <span className="best-seller-original">{formatINR(item.originalPrice, lang)}</span>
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
  };

  const filterPanelContent = (
    <div className="ap-filter-inner">
      <div className="ap-filter-top">
        <h3>FILTERS</h3>
        <button type="button" className="ap-filter-reset" onClick={resetFilters}>
          Reset
        </button>
      </div>

      <div className="ap-filter-group">
        <h4>{selectedCat.toLowerCase().includes("diffuser") ? "Model & Colour" : "Fragrance Notes"}</h4>
        {(selectedCat.toLowerCase().includes("diffuser")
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
          aria-label="Maximum price"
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
              name="minDiscount"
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
        <h4>Minimum Rating</h4>
        {[
          { val: 0, label: "All Ratings" },
          { val: 4.6, label: "4.6★ & Above" },
          { val: 4.7, label: "4.7★ & Above" },
        ].map((r) => (
          <label key={r.val} className="ap-filter-check">
            <input
              type="radio"
              name="minRating"
              checked={minRating === r.val}
              onChange={() => setMinRating(r.val)}
            />
            <span>{r.label}</span>
          </label>
        ))}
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
          {/* 1. Categories in 4 Big Round Shapes */}
          <section className="ap-section">
            <h1 className="ap-page-title">{t.nav.allProducts}</h1>
            <div className="ap-categories-row">
              {categoryTabs.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  className={`ap-cat-btn ${
                    selectedCat === cat.key ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedCat(cat.key)}
                >
                  <span className="ap-cat-circle">
                    <img src={cat.image} alt={getCatLabel(cat.label)} />
                  </span>
                  <span className="ap-cat-label">{getCatLabel(cat.label)}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Main Centered Layout */}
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
              ) : (() => {
                const diffusers = filteredAll.filter(
                  (p) => (p.category || "").toLowerCase() === "car diffusers"
                );
                const fragrances = filteredAll.filter(
                  (p) => (p.category || "").toLowerCase() === "fragrances"
                );
                const others = filteredAll.filter(
                  (p) =>
                    (p.category || "").toLowerCase() !== "car diffusers" &&
                    (p.category || "").toLowerCase() !== "fragrances"
                );
                return (
                  <>
                    {diffusers.length > 0 && (
                      <section className="ap-section">
                        <h2 className="section-heading">{t.nav.carDiffusers}</h2>
                        <div className="ap-grid-3">
                          {diffusers.map((item) => renderCard(item))}
                        </div>
                      </section>
                    )}

                    {fragrances.length > 0 && (
                      <section className="ap-section">
                        <h2 className="section-heading">{t.nav.fragrances}</h2>
                        <div className="ap-grid-3">
                          {fragrances.map((item) => renderCard(item))}
                        </div>
                      </section>
                    )}

                    {others.length > 0 && (
                      <section className="ap-section">
                        <h2 className="section-heading">{isAr ? "منتجات أخرى" : "Other Products"}</h2>
                        <div className="ap-grid-3">
                          {others.map((item) => renderCard(item))}
                        </div>
                      </section>
                    )}

                    {filteredAll.length === 0 && (
                      <section className="ap-section">
                        <p style={{ padding: "24px 0", color: "#666" }}>
                          {isAr ? "لا توجد منتجات مطابقة." : "No products match your selected filters."}
                        </p>
                      </section>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Full-Screen Filter Drawer */}
      {mobileFilterOpen && (
        <div className="ap-mobile-filter-overlay" role="dialog" aria-modal="true">
          <div className="ap-mobile-filter-head">
            <span>FILTER &amp; SORT</span>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              aria-label="Close filter"
            >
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
