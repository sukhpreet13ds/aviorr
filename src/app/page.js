"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiAward,
  FiChevronLeft,
  FiChevronRight,
  FiRefreshCw,
  FiShield,
  FiSliders,
  FiMapPin,
  FiStar,
  FiTruck,
} from "react-icons/fi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { formatINR, getLocalizedProduct } from "@/data/products";
import { fetchProducts } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { useWebsiteSettings } from "@/lib/useWebsiteSettings";

const PRODUCTS = [
  {
    images: ["/assets/product1.png"],
    alt: "Aviorr Nexo",
    name: "Aviorr Nexo",
    finish: "Matte Titanium",
    price: "AED 499.00",
    slug: "apex-prime-av101",
    delay: "0.05s",
  },
  {
    images: ["/assets/product2.png"],
    alt: "Aviorr Onyx",
    name: "Aviorr Onyx",
    finish: "Obsidian Black",
    price: "AED 549.00",
    slug: "midnight-ember-av102",
    delay: "0.15s",
  },
  {
    images: ["/assets/product3.png"],
    alt: "Aviorr Nexo Pro",
    name: "Aviorr Nexo Pro",
    finish: "Brushed Rose Gold",
    price: "AED 649.00",
    slug: "white-haven-av103",
    delay: "0.25s",
  },
  {
    images: ["/assets/productnew.jpg"],
    alt: "Aviorr Onyx Carbon",
    name: "Aviorr Onyx Carbon",
    finish: "Forged Carbon",
    price: "AED 699.00",
    slug: "golden-noir-av104",
    delay: "0.35s",
  },
];

const MARQUEE_NAMES = [
  "APEX PRIME",
  "MIDNIGHT EMBER",
  "WHITE HAVEN",
  "GOLDEN NOIR",
  "SPICED SILK",
  "TUSCAN SMOKE",
  "VELVET DAWN",
  "DESERT RAIN",
  "AVIORR ONYX",
  "AVIORR NEXO",
];

const SLIDES = [
  { src: "/assets/slide1.jpg", alt: "Aviorr Collection Slide 1" },
  { src: "/assets/slide2.jpg", alt: "Aviorr Collection Slide 2" },
  { src: "/assets/slide3.jpg", alt: "Aviorr Collection Slide 3" },
];

const SCENTS = [
  {
    title: "FRESH",
    subtitle: "Energize. Vitalize. Awaken.",
    image: "/assets/productnew.jpg",
  },
  {
    title: "FLORAL",
    subtitle: "Fruity. Bloom. Candylicious.",
    image: "/assets/product2.png",
  },
  {
    title: "WOODY",
    subtitle: "Exotic. Sensual. Subtle.",
    image: "/assets/product3.png",
  },
];

const EIGHT_FRAGRANCES = [
  { name: "Apex Prime", family: "ORIENTAL", notes: ["Bergamot", "Saffron", "Oud"], image: "/assets/productnew.jpg" },
  { name: "Midnight Ember", family: "WOODY", notes: ["Black Pepper", "Cedarwood", "Tonka"], image: "/assets/product2.png" },
  { name: "White Haven", family: "FLORAL", notes: ["Neroli", "Jasmine", "Cashmere"], image: "/assets/product2-1.png" },
  { name: "Golden Noir", family: "AMBER", notes: ["Passion Fruit", "Rose", "Amber"], image: "/assets/product3.png" },
  { name: "Spiced Silk", family: "FRESH", notes: ["Sicilian Lemon", "Mint", "Vetiver"], image: "/assets/product2-2.png" },
  { name: "Tuscan Smoke", family: "LEATHER", notes: ["Cardamom", "Incense", "Suede"], image: "/assets/product1.png" },
  { name: "Velvet Dawn", family: "MUSK", notes: ["White Tea", "Peony", "White Musk"], image: "/assets/product2.png" },
  { name: "Desert Rain", family: "CITRUS", notes: ["Grapefruit", "Sea Salt", "Driftwood"], image: "/assets/product3.png" },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose",
    desc: "Select your precision-finished Nexo or Onyx diffuser and pair it with your signature Dubai-crafted scent.",
    icon: "choose",
  },
  {
    step: "02",
    title: "Place",
    desc: "Mount effortlessly in your vehicle cabin or personal space for whisper-quiet, balanced micro-mist diffusion.",
    icon: "place",
  },
  {
    step: "03",
    title: "Refill",
    desc: "Swap pure 50% oil cartridges in seconds whenever you want a fresh mood—zero mess, zero waste.",
    icon: "refill",
  },
];

const BEST_SELLERS = [
  {
    name: "APEX PRIME",
    notes: "ORIENTAL | ALLDAY | UNISEX",
    rating: "4.8",
    price: "₹2,099.00",
    image: "/assets/productnew.jpg",
  },
  {
    name: "MIDNIGHT EMBER",
    notes: "WOODY | ALLDAY | UNISEX",
    rating: "4.6",
    price: "₹2,099.00",
    image: "/assets/product2.png",
  },
  {
    name: "WHITE HAVEN",
    notes: "FLORAL | ALLDAY | UNISEX",
    rating: "4.7",
    price: "₹2,099.00",
    image: "/assets/product2-1.png",
  },
  {
    name: "GOLDEN NOIR",
    notes: "FLORAL | ALLDAY | WOMEN",
    rating: "4.5",
    price: "₹1,799.00",
    image: "/assets/product3.png",
  },
  {
    name: "SPICED SILK",
    notes: "FRESH | ALLDAY | MEN",
    rating: "4.7",
    price: "₹1,899.00",
    image: "/assets/product2-2.png",
  },
];

const JOURNAL_SIDE = [
  {
    title: "Vanilla and Amber: Why Warm, Sweet Notes Win in India",
    image: "/assets/product2.png",
  },
  {
    title: "Fresh, Floral, Woody, Oriental: Perfume Families in Plain English",
    image: "/assets/productnew.jpg",
  },
  {
    title: "What Is a Gourmand Perfume? Why Sweet Scents Are Everywhere",
    image: "/assets/product3.png",
  },
];

const REVIEWS = [
  {
    quote: "Mere boyfriend ko ye perfume bahut pasand aaya, long lasting scent!",
    name: "Gitanjali R",
    product: "Apex Prime",
    image: "/assets/review1.jpg",
  },
  {
    quote: "Yeh perfume toh next level ka hai, yaar! Long-lasting fragrance.",
    name: "Kunal.S",
    product: "Midnight Ember",
    image: null,
  },
  {
    quote: "One of my fav perfume I ever used. Truly premium and fresh.",
    name: "Rahulranjith",
    product: "White Haven",
    image: "/assets/review2.jpg",
  },
  {
    quote: "Absolutely loved the fragrance. The woody notes stay all day.",
    name: "Aditya Shah",
    product: "Golden Noir",
    image: null,
  },
  {
    quote: "Best luxury car & personal fragrance collection in India.",
    name: "Meera Nair",
    product: "Spiced Silk",
    image: "/assets/review3.jpg",
  },
];

export default function Home() {
  const videoRef = useRef(null);
  const productsSectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const bestSellersRef = useRef(null);
  const scentsRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [catalogProducts, setCatalogProducts] = useState([]);
  const [showcaseMachines, setShowcaseMachines] = useState(PRODUCTS);
  const { addToCart, setCartOpen } = useCart();
  const { lang, t } = useLanguage();
  const siteSettings = useWebsiteSettings();

  useEffect(() => {
    fetchProducts().then((list) => {
      const active = list.filter((p) => (p.status || "Active") === "Active");
      setCatalogProducts(active);
      const diffusers = active
        .filter((p) => (p.category || "").toLowerCase() === "car diffusers")
        .slice(0, 4);
      if (diffusers.length > 0) {
        const delays = ["0.05s", "0.15s", "0.25s", "0.35s"];
        setShowcaseMachines(
          diffusers.map((d, i) => ({
            images: [d.image || PRODUCTS[i]?.images?.[0] || "/assets/product1.png"],
            alt: d.name,
            name: d.name,
            finish: d.specs?.[1]?.value ? `${d.specs[0]?.value || "Smart"} · ${d.specs[1].value}` : "Smart Car Diffuser",
            price: `AED ${Number(d.price || 0).toFixed(2)}`,
            slug: d.slug,
            delay: delays[i] || "0.05s",
          }))
        );
      }
    });
  }, []);
  const [scentsCanPrev, setScentsCanPrev] = useState(false);
  const [scentsCanNext, setScentsCanNext] = useState(true);

  const handleScentsScroll = () => {
    const el = scentsRef.current;
    if (!el) return;
    setScentsCanPrev(el.scrollLeft > 10);
    setScentsCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  const scrollScents = (direction) => {
    const el = scentsRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const scrollBestSellers = (direction) => {
    const el = bestSellersRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth, behavior: "smooth" });
  };

  const scrollProducts = (direction) => {
    const el = showcaseRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.85;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };
  const [showProducts, setShowProducts] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const lastScrolledRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 40;
      if (scrolled !== lastScrolledRef.current) {
        lastScrolledRef.current = scrolled;
        setIsScrolled(scrolled);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const section = productsSectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowProducts(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [activeSlide]);

  return (
    <>
      <Header />

      <main className="page-content">
        {/* First 100vh: Hero Section */}
        <section
          className="hero-section"
          style={{
            backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.68) 0%, rgba(0, 0, 0, 0.36) 50%, rgba(0, 0, 0, 0.48) 100%), url('${
              siteSettings.heroImage || "/assets/heroBg.webp"
            }')`,
          }}
        >
          <div className={`hero-overlay-content ${isScrolled ? "is-faded" : ""}`}>
            <h1 className="hero-title">{t.hero.title}</h1>
          </div>
        </section>

        {/* Next 100vh: Products Section in front of playing background video */}
        <section id="products" ref={productsSectionRef} className="products-section">
          <div className="products-bg-video-wrap" aria-hidden="true">
            <video
              ref={videoRef}
              className="hero-video"
              src="/assets/hero-vide.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
            <div className="products-bg-dark-overlay" />
          </div>
          <button
            type="button"
            className="mobile-slider-arrow prev"
            aria-label="Previous product"
            onClick={() => scrollProducts(-1)}
          >
            <FiChevronLeft size={24} />
          </button>

          <div ref={showcaseRef} className="hero-products-showcase">
            {showcaseMachines.map((product, idx) => (
              <div
                key={`${product.alt}-${idx}`}
                className={`hero-product-card ${
                  showProducts ? "animate__animated animate__fadeInUp" : "is-hidden"
                }`}
                style={{ animationDelay: product.delay }}
              >
                {product.images.map((imgSrc) => (
                  <img
                    key={imgSrc}
                    src={imgSrc}
                    alt={product.alt}
                    decoding="async"
                    className="hero-product-img"
                  />
                ))}

                <div className="product-hover-curtain-top" aria-hidden="true" />
                <div className="product-hover-curtain-bottom" aria-hidden="true" />

                <div className="hero-product-meta">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.finish}</p>
                  </div>
                  <span>{product.price}</span>
                </div>

                <Link
                  href={`/products/${product.slug}`}
                  className="product-shop-btn"
                >
                  <span>{t.sections.shop}</span>
                  <FiArrowUpRight className="product-shop-arrow" />
                </Link>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mobile-slider-arrow next"
            aria-label="Next product"
            onClick={() => scrollProducts(1)}
          >
            <FiChevronRight size={24} />
          </button>
        </section>

        {/* Seamless Collection Marquee */}
        <section className="collection-marquee-section" aria-label="Aviorr Collections">
          <div className="collection-marquee-track">
            {[...MARQUEE_NAMES, ...MARQUEE_NAMES].map((name, i) => (
              <span key={`${name}-${i}`} className="collection-marquee-item">
                <span>{name}</span>
                <FiArrowUpRight className="collection-marquee-arrow" />
              </span>
            ))}
          </div>
        </section>

        {/* White Background Auto-Sliding Showcase */}
        <section className="white-slider-section">
          <Link href="/offers" className="white-slider-container" aria-label="View Offers">
            {SLIDES.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                loading="lazy"
                decoding="async"
                className={`white-slider-img ${
                  idx === activeSlide ? "is-active" : ""
                }`}
              />
            ))}

            <div className="white-slider-controls" role="tablist" aria-label="Slide navigation">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`white-slider-bar ${
                    idx === activeSlide ? "is-active" : ""
                  }`}
                  onClick={() => setActiveSlide(idx)}
                >
                  <span
                    key={idx === activeSlide ? `fill-${activeSlide}` : `idle-${idx}`}
                    className="white-slider-bar-fill"
                  />
                </button>
              ))}
            </div>
          </Link>
        </section>

        {/* How It Works: Choose - Place - Refill */}
        <section className="light-section how-works-section">
          <div className="section-inner">
            <h2 className="section-heading centered-heading">{t.sections.howItWorks}</h2>
            <div className="how-works-grid">
              {t.howItWorks.map((item) => (
                <div key={item.step} className="how-works-card">
                  <span className="how-works-step-bg" aria-hidden="true">{item.step}</span>
                  <div className="how-works-top">
                    <span className="how-works-icon">
                      {item.icon === "choose" && <FiSliders size={20} />}
                      {item.icon === "place" && <FiMapPin size={20} />}
                      {item.icon === "refill" && <FiRefreshCw size={20} />}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Eight Fragrances: Quiet Grid */}
        <section id="eight-fragrances" className="light-section eight-fragrances-section">
          <div className="section-inner">
            <h2 className="section-heading centered-heading">{t.sections.eightFragrances}</h2>
            <div className="eight-fragrances-grid">
              {catalogProducts
                .filter(
                  (p) =>
                    (p.category || "").toLowerCase() === "fragrances" &&
                    p.showInEightFragrances !== false
                )
                .map((rawFrag) => {
                  const frag = getLocalizedProduct(rawFrag, lang);
                  const notePreview =
                    Array.isArray(frag.bullets) && frag.bullets.length > 0
                      ? frag.bullets[0].replace(/^Top Notes:\s*/i, "")
                      : frag.notes || "";
                  return (
                    <Link
                      key={frag.id}
                      href={`/products/${frag.slug}`}
                      className="quiet-frag-card"
                    >
                      <img
                        src={frag.image}
                        alt={frag.name}
                        loading="lazy"
                        decoding="async"
                        className="quiet-frag-img"
                      />
                      <div className="quiet-frag-body">
                        <span className="quiet-frag-family">
                          {frag.specs?.[1]?.value || frag.category}
                        </span>
                        <h3 className="quiet-frag-name">{frag.name}</h3>
                        <p className="best-seller-origin">{t.sections.madeInDubai}</p>
                        <p className="quiet-frag-notes">{notePreview}</p>
                      </div>
                    </Link>
                  );
                })}
            </div>
          </div>
        </section>

        {/* Our Best Sellers */}
        <div id="featured-products" className="best-sellers-wrapper">
          <section className="light-section best-sellers-section">
          <div className="section-inner">
            <div className="best-sellers-header">
              <h2 className="section-heading">{t.sections.featuredProducts}</h2>
              <div className="best-sellers-arrows">
                <button
                  type="button"
                  className="circle-arrow-btn"
                  aria-label="Previous"
                  onClick={() => scrollBestSellers(-1)}
                >
                  <FiChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="circle-arrow-btn"
                  aria-label="Next"
                  onClick={() => scrollBestSellers(1)}
                >
                  <FiChevronRight size={18} />
                </button>
              </div>
            </div>

            <div ref={bestSellersRef} className="best-sellers-grid">
              {catalogProducts.map((rawItem) => {
                const item = getLocalizedProduct(rawItem, lang);
                return (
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
                      <span className="best-seller-price">{formatINR(item.price, lang)}</span>
                      <span className="best-seller-original">
                        {formatINR(item.originalPrice, lang)}
                      </span>
                      <span className="best-seller-discount">{item.discountLabel}</span>
                    </div>
                    <div className="best-seller-sizes">
                      <span className="size-pill">50ml</span>
                      <span className="size-pill is-active">100ml</span>
                      <span className="size-pill">{t.productDetail.personalized}</span>
                    </div>
                    <button
                      type="button"
                      className="quick-add-btn"
                      onClick={() => {
                        addToCart(rawItem, "100ml", 1);
                        setCartOpen(true);
                      }}
                    >
                      {t.sections.quickAdd}
                    </button>
                    <Link href={`/products/${item.slug}`} className="buy-now-btn pd-card-link-btn">
                      {t.sections.buyNow}
                    </Link>
                  </div>
                </div>
                );
              })}

              <Link href="/all-products" className="best-seller-card explore-all-card">
                <span>{t.sections.exploreAll}</span>
                <FiArrowRight size={22} />
              </Link>
            </div>

            {/* Stores Banner */}
            <div className="stores-banner">
              <div className="stores-banner-left">
                <h3 className="stores-title">
                  <span>{t.sections.storesTitlePrefix}</span> {t.sections.storesTitleSuffix}
                </h3>
                <a href="#products" className="stores-btn">
                  {t.sections.locateStores} <FiArrowRight />
                </a>
              </div>
              <div className="stores-banner-right">
                <p className="stores-desc">{t.sections.storesDesc}</p>
                <p className="stores-tagline">{t.sections.storesTagline}</p>
              </div>
            </div>
          </div>
        </section>
        </div>

        {/* 8 Products 4x4 Showcase */}
        <section className="light-section">
          <div className="section-inner">
            <h2 className="section-heading centered-heading">{t.sections.ourCollection}</h2>
            <div className="ap-grid-4 our-collection-grid-5">
              {catalogProducts.map((rawItem, idx) => {
                const item = getLocalizedProduct(rawItem, lang);
                return (
                <div key={`grid8-${item.id}-${idx}`} className="best-seller-card">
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
                      <span className="best-seller-price">{formatINR(item.price, lang)}</span>
                      <span className="best-seller-original">
                        {formatINR(item.originalPrice, lang)}
                      </span>
                      <span className="best-seller-discount">{item.discountLabel}</span>
                    </div>
                    <button
                      type="button"
                      className="quick-add-btn"
                      onClick={() => {
                        addToCart(rawItem, "100ml", 1);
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

            <div className="ap-load-more-wrap">
              <Link href="/all-products" className="ap-load-more-btn pd-card-link-btn">
                {t.sections.exploreMore}
              </Link>
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="trust-bar-wrapper">
          <div className="trust-bar-section">
            <div className="section-inner trust-bar-grid">
              <div className="trust-item">
                <FiTruck className="trust-icon" />
                <div>
                  <h4>
                    {t.sections.freeShipping}
                    <svg className="trust-underline" viewBox="0 0 120 8" fill="none">
                      <path d="M2 6C35 1.5 85 1.5 118 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </h4>
                  <p>{t.sections.freeShippingDesc}</p>
                </div>
              </div>
              <div className="trust-item">
                <FiAward className="trust-icon" />
                <div>
                  <h4>
                    {t.sections.warranty}
                    <svg className="trust-underline" viewBox="0 0 120 8" fill="none">
                      <path d="M2 6C35 1.5 85 1.5 118 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </h4>
                  <p>{t.sections.warrantyDesc}</p>
                </div>
              </div>
              <div className="trust-item">
                <FiShield className="trust-icon" />
                <div>
                  <h4>
                    {t.sections.securePayment}
                    <svg className="trust-underline" viewBox="0 0 120 8" fill="none">
                      <path d="M2 6C35 1.5 85 1.5 118 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </h4>
                  <p>{t.sections.securePaymentDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
