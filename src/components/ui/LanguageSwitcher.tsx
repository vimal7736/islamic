"use client";

import { useTranslation } from "react-i18next";
import { Languages } from "lucide-react";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language.startsWith('ar') ? 'en' : 'ar';
    i18n.changeLanguage(nextLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-[#1a4d2e] dark:bg-emerald-600 hover:bg-[#143b23] dark:hover:bg-emerald-700 text-white rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95 border border-white/10 group"
      title={i18n.language.startsWith('ar') ? 'Switch to English' : 'التبديل إلى العربية'}
    >
      <Languages size={20} className="group-hover:rotate-12 transition-transform" />
      <span className="sr-only">
        {i18n.language.startsWith('ar') ? 'English' : 'عربي'}
      </span>
    </button>
  );
}
