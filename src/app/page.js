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
import { PRODUCTS_CATALOG, formatINR } from "@/data/products";
import { useCart } from "@/context/CartContext";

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
    images: [
      "/assets/product2.png",
      "/assets/product2-1.png",
      "/assets/product2-2.png",
    ],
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
  const { addToCart, setCartOpen } = useCart();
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
  const [product2Index, setProduct2Index] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const lastScrolledRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 40;
      if (scrolled !== lastScrolledRef.current) {
        lastScrolledRef.current = scrolled;
        setIsScrolled(scrolled);

        const video = videoRef.current;
        if (video) {
          if (scrolled) {
            if (!video.paused) video.pause();
          } else if (video.paused) {
            video.play().catch(() => {});
          }
        }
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
    if (!showProducts) return;
    const interval = setInterval(() => {
      setProduct2Index((prev) => (prev + 1) % 3);
    }, 2800);
    return () => clearInterval(interval);
  }, [showProducts]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [activeSlide]);

  return (
    <>
      <Header />

      {/* Fixed background video + dark overlay */}
      <div className="hero-bg-fixed" aria-hidden="true">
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
        <div className={`hero-dark-layer ${isScrolled ? "is-active" : ""}`} />
      </div>

      <main className="page-content">
        {/* First 100vh: Hero Section */}
        <section className="hero-section">
          <div className={`hero-overlay-content ${isScrolled ? "is-faded" : ""}`}>
            <p className="hero-eyebrow">THE AVIORR COLLECTION</p>
            <h1 className="hero-title">Crafted for Distinction</h1>
            <p className="hero-subtitle">
              Elevated automotive &amp; personal fragrances engineered for unforgettable journeys.
            </p>
            <a
              href="#products"
              className="hero-cta"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Discover more
            </a>
          </div>
        </section>

        {/* Next 100vh: Products Section in front of stopped, darkened video */}
        <section id="products" ref={productsSectionRef} className="products-section">
          <button
            type="button"
            className="mobile-slider-arrow prev"
            aria-label="Previous product"
            onClick={() => scrollProducts(-1)}
          >
            <FiChevronLeft size={24} />
          </button>

          <div ref={showcaseRef} className="hero-products-showcase">
            {PRODUCTS.map((product, idx) => (
              <div
                key={product.alt}
                className={`hero-product-card ${
                  showProducts ? "animate__animated animate__fadeInUp" : "is-hidden"
                }`}
                style={{ animationDelay: product.delay }}
              >
                {product.images.map((imgSrc, imgIdx) => {
                  const isActive =
                    product.images.length === 1 || imgIdx === product2Index;
                  return (
                    <img
                      key={imgSrc}
                      src={imgSrc}
                      alt={product.alt}
                      decoding="async"
                      className={`hero-product-img ${
                        product.images.length > 1
                          ? isActive
                            ? "is-slide-active"
                            : "is-slide-inactive"
                          : ""
                      }`}
                    />
                  );
                })}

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
                  <span>Shop</span>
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
            <h2 className="section-heading centered-heading">HOW IT WORKS</h2>
            <div className="how-works-grid">
              {HOW_IT_WORKS.map((item) => (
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
            <h2 className="section-heading centered-heading">EIGHT FRAGRANCES</h2>
            <div className="eight-fragrances-grid">
              {EIGHT_FRAGRANCES.map((frag) => (
                <Link key={frag.name} href="/all-products" className="quiet-frag-card">
                  <img
                    src={frag.image}
                    alt={frag.name}
                    loading="lazy"
                    decoding="async"
                    className="quiet-frag-img"
                  />
                  <div className="quiet-frag-body">
                    <span className="quiet-frag-family">{frag.family}</span>
                    <h3 className="quiet-frag-name">{frag.name}</h3>
                    <p className="best-seller-origin">Made in Dubai Oil</p>
                    <p className="quiet-frag-notes">{frag.notes.join(" · ")}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Our Best Sellers */}
        <div className="best-sellers-wrapper">
          <section className="light-section best-sellers-section">
          <div className="section-inner">
            <div className="best-sellers-header">
              <h2 className="section-heading">FEATURED PRODUCTS</h2>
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
              {PRODUCTS_CATALOG.map((item) => (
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
                    <div className="best-seller-sizes">
                      <span className="size-pill">50ml</span>
                      <span className="size-pill is-active">100ml</span>
                      <span className="size-pill">Personalized</span>
                    </div>
                    <button
                      type="button"
                      className="quick-add-btn"
                      onClick={() => {
                        addToCart(item, "100ml", 1);
                        setCartOpen(true);
                      }}
                    >
                      Quick Add
                    </button>
                    <Link href={`/products/${item.slug}`} className="buy-now-btn pd-card-link-btn">
                      Buy Now
                    </Link>
                  </div>
                </div>
              ))}

              <a href="#products" className="best-seller-card explore-all-card">
                <span>Explore All</span>
                <FiArrowRight size={22} />
              </a>
            </div>

            {/* Stores Banner */}
            <div className="stores-banner">
              <div className="stores-banner-left">
                <h3 className="stores-title">
                  <span>LUXURY BOUTIQUES</span> ACROSS THE UAE
                </h3>
                <a href="#products" className="stores-btn">
                  Locate Our Stores <FiArrowRight />
                </a>
              </div>
              <div className="stores-banner-right">
                <p className="stores-desc">
                  Aviorr is the UAE&apos;s pioneering fragrance house offering top-notch,
                  value-for-money scents with exceptional expertise in the art &amp;
                  science of perfumery.
                </p>
                <p className="stores-tagline">UAE&apos;S FIRST PERFUME BAR</p>
              </div>
            </div>
          </div>
        </section>
        </div>

        {/* 8 Products 4x4 Showcase */}
        <section className="light-section">
          <div className="section-inner">
            <h2 className="section-heading centered-heading">OUR COLLECTION</h2>
            <div className="ap-grid-4 our-collection-grid-5">
              {[...PRODUCTS_CATALOG, ...PRODUCTS_CATALOG].map((item, idx) => (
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
                      <span className="best-seller-price">{formatINR(item.price)}</span>
                      <span className="best-seller-original">
                        {formatINR(item.originalPrice)}
                      </span>
                      <span className="best-seller-discount">{item.discountLabel}</span>
                    </div>
                    <button
                      type="button"
                      className="quick-add-btn"
                      onClick={() => {
                        addToCart(item, "100ml", 1);
                        setCartOpen(true);
                      }}
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="ap-load-more-wrap">
              <Link href="/all-products" className="ap-load-more-btn pd-card-link-btn">
                Explore more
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
                    FREE SHIPPING
                    <svg className="trust-underline" viewBox="0 0 120 8" fill="none">
                      <path d="M2 6C35 1.5 85 1.5 118 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </h4>
                  <p>24 hour UAE delivery</p>
                </div>
              </div>
              <div className="trust-item">
                <FiAward className="trust-icon" />
                <div>
                  <h4>
                    12 MONTH WARRANTY
                    <svg className="trust-underline" viewBox="0 0 120 8" fill="none">
                      <path d="M2 6C35 1.5 85 1.5 118 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </h4>
                  <p>12 month warranty on all Aviorr products</p>
                </div>
              </div>
              <div className="trust-item">
                <FiShield className="trust-icon" />
                <div>
                  <h4>
                    SECURE PAYMENT
                    <svg className="trust-underline" viewBox="0 0 120 8" fill="none">
                      <path d="M2 6C35 1.5 85 1.5 118 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </h4>
                  <p>Your payment information is processed through secure payment gateway</p>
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
