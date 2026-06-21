"use client";

import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Play, CheckCircle2, Clock, BookOpen, GraduationCap, Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function FloatingTabletDashboard() {
  const { t } = useTranslation();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      className="relative w-full max-w-2xl aspect-[4/3] perspective-[2000px] z-20 cursor-crosshair"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full"
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* The Tablet Hardware */}
        <div className="absolute inset-0 bg-[#f9fafb] rounded-[2.5rem] border-[12px] border-white shadow-2xl overflow-hidden ring-1 ring-gray-200">
          
          {/* Inner Shadow / Glare */}
          <div className="absolute top-0 right-0 w-full h-[150%] bg-gradient-to-bl from-white/60 to-transparent -rotate-12 pointer-events-none z-50"></div>

          {/* Top Bar */}
          <div className="h-6 w-full flex items-center justify-center bg-white border-b border-gray-100 z-40 relative">
            <div className="w-20 h-1.5 rounded-full bg-gray-200"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300 ml-3"></div>
          </div>

          {/* Software Dashboard UI */}
          <div className="p-6 h-[calc(100%-1.5rem)] flex gap-6 bg-[#f8fafc] dark:bg-neutral-950 transition-colors duration-300">
            
            {/* Sidebar */}
            <div className="hidden sm:flex w-16 md:w-20 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-sm flex-col items-center py-4 md:py-6 gap-6 md:gap-8 transition-colors duration-300 shrink-0">
              <div className="w-12 h-12 bg-[#1a4d2e] dark:bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-md">
                <GraduationCap size={24} />
              </div>
              <div className="flex flex-col gap-6 text-gray-400">
                <BookOpen className="text-[#1a4d2e]" size={24} />
                <Calendar size={24} />
                <GraduationCap size={24} />
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col gap-4 md:gap-6 min-w-0">
              
              {/* Header */}
              <div className="flex justify-between items-center bg-white dark:bg-neutral-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-800 transition-colors duration-300 rtl-flip">
                <div>
                  <h3 className="font-bold text-[#1c1c1e] dark:text-neutral-50 amiri-text">{t('dashboard.welcome')}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 amiri-text">{t('dashboard.subtitle')}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="px-4 py-2 bg-gray-50 dark:bg-neutral-800 rounded-lg flex items-center gap-2">
                    <Clock size={16} className="text-[#1a4d2e] dark:text-emerald-400" />
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300">09:41 AM</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-6 h-full">
                
                {/* Live Class Player Widget */}
                <div className="flex-1 bg-white dark:bg-neutral-900 rounded-2xl border border-gray-100 dark:border-neutral-800 shadow-sm overflow-hidden flex flex-col relative group rtl-flip transition-colors duration-300 min-w-[200px]">
                  <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md z-10 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div> <span className="amiri-text">{t('dashboard.live')}</span>
                  </div>
                  <div className="h-40 bg-gray-900 relative">
                    {/* Placeholder for video / teacher */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white cursor-pointer group-hover:scale-110 transition-transform">
                        <Play fill="white" size={20} className="rtl-arrow" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="font-bold text-sm amiri-text">{t('dashboard.classTitle')}</div>
                      <div className="text-xs text-gray-300 amiri-text">{t('dashboard.teacher')}</div>
                    </div>
                  </div>
                  <div className="p-4 flex-1">
                    <h3 className="font-bold text-sm text-[#1c1c1e] dark:text-neutral-50 mb-3 amiri-text">{t('dashboard.upNext')}</h3>
                    <div className="flex items-center gap-3 bg-gray-50 dark:bg-neutral-800 p-3 rounded-xl border border-gray-100 dark:border-neutral-700">
                      <div className="w-10 h-10 rounded-lg bg-[#eab308]/20 text-[#eab308] flex items-center justify-center">
                        <BookOpen size={20} />
                      </div>
                      <div>
                        <div className="font-bold text-xs text-[#1c1c1e] dark:text-neutral-50 amiri-text">{t('dashboard.nextClass')}</div>
                        <div className="text-[10px] text-gray-500 dark:text-gray-400 flex items-center gap-1 dir-ltr w-fit">
                          <Clock size={10} /> 10:30 AM
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sidebar Widgets */}
                <div className="hidden md:flex w-[140px] lg:w-[180px] flex-col gap-6 shrink-0">
                  
                  {/* Progress Widget */}
                  <div className="bg-white dark:bg-neutral-900 p-4 rounded-2xl border border-gray-100 dark:border-neutral-800 shadow-sm flex-1 flex flex-col items-center justify-center text-center transition-colors duration-300">
                    <div className="w-20 h-20 relative mb-3">
                      <svg viewBox="0 0 36 36" className="w-20 h-20 transform -rotate-90">
                        <path
                          className="text-gray-100 dark:text-neutral-800"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        />
                        <path
                          className="text-[#1a4d2e] dark:text-emerald-500"
                          strokeDasharray="75, 100"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center font-bold text-lg text-[#1c1c1e] dark:text-neutral-50">
                        75%
                      </div>
                    </div>
                    <div className="font-bold text-xs text-[#1c1c1e] dark:text-neutral-50 amiri-text">{t('dashboard.progress')}</div>
                    <div className="text-[10px] text-gray-500 dark:text-gray-400 amiri-text">{t('dashboard.progressSub')}</div>
                  </div>

                  {/* Tasks Widget */}
                  <div className="bg-white dark:bg-neutral-900 p-4 rounded-2xl border border-gray-100 dark:border-neutral-800 shadow-sm flex-1 rtl-flip transition-colors duration-300">
                    <div className="font-bold text-xs text-[#1c1c1e] dark:text-neutral-50 mb-3 amiri-text">{t('dashboard.tasks')}</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-[#1a4d2e] dark:text-emerald-500" />
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 line-through amiri-text">{t('dashboard.task1')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-300 dark:border-neutral-600"></div>
                        <span className="text-[10px] text-gray-700 dark:text-gray-300 font-medium amiri-text">{t('dashboard.task2')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </motion.div>
    </div>
  );
}
