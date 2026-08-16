"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { IMAGES } from "../data/assets";
import { X, ArrowRight, ArrowLeft, RotateCcw, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function VirtualTour() {
  const { showTour, setShowTour, setShowReserve, t } = useApp();
  const [currentStep, setCurrentStep] = useState(0);

  if (!showTour) return null;

  const tourData = IMAGES.tour;
  const stepInfo = tourData[currentStep];

  const handleNext = () => {
    if (currentStep < tourData.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
  };

  const handleBook = () => {
    setShowTour(false);
    setShowReserve(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/95 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-5xl bg-charcoal-900 border border-gold-500/25 rounded-sm overflow-hidden flex flex-col relative shadow-2xl h-[90vh] md:h-[80vh]"
      >
        {/* Close Button */}
        <button
          onClick={() => setShowTour(false)}
          className="absolute top-4 right-4 z-20 bg-charcoal-950/80 hover:bg-gold-500 p-2 text-cream-100 hover:text-charcoal-950 rounded-full border border-gold-500/20 transition-all duration-300 cursor-pointer"
          aria-label="Close Tour"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step Indicator Top Bar */}
        <div className="bg-charcoal-950 border-b border-gold-500/10 px-6 py-4 flex justify-between items-center z-10">
          <span className="text-[10px] tracking-[0.2em] uppercase text-gold-500 font-extrabold">
            {t("virtualTour")}
          </span>
          <span className="text-xs text-charcoal-400 font-medium">
            Step {currentStep + 1} of {tourData.length}
          </span>
        </div>

        {/* Tour Main Layout */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 relative">
          {/* Panoramic Image Container */}
          <div className="w-full md:w-2/3 h-1/2 md:h-full relative overflow-hidden bg-charcoal-950 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentStep}
                src={stepInfo.image}
                alt={stepInfo.title}
                initial={{ opacity: 0, x: 100, scale: 1.02 }}
                animate={{ opacity: 0.8, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -100, scale: 0.98 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-charcoal-900" />
          </div>

          {/* Narrative Column */}
          <div className="w-full md:w-1/3 p-6 md:p-10 flex flex-col justify-between overflow-y-auto bg-charcoal-900">
            <div className="space-y-6">
              <span className="text-[9px] uppercase tracking-widest text-gold-500 font-extrabold border border-gold-500/25 px-2 py-0.5 rounded-full">
                Phase {stepInfo.step}
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-wide text-cream-100">
                    {stepInfo.title}
                  </h3>
                  <p className="text-xs md:text-sm text-charcoal-300 font-light leading-relaxed">
                    {stepInfo.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Stepper controls */}
            <div className="mt-8 pt-6 border-t border-gold-500/10 flex flex-col space-y-4">
              <div className="flex justify-between items-center">
                <button
                  onClick={handleBack}
                  disabled={currentStep === 0}
                  className={`p-2.5 rounded-full border border-gold-500/25 text-cream-100 flex items-center justify-center transition-all ${
                    currentStep === 0
                      ? "opacity-30 cursor-not-allowed"
                      : "hover:bg-gold-500 hover:text-charcoal-950 cursor-pointer"
                  }`}
                  aria-label="Back"
                >
                  <ArrowLeft className="w-4.5 h-4.5" />
                </button>

                {currentStep < tourData.length - 1 ? (
                  <button
                    onClick={handleNext}
                    className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold px-5 py-2.5 text-xs uppercase tracking-widest rounded-sm flex items-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <span>{t("next")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleRestart}
                    className="border border-gold-500/50 hover:border-gold-500 text-gold-500 hover:text-cream-100 hover:bg-gold-500/10 px-4 py-2.5 text-xs uppercase tracking-widest rounded-sm flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t("restart")}</span>
                  </button>
                )}
              </div>

              {currentStep === tourData.length - 1 && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={handleBook}
                  className="w-full bg-gold-600 hover:bg-gold-700 text-cream-100 font-bold py-3 text-xs uppercase tracking-widest rounded-sm flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <Calendar className="w-4.5 h-4.5" />
                  <span>{t("finish")}</span>
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
