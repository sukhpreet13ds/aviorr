"use client";

import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { useLanguage } from "@/context/LanguageContext";

const ABOUT_CONTENT = {
  EN: {
    eyebrow: "ABOUT Aviorr",
    title: "The Art of Scenting Every Journey",
    lead: "Aviorr redefines the in-car fragrance experience through refined fragrance compositions, sophisticated design, and effortless technology. Every detail is crafted to transform your drive into a moment of distinction.",
    cards: [
      {
        image: "/assets/productnew.jpg",
        title: "Signature Fragrances",
        desc: "Distinctive fragrance compositions designed to elevate every journey.",
      },
      {
        image: "/assets/product1.png",
        title: "Designed for the Drive",
        desc: "Sophisticated diffuser designs that complement modern automotive interiors.",
      },
      {
        image: "/assets/heroBg.webp",
        title: "Crafted for Distinction",
        desc: "A seamless blend of fragrance, design, and technology.",
      },
    ],
  },
  AR: {
    eyebrow: "عن Aviorr",
    title: "فن تعطير كل رحلة",
    lead: "تعيد Aviorr تعريف تجربة عطور السيارات من خلال تركيبات عطرية راقية وتصميم متقن وتقنية سهلة الاستخدام. صُممت كل تفصيلة لتحويل قيادتك إلى لحظة من التميز.",
    cards: [
      {
        image: "/assets/productnew.jpg",
        title: "عطور مميزة",
        desc: "تركيبات عطرية فريدة صُممت للارتقاء بكل رحلة.",
      },
      {
        image: "/assets/product1.png",
        title: "مصممة للقيادة",
        desc: "تصاميم معطرات راقية تتناغم مع المقصورات الداخلية الحديثة للسيارات.",
      },
      {
        image: "/assets/heroBg.webp",
        title: "صُنعت للتميز",
        desc: "مزيج متناغم من العطر والتصميم والتقنية.",
      },
    ],
  },
};

export default function AboutUsPage() {
  const { lang } = useLanguage();
  const c = ABOUT_CONTENT[lang] || ABOUT_CONTENT.EN;

  return (
    <>
      <Header />
      <main className="about-page">
        <div className="about-container">
          <section className="about-hero">
            <p className="auth-eyebrow">{c.eyebrow}</p>
            <h1>{c.title}</h1>
            <p className="about-lead">{c.lead}</p>
          </section>

          <section className="about-pillars-grid">
            {c.cards.map((card) => (
              <div key={card.title} className="about-pillar-card" style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ width: "100%", aspectRatio: "4 / 3", overflow: "hidden" }}>
                  <img
                    src={card.image}
                    alt={card.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div style={{ padding: "22px" }}>
                  <h3 style={{ marginBottom: 8 }}>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
