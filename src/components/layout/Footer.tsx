"use client";

import React from "react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-[#1c1c1e] text-white pt-10 md:pt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 rtl-flip amiri-text">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-2xl font-serif mb-2 md:mb-4 text-[#eab308]">Tane</h2>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
              {t('footer.tagline')}
            </p>
          </div>
          <div className="col-span-1">
            <h3 className="font-semibold text-base md:text-lg mb-3 md:mb-4 text-white">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2 text-gray-400 text-xs md:text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('footer.aboutUs')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('footer.courses')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('footer.admissions')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('footer.fees')}</a></li>
            </ul>
          </div>
          <div className="col-span-1">
            <h3 className="font-semibold text-base md:text-lg mb-3 md:mb-4 text-white">{t('footer.legal')}</h3>
            <ul className="space-y-2 text-gray-400 text-xs md:text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('footer.privacy')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('footer.terms')}</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-semibold text-base md:text-lg mb-3 md:mb-4 text-white">{t('footer.contact')}</h3>
            <ul className="space-y-2 text-gray-400 text-xs md:text-sm">
              <li className="dir-ltr">Email: info@tane.edu</li>
              <li className="dir-ltr">Phone: +1 234 567 890</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 md:mt-12 pt-6 md:pt-8 flex justify-center text-gray-500 text-xs md:text-sm text-center">
          <p>{t('footer.rights').replace('{{year}}', new Date().getFullYear().toString())}</p>
        </div>
      </div>
    </footer>
  );
}
