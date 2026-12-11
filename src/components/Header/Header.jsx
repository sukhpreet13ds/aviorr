"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FiMenu,
    FiSearch,
    FiShoppingBag,
    FiUser,
    FiX,
    FiGlobe,
} from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatINR, getLocalizedProduct } from "@/data/products";
import { fetchProducts } from "@/lib/api";
import { useWebsiteSettings } from "@/lib/useWebsiteSettings";

const FEATURED_ITEMS = [
    {
        name: "Aviorr Aroma Diffuser",
        image: "/assets/product1.png",
        href: "#products",
    },
    {
        name: "Aviorr Midnight Ember",
        image: "/assets/product2.png",
        href: "#products",
    },
    {
        name: "White Haven",
        image: "/assets/product2-1.png",
        href: "#products",
    },
    {
        name: "Aviorr GT",
        image: "/assets/product3.png",
        href: "#products",
    },
];

const MENU_LINKS = [
    { label: "All Products", href: "/all-products" },
    { label: "Car Diffusers", href: "/car-diffusers" },
    { label: "Fragrances", href: "/fragrances" },
    { label: "Featured Products", href: "/#featured-products" },
    { label: "About Aviorr", href: "/about-us" },
    { label: "Contact Us", href: "/customer-service" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [langOpen, setLangOpen] = useState(false);
    const { lang, setLang, t } = useLanguage();
    const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
    const [marqueeConfig, setMarqueeConfig] = useState({
        enabled: true,
        text: "",
        textAr: "",
    });
    const searchInputRef = useRef(null);
    const { setCartOpen, totalCount } = useCart();
    const siteSettings = useWebsiteSettings();
    const showMegaMenuProducts = siteSettings.showMegaMenuProducts !== false;
    const [catalogProducts, setCatalogProducts] = useState([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const checkAuth = () => {
            try {
                const raw = localStorage.getItem("aviorr_user");
                const parsed = raw ? JSON.parse(raw) : null;
                setIsLoggedIn(Boolean(parsed && parsed.email));
            } catch {
                setIsLoggedIn(false);
            }
        };
        checkAuth();
        window.addEventListener("storage", checkAuth);
        return () => window.removeEventListener("storage", checkAuth);
    }, []);

    useEffect(() => {
        fetchProducts().then((list) =>
            setCatalogProducts(list.filter((p) => (p.status || "Active") === "Active"))
        );
    }, []);

    useEffect(() => {
        const loadMarquee = () => {
            try {
                const saved = localStorage.getItem("aviorr_marquee_config");
                if (saved) {
                    const parsed = JSON.parse(saved);
                    setMarqueeConfig((prev) => ({
                        enabled: typeof parsed.enabled === "boolean" ? parsed.enabled : prev.enabled,
                        text: parsed.text || prev.text,
                        textAr: parsed.textAr || "",
                    }));
                }
            } catch {
                // ignore
            }
        };
        loadMarquee();
        window.addEventListener("aviorr-marquee-update", loadMarquee);
        window.addEventListener("storage", loadMarquee);
        return () => {
            window.removeEventListener("aviorr-marquee-update", loadMarquee);
            window.removeEventListener("storage", loadMarquee);
        };
    }, []);

    useEffect(() => {
        if (lang !== "AR" || !marqueeConfig.text || marqueeConfig.textAr) return;
        fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: marqueeConfig.text }),
        })
            .then((r) => r.json())
            .then((d) => {
                if (!d?.textAr) return;
                setMarqueeConfig((prev) => ({ ...prev, textAr: d.textAr }));
                try {
                    const saved = localStorage.getItem("aviorr_marquee_config");
                    const parsed = saved ? JSON.parse(saved) : {};
                    localStorage.setItem(
                        "aviorr_marquee_config",
                        JSON.stringify({ ...parsed, textAr: d.textAr })
                    );
                } catch {
                    // ignore
                }
            })
            .catch(() => {});
    }, [lang, marqueeConfig.text, marqueeConfig.textAr]);

    const filteredProducts = catalogProducts.filter((item) => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;
        return (
            item.name.toLowerCase().includes(q) ||
            item.notes.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        );
    });

    useEffect(() => {
        const onScroll = () => setIsHeaderScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                setMenuOpen(false);
                setLangOpen(false);
                setSearchOpen(false);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    useEffect(() => {
        const value = menuOpen || searchOpen ? "hidden" : "";
        document.documentElement.style.overflow = value;
        document.body.style.overflow = value;
        return () => {
            document.documentElement.style.overflow = "";
            document.body.style.overflow = "";
        };
    }, [menuOpen, searchOpen]);

    useEffect(() => {
        if (searchOpen) {
            setTimeout(() => searchInputRef.current?.focus(), 80);
        }
    }, [searchOpen]);

    return (
        <>
            {marqueeConfig.enabled && (
                <Link href="/offers" className="top-marquee-bar" aria-label="Black Friday Sale">
                    <div className="top-marquee-track">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <span key={i}>
                                {lang === "AR"
                                    ? marqueeConfig.textAr || marqueeConfig.text || t.marqueeDefault
                                    : marqueeConfig.text || t.marqueeDefault}
                            </span>
                        ))}
                    </div>
                </Link>
            )}

            <header className={`site-header ${isHeaderScrolled ? "is-scrolled" : ""}`}>
                <div className="header-inner">
                    <div className="header-left-group">
                        <button
                            type="button"
                            className="header-action header-menu-btn"
                            aria-label="Menu"
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen(true)}
                        >
                            <svg
                                width="26"
                                height="26"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                            >
                                <line x1="3" y1="8" x2="21" y2="8" />
                                <line x1="3" y1="15" x2="14" y2="15" />
                            </svg>
                        </button>
                    </div>

                    <a href="/" className="header-logo" aria-label="Aviorr Home">
                        <Image
                            src="/assets/aviorr1.png"
                            alt="Aviorr"
                            width={180}
                            height={54}
                            priority
                            className="header-logo-img"
                        />
                    </a>

                    <nav className="header-nav" aria-label="Header actions">
                        <button
                            type="button"
                            className="header-action"
                            aria-label="Search"
                            onClick={() => setSearchOpen(true)}
                        >
                            <FiSearch size={19} />
                        </button>

                        <div className="lang-dropdown-wrap">
                            <button
                                type="button"
                                className="header-action lang-dropdown-trigger"
                                aria-label="Language switcher"
                                aria-expanded={langOpen}
                                onClick={() => setLangOpen((o) => !o)}
                            >
                                <FiGlobe size={20} />
                            </button>

                            {langOpen && (
                                <div className="lang-dropdown-menu" role="menu">
                                    <button
                                        type="button"
                                        role="menuitem"
                                        className={`lang-drop-item ${lang === "EN" ? "is-active" : ""}`}
                                        onClick={() => {
                                            setLang("EN");
                                            setLangOpen(false);
                                        }}
                                    >
                                        English
                                    </button>
                                    <button
                                        type="button"
                                        role="menuitem"
                                        className={`lang-drop-item ${lang === "AR" ? "is-active" : ""}`}
                                        onClick={() => {
                                            setLang("AR");
                                            setLangOpen(false);
                                        }}
                                    >
                                        العربية
                                    </button>
                                </div>
                            )}
                        </div>

                        <button
                            type="button"
                            className="header-action header-cart-btn"
                            aria-label="Cart"
                            onClick={() => setCartOpen(true)}
                        >
                            <FiShoppingBag size={20} />
                            {totalCount > 0 && <span className="cart-badge-count">{totalCount}</span>}
                        </button>

                        <Link
                            href={isLoggedIn ? "/account" : "/login"}
                            className="header-action header-login-btn"
                            aria-label={isLoggedIn ? "Account" : "Login"}
                        >
                            <FiUser size={20} />
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Mega Menu Overlay */}
            <div
                className={`mega-menu-backdrop ${menuOpen ? "is-open" : ""}`}
                onClick={() => setMenuOpen(false)}
                aria-hidden={!menuOpen}
            >
                <div
                    className={`mega-menu-panel ${menuOpen ? "is-open" : ""}`}
                    style={
                        !showMegaMenuProducts
                            ? { gridTemplateColumns: "1fr", width: "min(360px, 100vw)" }
                            : undefined
                    }
                    onClick={(e) => e.stopPropagation()}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Navigation Menu"
                >
                    {/* Left Navigation Column */}
                    <div className="mega-menu-left">
                        <div className="mega-menu-top">
                            {/* <p className="mega-menu-eyebrow">{t.nav.featured}</p> */}
                            <ul className="mega-menu-list">
                                <li><Link href="/all-products" className="mega-menu-link" onClick={() => setMenuOpen(false)}>{t.nav.allProducts}</Link></li>
                                <li><Link href="/car-diffusers" className="mega-menu-link" onClick={() => setMenuOpen(false)}>{t.nav.carDiffusers}</Link></li>
                                <li><Link href="/fragrances" className="mega-menu-link" onClick={() => setMenuOpen(false)}>{t.nav.fragrances}</Link></li>
                                <li><Link href="/about-us" className="mega-menu-link" onClick={() => setMenuOpen(false)}>{t.nav.aboutAviorr}</Link></li>
                                <li><Link href="/customer-service" className="mega-menu-link" onClick={() => setMenuOpen(false)}>{t.nav.contactUs}</Link></li>
                                <li>
                                    <Link
                                        href="/offers"
                                        className="mega-menu-link mega-menu-offers-shine"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {t.nav.offers}
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Center Featured Products Grid */}
                    {showMegaMenuProducts && (
                        <div className="mega-menu-right">
                            <p className="mega-menu-grid-title">{t.nav.featuredProductsTitle}</p>
                            <div className="mega-menu-grid">
                                {(catalogProducts.filter((p) => p.showInMegaMenu).length > 0
                                    ? catalogProducts.filter((p) => p.showInMegaMenu).map((p) => ({
                                        name: getLocalizedProduct(p, lang).name,
                                        image: p.image,
                                        href: `/products/${p.slug}`,
                                    }))
                                    : FEATURED_ITEMS
                                ).map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className="mega-menu-card"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                        <span className="mega-menu-card-label">{item.name}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    <button
                        type="button"
                        className="mega-menu-close"
                        aria-label="Close menu"
                        onClick={() => setMenuOpen(false)}
                    >
                        <FiX size={20} />
                    </button>
                </div>
            </div>

            {/* Search Overlay */}
            <div
                className={`search-overlay-backdrop ${searchOpen ? "is-open" : ""}`}
                onClick={() => setSearchOpen(false)}
                aria-hidden={!searchOpen}
            >
                <div
                    className={`search-overlay-modal ${searchOpen ? "is-open" : ""}`}
                    onClick={(e) => e.stopPropagation()}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Search Products"
                >
                    <div className="search-input-row">
                        <FiSearch size={19} className="search-input-icon" />
                        <input
                            ref={searchInputRef}
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t.search.placeholder}
                            aria-label="Search perfumes"
                        />
                        <button
                            type="button"
                            className="search-close-btn"
                            aria-label="Close search"
                            onClick={() => setSearchOpen(false)}
                        >
                            <FiX size={18} />
                        </button>
                    </div>

                    <div className="search-suggestions">
                        <p className="search-suggestions-label">
                            {searchQuery.trim() ? t.search.suggested : t.search.popular}
                        </p>

                        {filteredProducts.length === 0 ? (
                            <p className="search-empty">{t.search.empty} &ldquo;{searchQuery}&rdquo;.</p>
                        ) : (
                            <div className="search-suggestions-list">
                                {filteredProducts.map((rawItem) => {
                                    const item = getLocalizedProduct(rawItem, lang);
                                    return (
                                    <Link
                                        key={item.id}
                                        href={`/products/${item.slug}`}
                                        className="search-suggestion-item"
                                        onClick={() => setSearchOpen(false)}
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="search-suggestion-img"
                                        />
                                        <div className="search-suggestion-meta">
                                            <h4>{item.name}</h4>
                                            <p>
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
                                                          .join(" · ")
                                                    : item.notes}
                                            </p>
                                        </div>
                                        <div className="search-suggestion-price">
                                            <span>{formatINR(item.price, lang)}</span>
                                            {Number(item.originalPrice) > Number(item.price) && (
                                                <small>{formatINR(item.originalPrice, lang)}</small>
                                            )}
                                        </div>
                                    </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
