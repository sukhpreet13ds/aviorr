import { NextResponse } from "next/server";
import { readDataJson, saveUploadedImage, writeDataJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

const SETTINGS_FILE = "website_settings.json";

const DEFAULT_SETTINGS = {
  heroTitle: "Crafted for the Road",
  heroSubtitle:
    "Elevated automotive & personal fragrances engineered for unforgettable journeys.",
  heroImage: "/assets/heroBg.webp",
  heroVideoName: "/assets/hero-vide.mp4",
  phone: "+971 4 123 4567",
  email: "support@aviorr.com",
  address: "Aviorr Fragrance House, Dubai, United Arab Emirates",
  facebook: "https://facebook.com/aviorr",
  instagram: "https://instagram.com/aviorr",
  youtube: "https://youtube.com/aviorr",
  whatsapp: "https://wa.me/97141234567",
  showFacebook: true,
  showInstagram: true,
  showYoutube: true,
  showWhatsapp: true,
  showMegaMenuProducts: true,
  offerSlidesEnabled: true,
  offerSlides: ["/assets/slide1.jpg", "/assets/slide2.jpg", "/assets/slide3.jpg"],
  categoryBoxes: [
    {
      title: "Car Diffusers",
      subtitle: "Nexo and Onyx. Each includes a fragrance.",
      linkText: "SHOP DIFFUSER",
      href: "/car-diffusers",
      image: "/assets/product1.png",
    },
    {
      title: "Aroma Oil Refills",
      subtitle: "Eight fragrances. 20ml. Made in Dubai.",
      linkText: "SHOP REFILL",
      href: "/fragrances",
      image: "/assets/productnew.jpg",
    },
  ],
  machines: [
    {
      name: "AVIORR Nexo Black",
      subName: "Smart Car Diffuser",
      price: "AED 333.00",
      productId: "aviorr-nexo-black-smart-car-diffuser",
      image: "/assets/product1.png",
    },
    {
      name: "AVIORR Nexo White",
      subName: "Smart Car Diffuser",
      price: "AED 333.00",
      productId: "aviorr-nexo-white-smart-car-diffuser",
      image: "/assets/product2.png",
    },
    {
      name: "AVIORR Onyx Black",
      subName: "Smart Car Diffuser",
      price: "AED 288.00",
      productId: "aviorr-onyx-black-smart-car-diffuser",
      image: "/assets/product3.png",
    },
    {
      name: "AVIORR Onyx Silver",
      subName: "Smart Car Diffuser",
      price: "AED 288.00",
      productId: "aviorr-onyx-silver-smart-car-diffuser",
      image: "/assets/productnew.jpg",
    },
  ],
};

export async function GET() {
  const saved = await readDataJson(SETTINGS_FILE, DEFAULT_SETTINGS);
  const settings = {
    ...DEFAULT_SETTINGS,
    ...(saved && !Array.isArray(saved) ? saved : {}),
    machines:
      saved && Array.isArray(saved.machines) && saved.machines.length === 4
        ? saved.machines
        : DEFAULT_SETTINGS.machines,
  };
  return NextResponse.json({ settings });
}

export async function POST(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const contentType = req.headers.get("content-type") || "";
    let payload = {};
    let uploadedMachines = {};

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const raw = String(formData.get("settings") || "{}");
      payload = JSON.parse(raw);

      for (let i = 0; i < 4; i += 1) {
        const file = formData.get(`machineImage_${i}`);
        const savedPath = await saveUploadedImage(file);
        if (savedPath) {
          uploadedMachines[i] = savedPath;
        }
      }
      for (let i = 0; i < 2; i += 1) {
        const file = formData.get(`categoryBoxImage_${i}`);
        const savedPath = await saveUploadedImage(file);
        if (savedPath) {
          if (!Array.isArray(payload.categoryBoxes)) {
            payload.categoryBoxes = [...DEFAULT_SETTINGS.categoryBoxes];
          }
          if (payload.categoryBoxes[i]) {
            payload.categoryBoxes[i] = { ...payload.categoryBoxes[i], image: savedPath };
          }
        }
      }
      const uploadedHeroImg = await saveUploadedImage(formData.get("heroImageFile"));
      if (uploadedHeroImg) {
        payload.heroImage = uploadedHeroImg;
      }
      const uploadedOfferSlide = await saveUploadedImage(formData.get("offerSlideFile"));
      if (uploadedOfferSlide) {
        const baseSlides = Array.isArray(payload.offerSlides)
          ? payload.offerSlides
          : DEFAULT_SETTINGS.offerSlides;
        payload.offerSlides = [...baseSlides, uploadedOfferSlide];
      }
    } else {
      payload = await req.json();
    }

    const existing = await readDataJson(SETTINGS_FILE, DEFAULT_SETTINGS);
    const baseMachines = Array.isArray(payload.machines) && payload.machines.length === 4
      ? payload.machines
      : existing.machines || DEFAULT_SETTINGS.machines;

    const nextMachines = baseMachines.map((m, idx) => ({
      name: String(m.name || "").trim(),
      subName: String(m.subName || "").trim(),
      price: String(m.price || "").trim(),
      productId: String(m.productId || "").trim(),
      image:
        uploadedMachines[idx] ||
        (String(m.image || "").startsWith("blob:")
          ? existing.machines?.[idx]?.image || DEFAULT_SETTINGS.machines[idx].image
          : String(m.image || DEFAULT_SETTINGS.machines[idx].image)),
    }));

    const rawSlides = Array.isArray(payload.offerSlides)
      ? payload.offerSlides
      : Array.isArray(existing?.offerSlides)
      ? existing.offerSlides
      : DEFAULT_SETTINGS.offerSlides;
    const nextSlides = rawSlides.filter(
      (s) => typeof s === "string" && s.trim() && !s.startsWith("blob:")
    );

    const baseCategoryBoxes =
      Array.isArray(payload.categoryBoxes) && payload.categoryBoxes.length === 2
        ? payload.categoryBoxes
        : Array.isArray(existing?.categoryBoxes) && existing.categoryBoxes.length === 2
        ? existing.categoryBoxes
        : DEFAULT_SETTINGS.categoryBoxes;
    const nextCategoryBoxes = baseCategoryBoxes.map((b, idx) => ({
      title: String(b.title || DEFAULT_SETTINGS.categoryBoxes[idx].title).trim(),
      subtitle: String(b.subtitle || DEFAULT_SETTINGS.categoryBoxes[idx].subtitle).trim(),
      linkText: String(b.linkText || DEFAULT_SETTINGS.categoryBoxes[idx].linkText).trim(),
      href: String(b.href || DEFAULT_SETTINGS.categoryBoxes[idx].href).trim(),
      image: String(b.image || "").startsWith("blob:")
        ? existing?.categoryBoxes?.[idx]?.image || DEFAULT_SETTINGS.categoryBoxes[idx].image
        : String(b.image || DEFAULT_SETTINGS.categoryBoxes[idx].image),
    }));

    const nextSettings = {
      ...DEFAULT_SETTINGS,
      ...(existing && !Array.isArray(existing) ? existing : {}),
      ...payload,
      offerSlides: nextSlides,
      categoryBoxes: nextCategoryBoxes,
      machines: nextMachines,
    };

    await writeDataJson(SETTINGS_FILE, nextSettings);
    return NextResponse.json({ ok: true, settings: nextSettings });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to save website settings" },
      { status: 500 }
    );
  }
}
