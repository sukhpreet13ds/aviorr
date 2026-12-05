import { NextResponse } from "next/server";
import { readDataJson, saveUploadedImage, writeDataJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/adminAuth";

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
      const uploadedHeroImg = await saveUploadedImage(formData.get("heroImageFile"));
      if (uploadedHeroImg) {
        payload.heroImage = uploadedHeroImg;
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

    const nextSettings = {
      ...DEFAULT_SETTINGS,
      ...(existing && !Array.isArray(existing) ? existing : {}),
      ...payload,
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
