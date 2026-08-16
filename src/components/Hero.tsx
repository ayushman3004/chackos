"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { IMAGES } from "../data/assets";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

export default function Hero() {
  const { t, setShowReserve } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % IMAGES.hero.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-charcoal-950 flex items-center justify-center">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${IMAGES.hero[currentSlide].url})`,
            }}
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.65 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          />
        </AnimatePresence>
      </div>

      {/* Luxury Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-950/30 to-charcoal-950/60 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center text-cream-100 flex flex-col items-center">
        {/* Subtle Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-4"
        >
          <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-gold-400 font-semibold font-sans">
            {IMAGES.hero[currentSlide].subtitle}
          </span>
        </motion.div>

        {/* Cinematic Main Title */}
        <div className="overflow-hidden mb-8 py-2">
          <AnimatePresence mode="wait">
            <motion.h1
              key={currentSlide}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-serif text-4xl sm:text-6xl md:text-8xl font-medium tracking-tight leading-[1.05] max-w-4xl"
            >
              {currentSlide === 0 ? t("heroTitle") : IMAGES.hero[currentSlide].title}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Elegant divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="w-24 h-[1px] bg-gold-400 mb-8"
        />

        {/* Hero Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto"
        >
          <a
            href="#menu"
            className="group flex items-center justify-center space-x-2 bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold px-8 py-4 text-xs uppercase tracking-widest transition-all duration-300 rounded-sm"
          >
            <span>{t("exploreMenu")}</span>
            <ArrowRight className="w-4.5 h-4.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <button
            onClick={() => setShowReserve(true)}
            className="flex items-center justify-center space-x-2 border border-cream-100 hover:border-gold-400 text-cream-100 hover:text-gold-400 px-8 py-4 text-xs uppercase tracking-widest transition-all duration-300 rounded-sm cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>{t("reserveTable")}</span>
          </button>
        </motion.div>
      </div>

      {/* Parallax Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <motion.a
          href="#story"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center space-y-2 opacity-50 hover:opacity-100 transition-opacity"
        >
          <span className="text-[9px] uppercase tracking-widest text-cream-100 font-medium">
            Scroll Down
          </span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-cream-100 to-transparent" />
        </motion.a>
      </div>
    </section>
  );
}
