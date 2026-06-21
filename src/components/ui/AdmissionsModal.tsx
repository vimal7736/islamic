"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function AdmissionsModal() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("openAdmissions", handleOpen);
    return () => window.removeEventListener("openAdmissions", handleOpen);
  }, []);

  const onClose = () => setIsOpen(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setStep(1);
        onClose();
      }, 3000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1c1c1e]/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-gray-100"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-[#f8fafc] rtl-flip">
              <div>
                <h3 className="text-2xl font-bold text-[#1c1c1e] font-serif amiri-text">
                  {t('admissions.title')}
                </h3>
                <p className="text-sm text-gray-500 mt-1 amiri-text">
                  {t('admissions.subtitle')}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:text-gray-600 shadow-sm border border-gray-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center py-8"
                >
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
                    <CheckCircle className="text-green-600" size={40} />
                  </div>
                  <h4 className="text-2xl font-bold text-[#1c1c1e] mb-2 amiri-text">
                    {t('admissions.received')}
                  </h4>
                  <p className="text-gray-600 amiri-text">
                    {t('admissions.thanks')}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {/* Step Indicators */}
                  <div className="flex gap-2 mb-8">
                    {[1, 2, 3].map((s) => (
                      <div
                        key={s}
                        className={`h-2 flex-1 rounded-full transition-colors ${
                          s <= step ? "bg-[#1a4d2e]" : "bg-gray-100"
                        }`}
                      />
                    ))}
                  </div>

                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4 rtl-flip"
                    >
                      <h4 className="font-semibold text-[#1c1c1e] mb-4 amiri-text">
                        {t('admissions.step1')}
                      </h4>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 amiri-text">
                          {t('admissions.name')}
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1a4d2e] focus:ring-1 focus:ring-[#1a4d2e] outline-none transition-all amiri-text placeholder:font-sans"
                          placeholder={t('admissions.namePlaceholder')}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 amiri-text">
                          {t('admissions.email')}
                        </label>
                        <input
                          type="email"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1a4d2e] focus:ring-1 focus:ring-[#1a4d2e] outline-none transition-all amiri-text dir-ltr placeholder:font-sans"
                          placeholder={t('admissions.emailPlaceholder')}
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4 rtl-flip"
                    >
                      <h4 className="font-semibold text-[#1c1c1e] mb-4 amiri-text">
                        {t('admissions.step2')}
                      </h4>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 amiri-text">
                          {t('admissions.studentName')}
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1a4d2e] focus:ring-1 focus:ring-[#1a4d2e] outline-none transition-all amiri-text placeholder:font-sans"
                          placeholder={t('admissions.studentPlaceholder')}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 amiri-text">
                          {t('admissions.grade')}
                        </label>
                        <select
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1a4d2e] focus:ring-1 focus:ring-[#1a4d2e] outline-none transition-all amiri-text"
                        >
                          <option value="">{t('admissions.selectGrade')}</option>
                          <option value="Gr 00-03">{t('admissions.grade1')}</option>
                          <option value="Gr 04-12">{t('admissions.grade2')}</option>
                          <option value="Online Madrasa">{t('admissions.grade3')}</option>
                        </select>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4 rtl-flip"
                    >
                      <h4 className="font-semibold text-[#1c1c1e] mb-4 amiri-text">
                        {t('admissions.step3')}
                      </h4>
                      <div className="space-y-3">
                        <label className="flex items-center p-4 border border-[#1a4d2e] rounded-xl bg-[#1a4d2e]/5 cursor-pointer">
                          <input
                            type="radio"
                            name="program"
                            defaultChecked
                            className="w-5 h-5 text-[#1a4d2e] focus:ring-[#1a4d2e]"
                          />
                          <div className="ml-4 mr-4">
                            <div className="font-bold text-[#1c1c1e] amiri-text">
                              {t('admissions.prog1')}
                            </div>
                            <div className="text-sm text-gray-500 amiri-text">
                              {t('admissions.prog1desc')}
                            </div>
                          </div>
                        </label>
                        <label className="flex items-center p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                          <input
                            type="radio"
                            name="program"
                            className="w-5 h-5 text-[#1a4d2e] focus:ring-[#1a4d2e]"
                          />
                          <div className="ml-4 mr-4">
                            <div className="font-bold text-[#1c1c1e] amiri-text">
                              {t('admissions.prog2')}
                            </div>
                            <div className="text-sm text-gray-500 amiri-text">
                              {t('admissions.prog2desc')}
                            </div>
                          </div>
                        </label>
                      </div>
                    </motion.div>
                  )}

                  <div className="mt-8 flex justify-end rtl-flip">
                    <button
                      type="submit"
                      className="bg-[#1a4d2e] text-white px-8 py-3 rounded-full font-bold hover:bg-[#123821] transition-colors shadow-lg shadow-[#1a4d2e]/20 amiri-text"
                    >
                      {step === 3 ? t('admissions.submit') : t('admissions.next')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
