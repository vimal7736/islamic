"use client";

import { useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "../i18n";

export default function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Read saved language from localStorage
    const savedLang = localStorage.getItem('i18nextLng');
    if (savedLang && savedLang !== i18n.language) {
      i18n.changeLanguage(savedLang);
    }

    // Listen to language change to update dir and localStorage
    const handleLangChange = (lng: string) => {
      document.documentElement.dir = i18n.dir(lng);
      document.documentElement.lang = lng;
      localStorage.setItem('i18nextLng', lng);
    };
    
    i18n.on('languageChanged', handleLangChange);
    // Initial setup
    handleLangChange(i18n.language);
    
    return () => {
      i18n.off('languageChanged', handleLangChange);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
