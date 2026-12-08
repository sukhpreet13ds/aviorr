"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiAward,
  FiChevronLeft,
  FiChevronRight,
  FiPlay,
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
    desc: "Place it in the cup holder of your vehicle cabin for whisper-quiet, balanced micro-mist diffusion.",
    icon: "place",
  },
  {
    step: "03",
    title: "Refill",
    desc: "Add a new 20ml fragrance whenever you want a fresh mood.",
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

const VIDEO_SLIDES = [
  {
    src: "/assets/video1.mp4",
    poster: "/assets/video1thumnail.jpg",
    title: "Smart Car & Home Scent Diffuser",
    desc: "See what arrives at your door: your diffuser, your first fragrance and everything you need to start.",
    nextLabel: "Next",
  },
  {
    src: "/assets/video2.mp4",
    poster: "",
    title: "Precision Diffusion",
    desc: "Micro-mist technology delivers pure, consistent aroma throughout your cabin with whisper-quiet elegance.",
    nextLabel: "Previous",
  },
];

export default function Home() {
  const videoRef = useRef(null);
  const productsSectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const categoryShowcaseRef = useRef(null);
  const bestSellersRef = useRef(null);
  const scentsRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [videoSlide, setVideoSlide] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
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
    const categoryBoxes =
    Array.isArray(siteSettings.categoryBoxes) && siteSettings.categoryBoxes.length === 2
      ? siteSettings.categoryBoxes
      : [
          {
            title: "Car Diffusers",
            subtitle: "Nexo and Onyx. Each includes a fragrance.",
            linkText: "SHOP DIFFUSER",
            href: "/car-diffusers",
            image: "/assets/product1.png",
          },
          {
            title: "Aroma Oil Refills",
            subtitle: "Fragrances. 20ml. Made in Dubai.",
            linkText: "SHOP REFILL",
            href: "/fragrances",
            image: "/assets/productnew.jpg",
          },
        ];

  const scrollCategoryBoxes = (dir) => {
    const el = categoryShowcaseRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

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
    const categoryBoxes =
    Array.isArray(siteSettings.categoryBoxes) && siteSettings.categoryBoxes.length === 2
      ? siteSettings.categoryBoxes
      : [
          {
            title: "Car Diffusers",
            subtitle: "Nexo and Onyx. Each includes a fragrance.",
            linkText: "SHOP DIFFUSER",
            href: "/car-diffusers",
            image: "/assets/product1.png",
          },
          {
            title: "Aroma Oil Refills",
            subtitle: "Fragrances. 20ml. Made in Dubai.",
            linkText: "SHOP REFILL",
            href: "/fragrances",
            image: "/assets/productnew.jpg",
          },
        ];

  const scrollCategoryBoxes = (dir) => {
    const el = categoryShowcaseRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return () => observer.disconnect();
  }, []);

  const offerSlidesEnabled = siteSettings.offerSlidesEnabled !== false;
  const activeSlides = Array.isArray(siteSettings.offerSlides)
    ? siteSettings.offerSlides.map((src, idx) => ({
        src,
        alt: `Aviorr Collection Slide ${idx + 1}`,
      }))
    : SLIDES;

  useEffect(() => {
    if (!offerSlidesEnabled || activeSlides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % activeSlides.length);
    }, 4500);
    const categoryBoxes =
    Array.isArray(siteSettings.categoryBoxes) && siteSettings.categoryBoxes.length === 2
      ? siteSettings.categoryBoxes
      : [
          {
            title: "Car Diffusers",
            subtitle: "Nexo and Onyx. Each includes a fragrance.",
            linkText: "SHOP DIFFUSER",
            href: "/car-diffusers",
            image: "/assets/product1.png",
          },
          {
            title: "Aroma Oil Refills",
            subtitle: "Fragrances. 20ml. Made in Dubai.",
            linkText: "SHOP REFILL",
            href: "/fragrances",
            image: "/assets/productnew.jpg",
          },
        ];

  const scrollCategoryBoxes = (dir) => {
    const el = categoryShowcaseRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return () => clearInterval(timer);
  }, [activeSlide, offerSlidesEnabled, activeSlides.length]);

  const categoryBoxes =
    Array.isArray(siteSettings.categoryBoxes) && siteSettings.categoryBoxes.length === 2
      ? siteSettings.categoryBoxes
      : [
          {
            title: "Car Diffusers",
            subtitle: "Nexo and Onyx. Each includes a fragrance.",
            linkText: "SHOP DIFFUSER",
            href: "/car-diffusers",
            image: "/assets/product1.png",
          },
          {
            title: "Aroma Oil Refills",
            subtitle: "Fragrances. 20ml. Made in Dubai.",
            linkText: "SHOP REFILL",
            href: "/fragrances",
            image: "/assets/productnew.jpg",
          },
        ];

  const scrollCategoryBoxes = (dir) => {
    const el = categoryShowcaseRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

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
            <a href="#products" className="hero-cta-btn">
              Explore Products
            </a>
          </div>
        </section>

        {/* Category Showcase: Two Big Boxes (Car Diffusers & Aroma Oil Refills) */}
        <section className="category-showcase-section" aria-label="Featured Categories">
          <h2 className="category-family-title">Elevate Every Mile</h2>
          <div ref={categoryShowcaseRef} className="category-showcase-grid">
            {categoryBoxes.map((box, idx) => (
              <Link
                key={`${box.title}-${idx}`}
                href={box.href || (idx === 0 ? "/car-diffusers" : "/fragrances")}
                className="category-showcase-card"
              >
                <img
                  src={box.image}
                  alt={box.title}
                  loading="lazy"
                  decoding="async"
                  className="category-showcase-bg"
                />
                <div className="category-showcase-overlay" aria-hidden="true" />
                <div className="category-showcase-content">
                  <h2>{box.title}</h2>
                  <p>{box.subtitle}</p>
                  <span className="category-showcase-link">
                    <span>{box.linkText}</span>
                    <FiArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Next 100vh: Four Machines Section */}
        <section id="products" ref={productsSectionRef} className="products-section">
          <div className="machines-section-header">
            <span className="machines-eyebrow">THE MACHINES</span>
            <h2 className="machines-title">Choose your diffuser</h2>
            <p className="machines-subtitle">Every diffuser comes with a fragrance.</p>
          </div>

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
        {offerSlidesEnabled && activeSlides.length > 0 && (
          <section className="white-slider-section">
            <Link href="/offers" className="white-slider-container" aria-label="View Offers">
              {activeSlides.map((slide, idx) => (
                <img
                  key={`${slide.src}-${idx}`}
                  src={slide.src}
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  className={`white-slider-img ${
                    idx === activeSlide % activeSlides.length ? "is-active" : ""
                  }`}
                />
              ))}

              <div className="white-slider-controls" role="tablist" aria-label="Slide navigation">
                {activeSlides.map((slide, idx) => (
                  <button
                    key={`${slide.src}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide % activeSlides.length}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`white-slider-bar ${
                      idx === activeSlide % activeSlides.length ? "is-active" : ""
                    }`}
                    onClick={() => setActiveSlide(idx)}
                  >
                    <span
                      key={
                        idx === activeSlide % activeSlides.length
                          ? `fill-${activeSlide}`
                          : `idle-${idx}`
                      }
                      className="white-slider-bar-fill"
                    />
                  </button>
                ))}
              </div>
            </Link>
          </section>
        )}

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

        {/* Eight Fragrances: Curved Card Grid (No Pricing) */}
        <section id="eight-fragrances" className="eight-fragrances-curved-section">
          <div className="section-inner">
            <div className="eight-fragrances-header">
              <h2 className="section-heading centered-heading" style={{ color: "#ffffff", marginBottom: 8 }}>
                {t.sections.eightFragrances}
              </h2>
              <p className="eight-fragrances-subtitle">AROMA OIL · 20ML · MADE IN DUBAI</p>
            </div>
            <div className="eight-fragrances-cards-grid">
              {catalogProducts
                .filter(
                  (p) =>
                    (p.category || "").toLowerCase() === "fragrances" &&
                    p.showInEightFragrances !== false
                )
                .map((rawFrag) => {
                  const frag = getLocalizedProduct(rawFrag, lang);
                  return (
                    <div key={frag.id} className="best-seller-card eight-frag-product-card">
                      <Link href={`/products/${frag.slug}`} className="best-seller-img-wrap">
                        <img
                          src={frag.image}
                          alt={frag.name}
                          loading="lazy"
                          decoding="async"
                          className="best-seller-img"
                        />
                      </Link>
                      <div className="best-seller-body">
                        <div className="best-seller-title-row">
                          <Link href={`/products/${frag.slug}`} className="best-seller-link">
                            <h3 className="best-seller-name">{frag.name}</h3>
                          </Link>
                          {(Number(frag.reviewCount) || 0) > 0 && (
                            <span className="best-seller-rating">
                              <FiStar className="rating-star" /> {frag.rating}
                            </span>
                          )}
                        </div>
                        <p className="best-seller-notes">
                          {frag.family && (
                            <strong style={{ color: "#a65f45" }}>{frag.family} · </strong>
                          )}
                          {frag.scentNotes &&
                          (frag.scentNotes.top ||
                            frag.scentNotes.middle ||
                            frag.scentNotes.base)
                            ? [
                                frag.scentNotes.top,
                                frag.scentNotes.middle,
                                frag.scentNotes.base,
                              ]
                                .filter(Boolean)
                                .join(" | ")
                            : frag.notes}
                        </p>
                        <p className="best-seller-origin">{t.sections.madeInDubai}</p>
                        <button
                          type="button"
                          className="quick-add-btn"
                          onClick={() => {
                            addToCart(rawFrag, "100ml", 1);
                            setCartOpen(true);
                          }}
                        >
                          {t.sections.quickAdd}
                        </button>
                        <Link href={`/products/${frag.slug}`} className="buy-now-btn pd-card-link-btn">
                          {t.sections.buyNow}
                        </Link>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </section>

        {/* Video Showcase Section (Left Video, Right Content + Next Slide) */}
        <section className="video-showcase-section" aria-label="Experience Aviorr">
          <div className="section-inner video-showcase-grid">
            <div className="video-showcase-media">
              <video
                key={VIDEO_SLIDES[videoSlide].src}
                ref={videoRef}
                src={VIDEO_SLIDES[videoSlide].src}
                poster={VIDEO_SLIDES[videoSlide].poster || undefined}
                controls
                playsInline
                preload="metadata"
                className="video-showcase-player"
                onPlay={(e) => {
                  setIsVideoPlaying(true);
                  document.querySelectorAll("video").forEach((v) => {
                    if (v !== e.currentTarget) v.pause();
                  });
                }}
                onPause={() => setIsVideoPlaying(false)}
                onEnded={() => setIsVideoPlaying(false)}
              />
              {!isVideoPlaying && (
                <button
                  type="button"
                  className="video-center-play-btn"
                  aria-label="Play video"
                  onClick={() => videoRef.current?.play()}
                >
                  <FiPlay size={26} />
                </button>
              )}
            </div>
            <div className="video-showcase-content">
              <h2>{VIDEO_SLIDES[videoSlide].title}</h2>
              <p>{VIDEO_SLIDES[videoSlide].desc}</p>
              <div className="video-showcase-actions">
                <Link href="/car-diffusers" className="video-showcase-shop-btn">
                  Shop Diffusers
                </Link>
                <button
                  type="button"
                  className="video-showcase-next-btn"
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.pause();
                      videoRef.current.currentTime = 0;
                    }
                    setIsVideoPlaying(false);
                    setVideoSlide((prev) => (prev + 1) % VIDEO_SLIDES.length);
                  }}
                >
                  {videoSlide > 0 && <FiArrowLeft size={16} />}
                  <span>{VIDEO_SLIDES[videoSlide].nextLabel}</span>
                  {videoSlide === 0 && <FiArrowRight size={16} />}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Smart App Control Section */}
        <section className="app-control-section" aria-label="Scent Lab App Control">
          <div className="app-control-inner">
            <div>
              <p className="app-control-eyebrow">SCENT LAB MOBILE APP</p>
              <h2>Control Your Diffuser From Your Phone</h2>
              <p className="app-control-desc">
                Connect your Nexo or Onyx diffuser via Bluetooth to the Scent Lab app (iOS &amp; Android) for effortless, personalised fragrance control in your car or home.
              </p>
              <Link href="/products-info" className="video-showcase-shop-btn">
                View Full Products Info
              </Link>
            </div>
            <div className="app-control-cards">
              <div className="app-control-card">
                <h3>One-Tap Start &amp; Standby</h3>
                <p>Start, pause, or rename your diffuser directly from your phone.</p>
              </div>
              <div className="app-control-card">
                <h3>Custom Schedules &amp; Timers</h3>
                <p>Set running time (5–60 s), pause intervals (90–600 s), and Home Mode timers.</p>
              </div>
              <div className="app-control-card">
                <h3>3 Intensity Levels</h3>
                <p>Switch between Low (0.02 g/h), Medium (0.05 g/h), and High (0.13 g/h).</p>
              </div>
              <div className="app-control-card">
                <h3>Ambient Breathing Light</h3>
                <p>Cycle through white, yellow, and blue lighting effects or turn them off.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Care & Safety FAQ Section */}
        <section className="light-section care-faq-section" aria-label="Care and Safety FAQ">
          <div className="section-inner">
            <h2 className="section-heading centered-heading">Care &amp; Safety FAQ</h2>
            <div className="care-faq-list">
              {[
                {
                  q: "How should I position the diffuser after filling?",
                  a: "Keep the device upright after filling. Do not tilt or invert it.",
                },
                {
                  q: "What should I do before transporting the diffuser?",
                  a: "Empty the oil bottle before transport to prevent leakage.",
                },
                {
                  q: "Can I cover the device or place adapters near the mist outlet?",
                  a: "Do not cover the device while running, and keep power sockets and adapters away from the mist outlet.",
                },
                {
                  q: "Where should I store the diffuser and aroma oils?",
                  a: "Keep out of reach of children and pets, and store in a dry, cool place.",
                },
                {
                  q: "What if the oil is ingested or contacts eyes?",
                  a: "Do not ingest the oil. If it contacts eyes, rinse with water and seek medical help if irritation persists.",
                },
                {
                  q: "How do I clean the diffuser if unused for a long time?",
                  a: "Put 95% industrial alcohol in the empty bottle and run the device for 10–15 minutes, then turn off and pour the alcohol out. Repeat every 1–2 months.",
                },
              ].map((faq, idx) => (
                <div key={faq.q} className="care-faq-item">
                  <button
                    type="button"
                    className="care-faq-btn"
                    aria-expanded={openFaqIdx === idx}
                    onClick={() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <FiChevronRight
                      size={17}
                      style={{
                        transform: openFaqIdx === idx ? "rotate(-90deg)" : "rotate(90deg)",
                        transition: "transform 0.2s ease",
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {openFaqIdx === idx && <p className="care-faq-ans">{faq.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stores Banner */}
        {/* <section className="light-section">
          <div className="section-inner">
            <div className="stores-banner" style={{ marginTop: 0 }}>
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
        </section> */}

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
