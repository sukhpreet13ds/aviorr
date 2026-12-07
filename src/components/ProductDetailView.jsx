"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiAward,
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
  FiMinus,
  FiPlay,
  FiPlus,
  FiRefreshCw,
  FiShield,
  FiStar,
  FiTag,
  FiTruck,
  FiX,
} from "react-icons/fi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { PRODUCTS_CATALOG, formatINR, getLocalizedProduct } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import OfferCountdown from "@/components/OfferCountdown";

const SIZES = [
  { label: "50ml", multiplier: 0.65 },
  { label: "100ml", badge: "2x More Value", multiplier: 1 },
  { label: "Personalized", multiplier: 1.15 },
];

export default function ProductDetailView({ product: rawProduct, allProducts = [] }) {
  const { addToCart, setCartOpen } = useCart();
  const { lang, t } = useLanguage();
  const product = getLocalizedProduct(rawProduct, lang);
  const availableSizes =
    Array.isArray(product.sizes) && product.sizes.length > 0
      ? product.sizes.map((s) => ({
          label: s.label,
          price: Number(s.price) || Number(product.price) || 0,
        }))
      : [
          {
            label: "100ml",
            price: Number(product.price) || 0,
          },
        ];

  const galleryImages =
    Array.isArray(product.gallery) && product.gallery.length > 0
      ? product.gallery
      : [product.image];

  const [selectedSize, setSelectedSize] = useState(availableSizes[0].label);
  const [showNotes, setShowNotes] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(galleryImages[0]);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const relatedRef = useRef(null);
  const thumbsRef = useRef(null);
  const videosRef = useRef(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [canPrevVideo, setCanPrevVideo] = useState(false);
  const [canNextVideo, setCanNextVideo] = useState(true);
  const PRODUCT_VIDEOS = [
    "/assets/video1.mp4",
    "/assets/video2.mp4",
    "/assets/video3.mp4",
  ];

  const updateVideoArrows = () => {
    const el = videosRef.current;
    if (!el) return;
    setCanPrevVideo(el.scrollLeft > 4);
    setCanNextVideo(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateVideoArrows();
  }, []);

  const scrollVideos = (direction) => {
    const el = videosRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * (el.clientWidth * 0.52), behavior: "smooth" });
  };

  const handleMainMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomPos({ x, y });
    if (!isZoomed) setIsZoomed(true);
  };

  const scrollThumbs = (direction) => {
    const el = thumbsRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 180, behavior: "smooth" });
  };

  const currentSizeObj =
    availableSizes.find((s) => s.label === selectedSize) || availableSizes[0];
  const currentPrice = currentSizeObj.price || Number(product.price) || 0;
  const currentOriginal = Number(product.originalPrice) || currentPrice;

  const relatedProducts = allProducts.filter((p) => p.slug !== product.slug);

  const scrollRelated = (direction) => {
    const el = relatedRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <>
      <Header />

      <main className="pd-page">
        <div className="pd-container">
          {/* Top 2-Column Product Detail */}
          <section className="pd-top-grid">
            {/* Left Gallery: Main Image + Thumbnails Below */}
            <div className="pd-gallery">
              <div
                className="pd-main-img-wrap"
                onMouseMove={handleMainMouseMove}
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
              >
                <img
                  src={activeImage}
                  alt={product.name}
                  className={`pd-main-img ${isZoomed ? "is-zoomed" : ""}`}
                  style={{
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  }}
                />
                {isZoomed && (
                  <div
                    className="pd-zoom-lens"
                    style={{
                      left: `${zoomPos.x}%`,
                      top: `${zoomPos.y}%`,
                    }}
                    aria-hidden="true"
                  />
                )}
                
              </div>

              <div className="pd-thumbs-bar">
                {galleryImages.length > 3 && (
                  <button
                    type="button"
                    className="pd-thumbs-arrow prev"
                    aria-label="Previous image"
                    onClick={() => scrollThumbs(-1)}
                  >
                    <FiChevronLeft size={18} />
                  </button>
                )}

                <div ref={thumbsRef} className="pd-thumbs-track">
                  {galleryImages.map((imgSrc, idx) => (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      className={`pd-thumb-btn ${
                        activeImage === imgSrc ? "is-active" : ""
                      }`}
                      onClick={() => setActiveImage(imgSrc)}
                    >
                      <img
                        src={imgSrc}
                        alt={`${product.name} view ${idx + 1}`}
                        className="pd-thumb-img"
                      />
                    </button>
                  ))}
                </div>

                {galleryImages.length > 3 && (
                  <button
                    type="button"
                    className="pd-thumbs-arrow next"
                    aria-label="Next image"
                    onClick={() => scrollThumbs(1)}
                  >
                    <FiChevronRight size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Right Info & Purchase */}
            <div className="pd-info">
              <h1 className="pd-title">{product.name}</h1>

              <div className="pd-rating-row">
                <div className="pd-stars">
                  {"★★★★★"}
                </div>
                <span className="pd-rating-text">
                  {product.rating}
                </span>
              </div>

              <div className="pd-size-block">
                <p className="pd-size-label">{t.productDetail.size}</p>
                <div className="pd-size-options">
                  {availableSizes.map((sz) => (
                    <button
                      key={sz.label}
                      type="button"
                      className={`pd-size-btn ${
                        selectedSize === sz.label ? "is-active" : ""
                      }`}
                      onClick={() => setSelectedSize(sz.label)}
                    >
                      <span>{sz.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {(rawProduct.category || "").toLowerCase() === "fragrances" &&
                rawProduct.scentNotes &&
                (rawProduct.scentNotes.top ||
                  rawProduct.scentNotes.middle ||
                  rawProduct.scentNotes.base) && (
                  <div className="pd-notes-wrap">
                    <button
                      type="button"
                      className="pd-notes-toggle"
                      onClick={() => setShowNotes((prev) => !prev)}
                      aria-expanded={showNotes}
                    >
                      <span>{showNotes ? "Hide Notes" : "Show Notes"}</span>
                      <span>{showNotes ? "−" : "+"}</span>
                    </button>
                    {showNotes && (
                      <div className="pd-notes-table-wrap">
                        <table className="pd-notes-table">
                          <thead>
                            <tr>
                              <th>Top</th>
                              <th>Middle</th>
                              <th>Base</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>{rawProduct.scentNotes.top || "—"}</td>
                              <td>{rawProduct.scentNotes.middle || "—"}</td>
                              <td>{rawProduct.scentNotes.base || "—"}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

              <div className="pd-price-grid">
                <div>
                  <p className="pd-pay-label">{t.productDetail.payInFull}</p>
                  <div className="pd-price-values">
                    <span className="pd-price-current">
                      {formatINR(currentPrice, lang)}
                    </span>
                    {currentOriginal > currentPrice && (
                      <span className="pd-price-original">
                        {formatINR(currentOriginal, lang)}
                      </span>
                    )}
                    {product.discountLabel && (
                      <span className="pd-discount-pill">{product.discountLabel}</span>
                    )}
                  </div>
                  <p className="pd-tax-note">{t.productDetail.inclTaxes}</p>
                  {rawProduct.offerEnabled && rawProduct.offerEndsAt && (
                    <OfferCountdown endsAt={rawProduct.offerEndsAt} variant="detail" />
                  )}
                </div>
              </div>

              <div className="pd-cart-row">
                <div className="pd-qty-box">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    <FiMinus size={14} />
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                  >
                    <FiPlus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  className="pd-add-cart-btn"
                  onClick={() => {
                    addToCart(
                      { ...rawProduct, price: currentPrice },
                      selectedSize,
                      quantity
                    );
                    setCartOpen(true);
                  }}
                >
                  {t.productDetail.addToCart}
                </button>
              </div>

              <button
                type="button"
                className="pd-buy-now-btn"
                onClick={() => {
                  try {
                    localStorage.setItem(
                      "aviorr_direct_checkout",
                      JSON.stringify([
                        {
                          id: rawProduct.id,
                          slug: rawProduct.slug,
                          name: rawProduct.name,
                          price: currentPrice,
                          image: rawProduct.image,
                          size: selectedSize,
                          quantity,
                        },
                      ])
                    );
                  } catch {
                    // ignore
                  }
                  window.dispatchEvent(new Event("aviorr:nav-start"));
                  window.location.href = "/checkout?mode=direct";
                }}
              >
                {t.productDetail.buyItNow}
              </button>

              <div className="pd-perks-list">
                <p>
                  <FiTruck size={15} />
                  <span>{t.productDetail.deliveryPerk}</span>
                </p>
                <p>
                  <FiRefreshCw size={15} />
                  <span>{t.productDetail.replacementPerk}</span>
                </p>
              </div>

              {/* Requested 3 Trust Badges */}
              <div className="pd-trust-badges">
                <div className="pd-trust-badge">
                  <FiShield size={18} />
                  <div>
                    <small>{t.productDetail.trustBadge}</small>
                    <strong>{t.productDetail.trust1}</strong>
                  </div>
                </div>
                <div className="pd-trust-badge">
                  <FiMapPin size={18} />
                  <div>
                    <small>{t.productDetail.trustBadge}</small>
                    <strong>{t.productDetail.trust2}</strong>
                  </div>
                </div>
                <div className="pd-trust-badge">
                  <FiAward size={18} />
                  <div>
                    <small>{t.productDetail.trustBadge}</small>
                    <strong>{t.productDetail.trust3}</strong>
                  </div>
                </div>
              </div>

              {/* Horizontal Product Videos */}
              <div className="pd-videos-bar">
                <button
                  type="button"
                  className="pd-video-nav-btn prev"
                  aria-label="Previous video"
                  onClick={() => scrollVideos(-1)}
                >
                  <FiChevronLeft size={16} />
                </button>
                <div
                  ref={videosRef}
                  className="pd-videos-track"
                >
                  {PRODUCT_VIDEOS.map((vSrc, idx) => (
                    <button
                      key={vSrc}
                      type="button"
                      className="pd-video-thumb-card"
                      aria-label={`Play video ${idx + 1}`}
                      onClick={() => setActiveVideo(vSrc)}
                    >
                      <video
                        src={vSrc}
                        muted
                        playsInline
                        preload="metadata"
                        className="pd-video-thumb-el"
                      />
                      <span className="pd-video-play-badge">
                        <FiPlay size={16} />
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="pd-video-nav-btn next"
                  aria-label="Next video"
                  onClick={() => scrollVideos(1)}
                >
                  <FiChevronRight size={16} />
                </button>
              </div>

              {/* Super Saver Deal - only when Admin added an offerLine */}
              {product.offerLine && product.offerLine.trim() !== "" && (
                <div className="pd-saver-wrap">
                  <p className="pd-saver-heading">{t.productDetail.superSaver}</p>
                  <div className="pd-saver-box">
                    <div className="pd-saver-left">
                      <FiTag size={16} />
                      <span>{product.offerLine}</span>
                    </div>
                    <button
                      type="button"
                      className="pd-saver-btn"
                      onClick={() => {
                        addToCart(
                          { ...rawProduct, price: currentPrice },
                          selectedSize,
                          quantity
                        );
                        setCartOpen(true);
                      }}
                    >
                      {t.sections.buyNow}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Product Information: Paragraph + Tabular Form */}
          <section className="pd-details-section">
            <h2 className="pd-section-heading">{t.productDetail.productInfo}</h2>
            <p className="pd-description">{product.description}</p>

            <div className="pd-table-wrap">
              <table className="pd-specs-table">
                <tbody>
                  {product.specs.map((row) => (
                    <tr key={row.label}>
                      <th>{row.label}</th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Divided Related Products Section */}
          <section className="pd-related-section">
            <div className="pd-related-header">
              <h2 className="pd-section-heading">RELATED PRODUCTS</h2>
              <div className="best-sellers-arrows pd-related-arrows">
                <button
                  type="button"
                  className="circle-arrow-btn"
                  aria-label="Previous related product"
                  onClick={() => scrollRelated(-1)}
                >
                  <FiChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="circle-arrow-btn"
                  aria-label="Next related product"
                  onClick={() => scrollRelated(1)}
                >
                  <FiChevronRight size={18} />
                </button>
              </div>
            </div>

            <div ref={relatedRef} className="best-sellers-grid">
              {relatedProducts.map((item) => (
                <div key={item.id} className="best-seller-card">
                  <Link href={`/products/${item.slug}`} className="best-seller-img-wrap">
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
                      <span className="best-seller-rating">
                        <FiStar className="rating-star" /> {item.rating}
                      </span>
                    </div>
                    <p className="best-seller-notes">{item.notes}</p>
                    <div className="best-seller-price-row">
                      <span className="best-seller-price">{formatINR(item.price)}</span>
                      <span className="best-seller-original">
                        {formatINR(item.originalPrice)}
                      </span>
                      <span className="best-seller-discount">{item.discountLabel}</span>
                    </div>
                    <Link href={`/products/${item.slug}`} className="quick-add-btn pd-card-link-btn">
                      View Product
                    </Link>
                  </div>
                </div>
              ))}

              <Link href="/#products" className="best-seller-card explore-all-card">
                <span>Explore More</span>
                <FiArrowRight size={22} />
              </Link>
            </div>
          </section>
        </div>
      </main>
      {activeVideo && (
        <div
          className="pd-video-modal-backdrop"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="pd-video-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pd-video-modal-close"
              aria-label="Close video"
              onClick={() => setActiveVideo(null)}
            >
              <FiX size={20} />
            </button>
            <video
              src={activeVideo}
              controls
              autoPlay
              playsInline
              className="pd-video-modal-player"
            />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
