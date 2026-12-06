"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS } from "@/i18n/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("EN");

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem("aviorr_lang");
        if (saved === "AR" || saved === "EN") {
          setLangState(saved);
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const isArabic = lang === "AR";
    document.documentElement.lang = isArabic ? "ar" : "en";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (nextLang) => {
    const normalized = nextLang === "AR" ? "AR" : "EN";
    setLangState(normalized);
    try {
      localStorage.setItem("aviorr_lang", normalized);
    } catch {
      // ignore
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        isRTL: lang === "AR",
        t: TRANSLATIONS[lang] || TRANSLATIONS.EN,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
