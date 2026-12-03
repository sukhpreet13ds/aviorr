"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiFacebook, FiInstagram, FiYoutube } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [newsletterMsg, setNewsletterMsg] = useState("");
  const [newsletterErr, setNewsletterErr] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) return;
    setSubmitting(true);
    setNewsletterMsg("");
    setNewsletterErr(false);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Subscription failed");
      setNewsletterMsg(data.message || "Subscribed successfully!");
      setNewsletterEmail("");
    } catch (err) {
      setNewsletterErr(true);
      setNewsletterMsg(err.message || "Could not subscribe.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand-col">
          <Image
            src="/assets/aviorr1.png"
            alt="Aviorr"
            width={150}
            height={45}
            className="footer-logo"
          />
          <div className="footer-socials">
            <a href="#" aria-label="Facebook">
              <FiFacebook size={28} />
            </a>
            <a href="#" aria-label="Instagram">
              <FiInstagram size={28} />
            </a>
            <a href="#" aria-label="YouTube">
              <FiYoutube size={28} />
            </a>
            <a href="https://wa.me/97141234567" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <FaWhatsapp size={28} />
            </a>
          </div>
        </div>

        <div className="footer-links-col">
          <div>
            <h4>{t.footer.companyInfo}</h4>
            <ul>
              <li><Link href="/about-us">{t.footer.aboutUs}</Link></li>
              <li><Link href="/all-products">{t.nav.allProducts}</Link></li>
            </ul>
          </div>

          <div className="footer-connect">
            <h4>{t.footer.letsConnect}</h4>
            <a href="tel:+97141234567" className="footer-contact-link">
              +971 4 123 4567
            </a>
            <a href="mailto:support@aviorr.com" className="footer-contact-link">
              support@aviorr.com
            </a>
          </div>
        </div>

        <div className="footer-links-col">
          <h4>{t.footer.support}</h4>
          <ul>
            <li><a href="#">{t.footer.faqs}</a></li>
            <li><Link href="/customer-services">{t.footer.customerServices}</Link></li>
            <li><Link href="/privacy-policy">{t.footer.privacyPolicy}</Link></li>
            <li><Link href="/terms-conditions">{t.footer.termsConditions}</Link></li>
            <li><Link href="/shipping-policy">{t.footer.shippingPolicy}</Link></li>
            <li><Link href="/return-refund-policy">{t.footer.returnRefund}</Link></li>
          </ul>
        </div>

        <div className="footer-newsletter-col">
          <h3>{t.footer.newsletter}</h3>
          <form
            className="footer-newsletter-form"
            onSubmit={handleSubscribe}
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder={t.footer.emailPlaceholder}
              aria-label={t.footer.emailPlaceholder}
            />
            <button type="submit" disabled={submitting} aria-label="Subscribe">
              <FiArrowRight size={16} />
            </button>
          </form>
          {newsletterMsg && (
            <p
              style={{
                marginTop: 8,
                fontSize: 12,
                color: newsletterErr ? "#f87171" : "#DFA080",
              }}
            >
              {newsletterMsg}
            </p>
          )}
        </div>
      </div>

      <div className="footer-bottom" >
        <p>{t.footer.copyright} </p> <p>Designed &amp; Developed by <a href="https://skullsolution.com" target="_blank" style={{color: "#DFA080"}}>Skull Solution</a></p>
      </div>
    </footer>
  );
}
