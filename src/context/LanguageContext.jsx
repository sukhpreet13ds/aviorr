"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS } from "@/i18n/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("EN");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aviorr_lang");
      if (saved === "AR" || saved === "EN") {
        setLangState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const isArabic = lang === "AR";
    document.documentElement.lang = isArabic ? "ar" : "en";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    try {
      localStorage.setItem("aviorr_lang", lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const setLang = (nextLang) => {
    setLangState(nextLang === "AR" ? "AR" : "EN");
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
