"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Heart, Globe, Star, Compass, Shield, Users, Lightbulb, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function InteractiveSubjects() {
  const { t } = useTranslation();
  
  const subjects = [
    {
      id: 1,
      name: t('curriculum.subjects.quran.name'),
      tagline: t('curriculum.subjects.quran.tagline'),
      icon: BookOpen,
      topics: ["Tajweed Rules", "Hifz (Memorization)", "Tafseer Basics", "Makharij"],
      levels: { beginner: 100, intermediate: 100, advanced: 60 }
    },
    {
      id: 2,
      name: t('curriculum.subjects.aqeedah.name'),
      tagline: t('curriculum.subjects.aqeedah.tagline'),
      icon: Shield,
      topics: ["Six Articles of Faith", "Tawheed", "Names of Allah", "Islamic Worldview"],
      levels: { beginner: 100, intermediate: 80, advanced: 40 }
    },
    {
      id: 3,
      name: t('curriculum.subjects.salah.name'),
      tagline: t('curriculum.subjects.salah.tagline'),
      icon: Compass,
      topics: ["Wudu & Taharah", "Conditions of Salah", "Fasting Rules", "Zakat Basics"],
      levels: { beginner: 100, intermediate: 100, advanced: 80 }
    },
    {
      id: 4,
      name: t('curriculum.subjects.arabic.name'),
      tagline: t('curriculum.subjects.arabic.tagline'),
      icon: Globe,
      topics: ["Alphabet & Phonics", "Vocabulary", "Basic Grammar", "Conversational Arabic"],
      levels: { beginner: 100, intermediate: 60, advanced: 20 }
    },
    {
      id: 5,
      name: t('curriculum.subjects.seerah.name'),
      tagline: t('curriculum.subjects.seerah.tagline'),
      icon: Star,
      topics: ["Early Life in Makkah", "Migration to Madinah", "Battles & Treaties", "Prophetic Character"],
      levels: { beginner: 100, intermediate: 80, advanced: 50 }
    },
    {
      id: 6,
      name: t('curriculum.subjects.duas.name'),
      tagline: t('curriculum.subjects.duas.tagline'),
      icon: Heart,
      topics: ["Morning & Evening Adhkar", "Prayer Du'as", "Manners of Supplication", "Memorization"],
      levels: { beginner: 100, intermediate: 100, advanced: 100 }
    },
    {
      id: 7,
      name: t('curriculum.subjects.akhlaq.name'),
      tagline: t('curriculum.subjects.akhlaq.tagline'),
      icon: Users,
      topics: ["Respecting Parents", "Honesty & Trust", "Brotherhood", "Controlling Anger"],
      levels: { beginner: 100, intermediate: 100, advanced: 60 }
    },
    {
      id: 8,
      name: t('curriculum.subjects.general.name'),
      tagline: t('curriculum.subjects.general.tagline'),
      icon: Lightbulb,
      topics: ["Stories of the Prophets", "Islamic Golden Age", "Geography of Islam", "Contemporary Issues"],
      levels: { beginner: 100, intermediate: 70, advanced: 40 }
    }
  ];

  const [activeSubject, setActiveSubject] = useState(subjects[0]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    let animationId: number;
    let scrollAmount = 0;
    const scroll = () => {
      if (scrollRef.current) {
        scrollAmount += 0.3; // Much slower speed (0.3 pixels per frame)
        if (scrollAmount >= 1) {
          scrollRef.current.scrollLeft += 1;
          scrollAmount -= 1;
        }
        if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth / 2) {
          scrollRef.current.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <section id="curriculum" className="w-full bg-[#f8fafc] dark:bg-neutral-950 py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-[#1c1c1e] dark:text-neutral-50 font-serif mb-4 amiri-text"
          >
            {t('curriculum.title')}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto amiri-text"
          >
            {t('curriculum.subtitle')}
          </motion.p>
        </div>

        {/* The Tabs */}
        <div 
          className="relative w-full mb-10 pb-4 md:pb-0 before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-8 before:bg-gradient-to-r before:from-[#f8fafc] dark:before:from-neutral-950 before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-8 after:bg-gradient-to-l after:from-[#f8fafc] dark:after:from-neutral-950 after:to-transparent"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-3 px-4 md:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-full"
          >
            {[0, 1].map((half) => (
              <React.Fragment key={half}>
                {subjects.map((subject, index) => {
                  const isActive = activeSubject.id === subject.id;
                  const Icon = subject.icon;
                  return (
                    <button
                      key={`${subject.id}-${half}`}
                      onClick={() => setActiveSubject(subject)}
                      className={`flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 w-[72px] py-2 md:w-auto md:py-3 md:px-5 rounded-2xl md:rounded-full text-[10px] leading-tight text-center md:text-sm font-bold transition-all duration-300 shrink-0 amiri-text ${
                        isActive 
                          ? "bg-[#1a4d2e] dark:bg-emerald-600 text-white shadow-lg shadow-[#1a4d2e]/30 md:scale-105" 
                          : "bg-white dark:bg-neutral-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-neutral-800 hover:border-[#1a4d2e]/30 hover:bg-[#1a4d2e]/5 dark:hover:bg-emerald-900/20"
                      }`}
                      title={subject.name}
                    >
                      <Icon className={`w-6 h-6 md:w-[18px] md:h-[18px] shrink-0 ${isActive ? "text-[#eab308]" : "text-gray-400"}`} />
                      <span className="block text-center">{subject.name}</span>
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Detailed Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-neutral-900 rounded-2xl md:rounded-3xl p-5 md:p-12 shadow-sm border border-gray-100 dark:border-neutral-800 flex flex-col md:flex-row gap-6 md:gap-12 transition-colors duration-300"
          >
            {/* Left: Topics */}
            <div className="md:w-1/2 rtl-flip">
              <h3 className="text-xl md:text-2xl font-bold text-[#1c1c1e] dark:text-neutral-50 mb-4 md:mb-6 flex items-center gap-2 md:gap-3 amiri-text">
                <activeSubject.icon className="text-[#EF9F27]" size={24} />
                {activeSubject.name} {t('curriculum.topics')}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
                {activeSubject.topics.map((topic, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-[#1a4d2e] dark:text-emerald-500 shrink-0 mt-0.5" size={18} />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Levels */}
            <div className="md:w-1/2 bg-[#f8fafc] dark:bg-neutral-950 rounded-xl md:rounded-2xl p-4 md:p-8 rtl-flip transition-colors duration-300">
              <h4 className="text-xs md:text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4 md:mb-6 amiri-text">{t('curriculum.availability')}</h4>
              
              <div className="space-y-4 md:space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-bold text-[#1c1c1e] dark:text-neutral-200 mb-2 amiri-text">
                    <span>{t('curriculum.beginner')}</span>
                    <span className="text-[#1a4d2e] dark:text-emerald-400">{activeSubject.levels.beginner}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${activeSubject.levels.beginner}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-[#1a4d2e] dark:bg-emerald-500 rounded-full"
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm font-bold text-[#1c1c1e] dark:text-neutral-200 mb-2 amiri-text">
                    <span>{t('curriculum.intermediate')}</span>
                    <span className="text-[#1a4d2e] dark:text-emerald-400">{activeSubject.levels.intermediate}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${activeSubject.levels.intermediate}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-[#1a4d2e] dark:bg-emerald-500 rounded-full opacity-80"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold text-[#1c1c1e] dark:text-neutral-200 mb-2 amiri-text">
                    <span>{t('curriculum.advanced')}</span>
                    <span className="text-[#1a4d2e] dark:text-emerald-400">{activeSubject.levels.advanced}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${activeSubject.levels.advanced}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                      className="h-full bg-[#1a4d2e] dark:bg-emerald-500 rounded-full opacity-60"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
