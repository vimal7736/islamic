"use client";

import { useTranslation } from "react-i18next";

import { motion } from "framer-motion";
import FloatingTabletDashboard from "@/components/ui/FloatingTabletDashboard";
import FutureTechRing from "@/components/ui/FutureTechRing";
import DailyRoutineWatch from "@/components/ui/DailyRoutineWatch";
import StatsBar from "@/components/ui/StatsBar";
import InteractiveSubjects from "@/components/ui/InteractiveSubjects";
import HowItWorks from "@/components/ui/HowItWorks";
import CTASection from "@/components/ui/CTASection";
import { ArrowRight, BookOpen, Clock, Globe, Users } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center overflow-hidden">
      
      {/* HERO SECTION - FULL WIDTH CONTAINER */}
      <div className="w-full bg-[#0a2a1a] dark:bg-[#1a1a1a] rounded-b-[3rem] shadow-2xl mb-12 relative overflow-hidden transition-colors duration-300">
        <section id="about" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 md:py-32 flex flex-col md:flex-row items-center justify-between relative z-10">
        
        {/* Decorative Background Elements */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-[#EF9F27]/10 rounded-full blur-[80px] pointer-events-none -z-10 animate-pulse dark:hidden"></div>
        <div className="absolute bottom-10 right-1/2 w-96 h-96 bg-[#1a4d2e]/40 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse dark:hidden" style={{ animationDelay: '2s' }}></div>

        <motion.div 
          className="md:w-1/2 z-10 md:pr-10"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.h1 variants={fadeIn} className="text-3xl md:text-5xl font-bold text-white dark:text-[#4ade80] leading-[1.2] mb-3 md:mb-6 amiri-text rtl-flip transition-colors duration-300">
            {t('hero.title1')}<span className="text-[#EF9F27] dark:text-[#facc15] transition-colors duration-300">{t('hero.title2')}</span>{t('hero.title3')}<br/>
            {t('hero.title4')}
          </motion.h1>
          <motion.p variants={fadeIn} className="text-base md:text-xl text-gray-300 dark:text-[#86efac] mb-6 md:mb-10 max-w-lg leading-relaxed font-medium amiri-text rtl-flip transition-colors duration-300">
            {t('hero.description')}
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-3 md:gap-4 rtl-flip w-full max-w-xs sm:max-w-none">
            <button 
              onClick={() => window.dispatchEvent(new Event("openAdmissions"))}
              className="bg-[#EF9F27] dark:bg-[#facc15] text-[#0a2a1a] dark:text-neutral-900 px-6 py-3 md:px-8 md:py-4 rounded-full font-bold hover:bg-[#d98b1e] dark:hover:bg-[#eab308] hover:-translate-y-1 transition-all shadow-xl shadow-[#EF9F27]/20 dark:shadow-[#facc15]/20 flex items-center justify-center gap-2 amiri-text text-sm md:text-base w-full sm:w-auto"
            >
              {t('hero.enrollBtn')} <ArrowRight className="w-4 h-4 md:w-5 md:h-5 rtl-arrow" />
            </button>
            <button className="bg-transparent px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-white dark:text-[#4ade80] border-2 border-white/20 dark:border-[#4ade80]/20 hover:border-white dark:hover:border-[#4ade80] hover:bg-white/10 dark:hover:bg-[#4ade80]/10 hover:-translate-y-1 transition-all text-center amiri-text text-sm md:text-base w-full sm:w-auto">
              {t('hero.tryClassBtn')}
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="md:w-1/2 mt-16 md:mt-0 relative flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-[#EF9F27]/20 to-[#1a4d2e]/40 blur-[120px] rounded-full z-0 dark:hidden"></div>
          <div className="z-10 relative scale-110 md:scale-125 flex items-center justify-center">
            <FutureTechRing />
            <div className="absolute inset-0 flex items-center justify-center z-20 scale-[0.6] pointer-events-auto">
              <DailyRoutineWatch />
            </div>
          </div>
        </motion.div>
        </section>
      </div>

      <StatsBar />

      <InteractiveSubjects />

      <HowItWorks />

      {/* DAILY ROUTINE SECTION (TABLET) */}
      <section id="dashboard" className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-24 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
        <motion.div 
          className="md:w-1/2 rtl-flip"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-bold text-[#1c1c1e] dark:text-neutral-50 mb-4 md:mb-6 font-serif amiri-text">
            {t('daily.title')}
          </motion.h2>
          <motion.p variants={fadeIn} className="text-base md:text-lg text-gray-600 dark:text-gray-300 mb-6 md:mb-8 leading-relaxed amiri-text">
            {t('daily.subtitle')}
          </motion.p>
          <motion.div variants={stagger} className="space-y-4 md:space-y-6">
            {[
              { icon: Clock, title: t('daily.f1Title'), desc: t('daily.f1Desc') },
              { icon: BookOpen, title: t('daily.f2Title'), desc: t('daily.f2Desc') },
              { icon: Globe, title: t('daily.f3Title'), desc: t('daily.f3Desc') },
              { icon: Users, title: t('daily.f4Title'), desc: t('daily.f4Desc') }
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeIn} className="flex gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#1a4d2e]/10 flex items-center justify-center shrink-0">
                  <feature.icon className="text-[#1a4d2e] w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="rtl-flip">
                  <h3 className="text-lg md:text-xl font-bold text-[#1c1c1e] dark:text-neutral-50 mb-1 amiri-text">{feature.title}</h3>
                  <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 amiri-text">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        <motion.div 
          className="md:w-1/2 flex flex-col justify-center gap-12"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center w-full px-4">
            <h2 className="text-2xl md:text-5xl font-bold text-[#1c1c1e] dark:text-neutral-50 font-serif mb-2 md:mb-4 amiri-text">{t('tablet.title')}</h2>
            <p className="text-sm md:text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto amiri-text">
              {t('tablet.subtitle')}
            </p>
          </div>
          <div className="relative w-full flex justify-center">
            <div className="absolute inset-0 bg-[#1a4d2e]/10 dark:bg-emerald-900/20 blur-[120px] rounded-full z-0 translate-y-10 scale-150"></div>
            <FloatingTabletDashboard />
          </div>
        </motion.div>
      </section>

      <CTASection />

    </div>
  );
}
