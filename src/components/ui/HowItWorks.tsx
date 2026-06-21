"use client";

import React from "react";
import { motion } from "framer-motion";
import { UserPlus, CalendarCheck, MonitorPlay, TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function HowItWorks() {
  const { t } = useTranslation();
  
  const steps = [
    {
      icon: UserPlus,
      title: t('howItWorks.step1'),
      desc: t('howItWorks.step1desc')
    },
    {
      icon: CalendarCheck,
      title: t('howItWorks.step2'),
      desc: t('howItWorks.step2desc')
    },
    {
      icon: MonitorPlay,
      title: t('howItWorks.step3'),
      desc: t('howItWorks.step3desc')
    },
    {
      icon: TrendingUp,
      title: t('howItWorks.step4'),
      desc: t('howItWorks.step4desc')
    }
  ];

  return (
    <section id="how-it-works" className="w-full bg-white dark:bg-neutral-900 py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-[#1c1c1e] dark:text-neutral-50 font-serif mb-4 amiri-text"
          >
            {t('howItWorks.title')}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto amiri-text"
          >
            {t('howItWorks.subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 justify-items-center relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-12 right-12 h-0.5 bg-gradient-to-r from-[#1a4d2e]/10 via-[#1a4d2e]/30 to-[#1a4d2e]/10 -z-10" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="flex flex-col items-center text-center w-full px-2 md:px-4 mb-6 md:mb-0 relative group"
              >
                <div className="w-16 h-16 md:w-24 md:h-24 bg-[#f8fafc] dark:bg-neutral-800 rounded-full border-2 md:border-4 border-white dark:border-neutral-900 shadow-md md:shadow-lg flex items-center justify-center mb-3 md:mb-6 text-[#1a4d2e] dark:text-emerald-500 group-hover:scale-110 group-hover:bg-[#1a4d2e] dark:group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h3 className="text-sm md:text-xl font-bold text-[#1c1c1e] dark:text-neutral-50 mb-1 md:mb-3 amiri-text rtl-flip">{step.title}</h3>
                <p className="text-[11px] md:text-base leading-tight md:leading-normal text-gray-600 dark:text-gray-400 amiri-text rtl-flip">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
