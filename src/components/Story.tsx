"use client";

import React from "react";
import { useApp } from "../context/AppContext";
import { IMAGES } from "../data/assets";
import { motion, Variants } from "framer-motion";

export default function Story() {
  const { t } = useApp();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section id="story" className="py-24 md:py-32 bg-cream-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 flex flex-col items-center"
        >
          <span className="text-[10px] tracking-[0.35em] uppercase text-gold-600 font-bold mb-2">
            {t("storySubtitle")}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal-900">
            {t("storyTitle")}
          </h2>
          <div className="w-12 h-[1px] bg-gold-400 mt-4" />
        </motion.div>

        {/* Story Row 1: The Inspiration */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 md:mb-32"
        >
          <div className="lg:col-span-6 relative order-last lg:order-first">
            <motion.div
              variants={itemVariants}
              className="relative aspect-4/3 overflow-hidden rounded-sm shadow-md"
            >
              <img
                src={IMAGES.story.husbandWife}
                alt="Chef Karan & Aishwarya"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            {/* Soft background shape */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-gold-300/30 -z-10 rounded-sm" />
          </div>

          <motion.div variants={itemVariants} className="lg:col-span-6 space-y-6 lg:pl-10">
            <span className="font-serif text-gold-600 text-lg md:text-xl italic">
              From Pickles to Panjim
            </span>
            <h3 className="font-serif text-3xl font-bold text-charcoal-900 leading-snug">
              Tradition Meets Coastal Spirit
            </h3>
            <p className="text-sm text-charcoal-700 leading-relaxed font-light">
              {t("storyPara1")}
            </p>
            <p className="text-sm text-charcoal-700 leading-relaxed font-light">
              We started with a simple belief: food should connect us. Hand-spiced pickles, seasoned clay pots, and woodfire smoke were the hallmarks of our initial venture, which has now evolved into an elevated dining salon.
            </p>
          </motion.div>
        </motion.div>

        {/* Story Row 2: The Philosophy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <motion.div variants={itemVariants} className="lg:col-span-6 space-y-6 order-last lg:order-first lg:pr-10">
            <span className="font-serif text-gold-600 text-lg md:text-xl italic">
              Our Culinary Philosophy
            </span>
            <h3 className="font-serif text-3xl font-bold text-charcoal-900 leading-snug">
              Grandmother's Hearth, Modern Bar
            </h3>
            <p className="text-sm text-charcoal-700 leading-relaxed font-light">
              {t("storyPara2")}
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l border-gold-400 pl-4">
                <h4 className="font-serif text-lg font-bold text-charcoal-900">100%</h4>
                <p className="text-[10px] uppercase tracking-widest text-charcoal-500 font-semibold mt-1">
                  Artisanal Ingredients
                </p>
              </div>
              <div className="border-l border-gold-400 pl-4">
                <h4 className="font-serif text-lg font-bold text-charcoal-900">Kerala + Goa</h4>
                <p className="text-[10px] uppercase tracking-widest text-charcoal-500 font-semibold mt-1">
                  Fusion Craftsmanship
                </p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-6 relative">
            <motion.div
              variants={itemVariants}
              className="relative aspect-4/3 overflow-hidden rounded-sm shadow-md"
            >
              <img
                src={IMAGES.story.ingredients}
                alt="Hand-selected Spices and Prep"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            {/* Soft background shape */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-gold-300/30 -z-10 rounded-sm" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
