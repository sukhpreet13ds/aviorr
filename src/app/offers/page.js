"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiStar, FiTag } from "react-icons/fi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { formatINR, getLocalizedProduct } from "@/data/products";
import { fetchProducts } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import OfferCountdown from "@/components/OfferCountdown";

export default function OffersPage() {
  const { addToCart, setCartOpen } = useCart();
  const { lang, t } = useLanguage();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then((list) => {
      const active = list.filter((p) => (p.status || "Active") === "Active");
      const withOffers = active.filter(
        (p) =>
          p.offerEnabled ||
          Number(p.originalPrice) > Number(p.price) ||
          Boolean(p.discountLabel)
      );
      setProducts(withOffers.length > 0 ? withOffers : active);
    });
  }, []);

  const isAr = lang === "AR";

  return (
    <>
      <Header />
      <main className="offers-page">
        <div className="offers-container">
          <div className="offers-header">
            <span className="offers-pill">
              <FiTag size={13} /> {isAr ? "عروض لفترة محدودة" : "LIMITED TIME DEALS"}
            </span>
            <h1>{isAr ? "عروض حصرية" : "Exclusive Offers"}</h1>
            <p>
              {isAr
                ? "استمتع بخصومات حصرية على معطرات وعطور Aviorr المميزة."
                : "Grab exclusive deals on Aviorr's signature automotive & personal fragrances."}
            </p>
          </div>

          <div className="offers-grid">
            {products.map((rawItem) => {
              const item = getLocalizedProduct(rawItem, lang);
              return (
                <div key={item.id} className="best-seller-card">
                  <Link
                    href={`/products/${item.slug}`}
                    className={`best-seller-img-wrap ${(item.category || "").toLowerCase().includes("diffuser") ? "is-diffuser" : ""}`}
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
                            .join(" · ")
                        : item.notes}
                    </p>
                    <div className="best-seller-price-row">
                      <span className="best-seller-price">{formatINR(item.price, lang)}</span>
                      {Number(item.originalPrice) > Number(item.price) && (
                        <span className="best-seller-original">
                          {formatINR(item.originalPrice, lang)}
                        </span>
                      )}
                      {(item.offerEnabled && item.offerDiscount) || item.discountLabel ? (
                        <span className="best-seller-discount">
                          {item.offerEnabled && item.offerDiscount
                            ? isAr
                              ? `خصم ${item.offerDiscount}%`
                              : `${item.offerDiscount}% OFF`
                            : item.discountLabel}
                        </span>
                      ) : null}
                    </div>
                    {rawItem.offerEnabled && rawItem.offerEndsAt && (
                      <OfferCountdown endsAt={rawItem.offerEndsAt} />
                    )}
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
        </div>
      </main>
      <Footer />
    </>
  );
}
