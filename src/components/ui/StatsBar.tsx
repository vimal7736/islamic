"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function StatsBar() {
  const { t } = useTranslation();
  const stats = [
    { label: t('stats.students'), value: "500+" },
    { label: t('stats.teachers'), value: "12" },
    { label: t('stats.subjects'), value: "8" },
  ];

  return (
    <section className="w-full bg-[#f8fafc] dark:bg-neutral-950 py-8 sm:py-16 border-b border-gray-200 dark:border-neutral-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-2 sm:gap-8 divide-x divide-gray-200 dark:divide-neutral-800">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center justify-center text-center px-4 group rtl-flip"
            >
              <div className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#1a4d2e] dark:text-emerald-500 mb-1 sm:mb-2 font-serif group-hover:scale-110 transition-transform amiri-text">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-sm md:text-base leading-tight text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wider amiri-text">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
