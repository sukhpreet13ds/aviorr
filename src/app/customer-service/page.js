"use client";

import { useState } from "react";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { useWebsiteSettings } from "@/lib/useWebsiteSettings";
import { useLanguage } from "@/context/LanguageContext";

const CS_COPY = {
  EN: {
    eyebrow: "WE'RE HERE TO HELP",
    title: "Customer Service",
    lead: "Need assistance? Whether it's an order enquiry or a question about your fragrance, our team is here to help.",
    formTitle: "Send us a Message",
    success: "Thank you for reaching out. Our support team will get back to you shortly.",
    name: "Name",
    namePh: "Your full name",
    email: "Email",
    phone: "Phone Number",
    message: "Message",
    messagePh: "How can we help you?",
    send: "Send Message",
    contactTitle: "Contact Details",
    contactSub: "Connect directly with Aviorr Customer Care for order tracking, returns, and fragrance recommendations.",
    phoneLbl: "Phone",
    emailLbl: "Email",
    hoursLbl: "Support Hours",
    hoursVal: "Monday – Saturday, 10:00 AM – 7:00 PM GST",
    hqLbl: "Headquarters",
  },
  AR: {
    eyebrow: "نحن هنا لمساعدتك",
    title: "خدمة العملاء",
    lead: "هل تحتاج إلى مساعدة؟ سواء كان استفساراً حول طلبية أو سؤالاً يتعلق بعطرك، فإن فريقنا هنا لمساعدتك.",
    formTitle: "أرسل لنا رسالة",
    success: "شكراً لتواصلك معنا. سيتواصل معك فريق الدعم قريباً.",
    name: "الاسم",
    namePh: "اسمك الكامل",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    message: "الرسالة",
    messagePh: "كيف يمكننا مساعدتك؟",
    send: "إرسال الرسالة",
    contactTitle: "بيانات التواصل",
    contactSub: "تواصل مباشرة مع خدمة عملاء Aviorr لمتابعة الطلبات والاسترجاع وتوصيات العطور.",
    phoneLbl: "الهاتف",
    emailLbl: "البريد الإلكتروني",
    hoursLbl: "ساعات العمل",
    hoursVal: "الإثنين – السبت، 10:00 صباحاً – 7:00 مساءً بتوقيت الإمارات",
    hqLbl: "المقر الرئيسي",
  },
};

export default function CustomerServicesPage() {
  const siteSettings = useWebsiteSettings();
  const { lang } = useLanguage();
  const c = CS_COPY[lang] || CS_COPY.EN;
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <>
      <Header />
      <main className="cs-page">
        <div className="cs-container">
          <div className="cs-header">
            <p className="auth-eyebrow">{c.eyebrow}</p>
            <h1>{c.title}</h1>
            <p className="cs-lead">{c.lead}</p>
          </div>

          <div className="cs-grid">
            {/* Left: Contact Form */}
            <form className="cs-form-card" onSubmit={handleSubmit}>
              <h2>{c.formTitle}</h2>
              {submitted && <p className="auth-success">{c.success}</p>}

              <div className="auth-field">
                <label htmlFor="cs-name">{c.name}</label>
                <input
                  id="cs-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={c.namePh}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="cs-email">{c.email}</label>
                <input
                  id="cs-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </div>

              <div className="auth-field">
                <label htmlFor="cs-phone">{c.phone}</label>
                <input
                  id="cs-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+971 50 123 4567"
                />
              </div>

              <div className="auth-field">
                <label htmlFor="cs-message">{c.message}</label>
                <textarea
                  id="cs-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={c.messagePh}
                />
              </div>

              <button type="submit" className="auth-submit-btn">
                {c.send}
              </button>
            </form>

            {/* Right: Company Details */}
            <aside className="cs-info-card">
              <h2>{c.contactTitle}</h2>
              <p className="cs-info-sub">{c.contactSub}</p>

              <div className="cs-info-list">
                <div className="cs-info-item">
                  <FiPhone className="cs-info-icon" />
                  <div>
                    <strong>{c.phoneLbl}</strong>
                    <a
                      href={`tel:${(siteSettings.phone || "+97141234567").replace(/\s+/g, "")}`}
                      dir="ltr"
                      style={{ direction: "ltr", unicodeBidi: "embed", display: "inline-block" }}
                    >
                      {siteSettings.phone}
                    </a>
                  </div>
                </div>

                <div className="cs-info-item">
                  <FiMail className="cs-info-icon" />
                  <div>
                    <strong>{c.emailLbl}</strong>
                    <a href={`mailto:${siteSettings.email}`}>{siteSettings.email}</a>
                  </div>
                </div>

                <div className="cs-info-item">
                  <FiClock className="cs-info-icon" />
                  <div>
                    <strong>{c.hoursLbl}</strong>
                    <span>{c.hoursVal}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
