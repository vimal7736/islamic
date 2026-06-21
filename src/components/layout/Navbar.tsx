"use client";

import React, { useState } from "react";
import Link from "next/link";
import TaneLeafLogo from "../ui/TaneLeafLogo";
import { useTranslation } from "react-i18next";
import { Info, BookOpen, LayoutDashboard, UserPlus, Home } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import LanguageSwitcher from "../ui/LanguageSwitcher";

export default function Navbar() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('home');

  const handleNav = (tabId: string, elementId: string) => {
    setActiveTab(tabId);
    if (elementId === 'join') {
      window.dispatchEvent(new Event("openAdmissions"));
    } else if (elementId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="w-full bg-[#f8fafc]/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md fixed top-0 z-50 border-b border-gray-200 dark:border-[#262626] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2">
                <TaneLeafLogo className="h-10 w-10 text-[#1a4d2e]" />
                <span className="sr-only">Tane</span>
              </Link>
            </div>
            <div className="hidden lg:flex items-center gap-8 rtl-flip">
              <a href="#about" className="text-gray-800 dark:text-gray-200 hover:text-[#1a4d2e] dark:hover:text-[#8fbc8f] font-medium transition-colors amiri-text">{t('nav.about')}</a>
              <a href="#curriculum" className="text-gray-800 dark:text-gray-200 hover:text-[#1a4d2e] dark:hover:text-[#8fbc8f] font-medium transition-colors amiri-text">{t('nav.curriculum')}</a>
              <a href="#dashboard" className="text-gray-800 dark:text-gray-200 hover:text-[#1a4d2e] dark:hover:text-[#8fbc8f] font-medium transition-colors amiri-text">{t('nav.dashboard')}</a>
              <a href="#enroll" className="text-gray-800 dark:text-gray-200 hover:text-[#1a4d2e] dark:hover:text-[#8fbc8f] font-medium transition-colors amiri-text">{t('nav.enroll')}</a>
            </div>
            <div className="flex items-center gap-6">
              <LanguageSwitcher />
              <ThemeToggle />
              <button 
                onClick={() => window.dispatchEvent(new Event("openAdmissions"))}
                className="hidden lg:block bg-[#1a4d2e] text-white px-5 py-2.5 rounded-full font-medium hover:bg-[#123821] transition-colors shadow-lg shadow-[#1a4d2e]/20 amiri-text rtl-flip"
              >
                {t('nav.join')}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-6 left-0 right-0 flex justify-center items-center z-50 px-4">
        <div className="mobile-radio-input rtl-flip w-full max-w-sm shadow-2xl !rounded-full overflow-hidden">
          <label>
            <Home size={20} />
            <span className="text-[10px] font-medium amiri-text">Home</span>
            <input type="radio" name="mobile-nav" checked={activeTab === 'home'} onChange={() => handleNav('home', 'home')} />
          </label>
          <label>
            <BookOpen size={20} />
            <span className="text-[10px] font-medium amiri-text">{t('nav.curriculum')}</span>
            <input type="radio" name="mobile-nav" checked={activeTab === 'curriculum'} onChange={() => handleNav('curriculum', 'curriculum')} />
          </label>
          <label>
            <LayoutDashboard size={20} />
            <span className="text-[10px] font-medium amiri-text">{t('nav.dashboard')}</span>
            <input type="radio" name="mobile-nav" checked={activeTab === 'dashboard'} onChange={() => handleNav('dashboard', 'dashboard')} />
          </label>
          <label>
            <UserPlus size={20} />
            <span className="text-[10px] font-medium amiri-text">{t('nav.join')}</span>
            <input type="radio" name="mobile-nav" checked={activeTab === 'join'} onChange={() => handleNav('join', 'join')} />
          </label>
        </div>
      </div>
    </>
  );
}
