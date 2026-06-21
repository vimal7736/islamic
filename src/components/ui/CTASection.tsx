"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function CTASection() {
  const { t } = useTranslation();
  return (
    <section id="enroll" className="w-full bg-white dark:bg-[#1a1a1a] py-24 relative overflow-hidden transition-colors duration-300">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#EF9F27]/20 rounded-full blur-[120px] opacity-30 dark:opacity-50 -translate-y-1/2 translate-x-1/3 transition-opacity"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1a4d2e] rounded-full blur-[100px] opacity-20 dark:opacity-50 translate-y-1/2 -translate-x-1/3 transition-opacity"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EF9F27]/10 border border-[#EF9F27]/20 text-[#EF9F27] text-sm font-bold uppercase tracking-wider mb-8 amiri-text rtl-flip">
            <StarIcon /> {t('cta.badge')}
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-[#1c1c1e] dark:text-white font-serif mb-6 leading-tight amiri-text rtl-flip transition-colors duration-300">
            {t('cta.title')}
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto amiri-text rtl-flip transition-colors duration-300">
            {t('cta.subtitle1')}<span className="text-[#EF9F27] font-bold">{t('cta.subtitle2')}</span>{t('cta.subtitle3')}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center rtl-flip">
            <button 
              onClick={() => window.dispatchEvent(new Event("openAdmissions"))}
              className="group relative overflow-hidden bg-[#EF9F27] text-[#0a2a1a] px-10 py-5 rounded-full font-bold text-lg hover:bg-[#d98b1e] transition-all shadow-xl shadow-[#EF9F27]/20 flex items-center gap-3 w-full sm:w-auto justify-center amiri-text"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t('cta.enroll')} <ArrowRight size={20} className="rtl-arrow group-hover:translate-x-1 transition-transform" />
              </span>
              {/* Shimmer Animation */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmer_1.5s_infinite] z-0" />
            </button>
            
            <button className="text-gray-700 dark:text-white px-10 py-5 rounded-full font-bold text-lg border-2 border-gray-200 dark:border-white/20 hover:border-gray-800 dark:hover:border-white hover:bg-gray-50 dark:hover:bg-white/5 transition-all flex items-center gap-3 w-full sm:w-auto justify-center amiri-text">
              <PlayCircle size={20} /> {t('cta.try')}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.4 7.4h7.6l-6.2 4.5 2.4 7.4-6.2-4.5-6.2 4.5 2.4-7.4-6.2-4.5h7.6z"/>
    </svg>
  );
}
