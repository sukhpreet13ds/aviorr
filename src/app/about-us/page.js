"use client";

import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { useLanguage } from "@/context/LanguageContext";

const ABOUT_CONTENT = {
  EN: {
    eyebrow: "ABOUT AVIORR",
    title: "The Art of Scenting Every Journey",
    lead: "Aviorr redefines the in-car fragrance experience through refined fragrance compositions, sophisticated design, and effortless technology. Every detail is crafted to transform your drive into a moment of distinction.",
    introExtra:
      "Born in the UAE, Aviorr brings together Dubai-crafted 20ml aroma oil refills and precision-engineered smart car diffusers—Nexo and Onyx. Whether you are commuting through the city or embarking on a long highway drive, our micro-mist diffusion technology ensures a clean, balanced, and lasting cabin atmosphere.",
    cards: [
      {
        image: "/assets/about11.webp",
        title: "Signature Fragrances",
        desc: "Distinctive fragrance compositions designed to elevate every journey.",
        extra:
          "Each 20ml aroma oil refill is crafted in Dubai using pure essential and aroma oils—free from water dilution. From crisp, energizing profiles to warm, evening-inspired depth, every scent is formulated to perform reliably in UAE heat while remaining smooth and never overwhelming.",
      },
      {
        image: "/assets/about22.webp",
        title: "Designed for the Drive",
        desc: "Sophisticated diffuser designs that complement modern automotive interiors.",
        extra:
          "Available in Nexo (Black & White) and Onyx (Black & Silver), our diffusers fit effortlessly into your vehicle cup holder or personal space. With whisper-quiet micro-mist diffusion, subtle ambient breathing light, and Type-C power, every element is built for daily convenience.",
      },
      {
        image: "/assets/about33.webp",
        title: "Crafted for Distinction",
        desc: "A seamless blend of fragrance, design, and technology.",
        extra:
          "Pair your diffuser via Bluetooth with the Scent Lab mobile app (iOS & Android) for complete control at your fingertips. Switch between three intensity levels, set custom misting and pause schedules, and enjoy Vehicle Mode or Home Mode—backed by a 12-month warranty and 24-hour UAE delivery.",
      },
    ],
  },
  AR: {
    eyebrow: "عن Aviorr",
    title: "فن تعطير كل رحلة",
    lead: "تعيد Aviorr تعريف تجربة عطور السيارات من خلال تركيبات عطرية راقية وتصميم متقن وتقنية سهلة الاستخدام. صُممت كل تفصيلة لتحويل قيادتك إلى لحظة من التميز.",
    introExtra:
      "وُلدت Aviorr في دولة الإمارات العربية المتحدة لتجمع بين عبوات الزيوت العطرية المصنوعة في دبي بحجم 20 مل ومعطرات السيارات الذكية المصممة بدقة—Nexo و Onyx. سواء كنت في تنقلك اليومي داخل المدينة أو في رحلة طويلة، تضمن تقنية الرذاذ الدقيق أجواءً نقية ومتوازنة تدوم طويلاً داخل المقصورة.",
    cards: [
      {
        image: "/assets/about11.webp",
        title: "عطور مميزة",
        desc: "تركيبات عطرية فريدة صُممت للارتقاء بكل رحلة.",
        extra:
          "تُصنع كل عبوة زيت عطري بحجم 20 مل في دبي باستخدام زيوت عطرية نقية خالية من تخفيف الماء. من الروائح المنعشة المفعمة بالحيوية إلى النفحات الدافئة الراقية، صُمم كل عطر ليثبت بكفاءة في أجواء الإمارات مع انتشار ناعم ومتوازن لا يثقل الحواس.",
      },
      {
        image: "/assets/about22.webp",
        title: "مصممة للقيادة",
        desc: "تصاميم معطرات راقية تتناغم مع المقصورات الداخلية الحديثة للسيارات.",
        extra:
          "تتوفر أجهزة التعطير بطرازَي Nexo (أسود وأبيض) و Onyx (أسود وفضي)، لتستقر بسهولة في حامل الأكواب بسيارتك أو في مساحتك الخاصة. بفضل تقنية الرذاذ الدقيق الهادئة والإضاءة المحيطية المتدرجة ومنفذ Type-C، صُمم كل جزء لراحتك اليومية.",
      },
      {
        image: "/assets/about33.webp",
        title: "صُنعت للتميز",
        desc: "مزيج متناغم من العطر والتصميم والتقنية.",
        extra:
          "اربط معطرك عبر البلوتوث بتطبيق Scent Lab للهواتف (iOS و Android) لتحكم كامل بين يديك. بدّل بين ثلاثة مستويات للتركيز، واضبط جداول التشغيل والتوقف المخصصة، واستمتع بوضع السيارة أو وضع المنزل—مع ضمان لمدة 12 شهراً وتوصيل خلال 24 ساعة في الإمارات.",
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
            <p className="about-lead" style={{ marginTop: 14, opacity: 0.85 }}>
              {c.introExtra}
            </p>
          </section>

          <section className="about-zig-list">
            {c.cards.map((card, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <div
                  key={card.title}
                  className={`about-zig-card ${isReversed ? "is-reversed" : ""}`}
                >
                  <div className="about-zig-media">
                    <img src={card.image} alt={card.title} className="about-zig-img" />
                  </div>
                  <div className="about-zig-body">
                    <h3>{card.title}</h3>
                    <p className="about-zig-sub">{card.desc}</p>
                    <p className="about-zig-extra">{card.extra}</p>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
