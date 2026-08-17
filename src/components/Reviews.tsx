"use client";

import React, { useState, useEffect } from "react";
import { IMAGES } from "../data/assets";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
}

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews: Testimonial[] = [
    {
      id: "rev-1",
      name: "Aparna Sen",
      role: "Culinary Critic, Travel & Leisure",
      rating: 5,
      text: "Chakos is a culinary masterstroke. The balance of central Travancore spice profiles in Fontainhas' European architecture is remarkable. The Lockdown Mutton Dry Fry is crispy, complex, and absolute perfection.",
      avatar: IMAGES.avatars[0],
    },
    {
      id: "rev-2",
      name: "Marcus D'Souza",
      role: "Goa Dining Guide",
      rating: 5,
      text: "The cozy Goan-creekside balcony seating combined with fresh, authentic Malayali appams and signature cardamom cocktails makes Chakos our absolute favorite boutique kitchen in Panjim.",
      avatar: IMAGES.avatars[1],
    },
    {
      id: "rev-3",
      name: "Roshni Nair",
      role: "Chef & Food Historian",
      rating: 5,
      text: "Chef Karan's cooking honors his grandmother's traditional recipes while introducing a modern, high-end touch. The claypot Prawn Roast is an absolute celebration of coastal ingredients.",
      avatar: IMAGES.avatars[2],
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const activeReview = reviews[activeIndex];

  return (
    <section className="py-24 bg-charcoal-900 text-cream-100 overflow-hidden relative border-t border-gold-500/10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-charcoal-800/40 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Quote Icon Accent */}
        <div className="flex justify-center mb-6">
          <Quote className="w-10 h-10 text-gold-500/30" />
        </div>

        {/* Slides Container */}
        <div className="min-h-[260px] md:min-h-[220px] text-center flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Star Rating */}
              <div className="flex justify-center space-x-1.5">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-serif text-lg md:text-2xl font-light italic leading-relaxed text-cream-200 px-4 md:px-12">
                "{activeReview.text}"
              </p>

              {/* Reviewer Meta */}
              <div className="flex items-center justify-center space-x-4 pt-4">
                <img
                  src={activeReview.avatar}
                  alt={activeReview.name}
                  className="w-12 h-12 rounded-full object-cover border border-gold-500/20"
                />
                <div className="text-left">
                  <h4 className="text-xs uppercase tracking-widest font-extrabold text-gold-500">
                    {activeReview.name}
                  </h4>
                  <p className="text-[10px] text-charcoal-400 font-medium">
                    {activeReview.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Controls */}
        <div className="flex justify-center items-center space-x-8 mt-10">
          <button
            onClick={handlePrev}
            className="p-2 border border-gold-500/20 hover:border-gold-500 text-cream-100 hover:text-charcoal-900 hover:bg-gold-500 rounded-full transition-all duration-300 cursor-pointer"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex space-x-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? "bg-gold-500 w-4" : "bg-charcoal-700"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2 border border-gold-500/20 hover:border-gold-500 text-cream-100 hover:text-charcoal-900 hover:bg-gold-500 rounded-full transition-all duration-300 cursor-pointer"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
