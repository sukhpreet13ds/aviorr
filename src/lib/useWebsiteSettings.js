"use client";

import { useEffect, useState } from "react";

export const DEFAULT_WEBSITE_SETTINGS = {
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
};

export function useWebsiteSettings() {
  const [settings, setSettings] = useState(DEFAULT_WEBSITE_SETTINGS);

  useEffect(() => {
    fetch("/api/website-settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d?.settings) {
          setSettings((prev) => ({ ...prev, ...d.settings }));
        }
      })
      .catch(() => {});
  }, []);

  return settings;
}
