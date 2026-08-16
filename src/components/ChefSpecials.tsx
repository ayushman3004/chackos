"use client";

import React from "react";
import { useApp } from "../context/AppContext";
import { IMAGES } from "../data/assets";
import { Flame, Clock, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function ChefSpecials() {
  const { t, addToCart } = useApp();

  const specialDish = {
    id: "special-crab",
    name: "Malabar Masala Mud Crab Platter",
    price: 1250,
    tag: "Monsoon Catch Special",
    description: "Fresh mud crab cooked in a deep brass uruli vessel with crushed dry kokum, freshly grated coconut paste, bird's eye chillies, and ginger root. A traditional recipe native to the backwaters of Alleppey, served with hot Kerala parotta.",
    ingredients: ["Fresh Mud Crab", "Dry Kokum", "Grind Fennel Masala", "Curry Leaves", "Coconut Oil"],
    chefNote: "We source our mud crabs directly from local estuary traps. Cooking them in traditional clay pots with kokum helps lock in the sweet, juicy crab flavors.",
    image: IMAGES.dishes.biryani, // Using rich biryani/rice photo representing claypot feast
  };

  return (
    <section className="py-24 bg-charcoal-950 text-cream-100 border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image with overlay labels */}
          <div className="lg:col-span-6 relative order-last lg:order-first">
            <div className="relative aspect-4/3 md:aspect-16/10 lg:aspect-square overflow-hidden rounded-sm border border-gold-500/20 shadow-2xl">
              <img
                src={specialDish.image}
                alt={specialDish.name}
                className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
            </div>

            {/* Accent Badges */}
            <div className="absolute top-4 left-4 bg-red-950/80 backdrop-blur-md border border-red-500/30 text-red-300 text-[9px] uppercase tracking-widest font-extrabold px-3 py-1.5 rounded-full flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Limited Availability</span>
            </div>
            
            <div className="absolute bottom-6 left-6 right-6 p-5 bg-charcoal-900/90 backdrop-blur-md border border-gold-500/10 rounded-sm">
              <p className="text-[10px] uppercase tracking-widest text-gold-500 font-extrabold mb-1">
                Suggested Beverage Pairing
              </p>
              <h4 className="font-serif text-sm font-semibold text-cream-100">
                Sulaimani Lime & Mint Mocktail
              </h4>
            </div>
          </div>

          {/* Right Column: Descriptions & Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-2 text-gold-500">
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold">
                {specialDish.tag}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-cream-100">
              {specialDish.name}
            </h2>

            <div className="flex items-baseline space-x-4">
              <span className="font-serif text-2xl text-gold-400 font-bold">₹{specialDish.price}</span>
              <span className="text-[10px] uppercase tracking-wider text-charcoal-400 border border-charcoal-800 px-2 py-0.5 rounded-sm">
                Serves 2
              </span>
            </div>

            <p className="text-sm text-charcoal-300 font-light leading-relaxed">
              {specialDish.description}
            </p>

            <div className="space-y-3 pb-4">
              <h4 className="text-[10px] uppercase tracking-widest text-gold-500 font-extrabold">
                Primary Spices Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {specialDish.ingredients.map((ing, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-charcoal-200 bg-charcoal-900 border border-charcoal-800 px-3 py-1.5 rounded-sm"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-charcoal-900 border-l-2 border-red-500 p-4 rounded-r-sm">
              <p className="text-xs text-charcoal-300 italic font-light">
                "{specialDish.chefNote}"
              </p>
              <span className="block mt-2 text-[9px] uppercase tracking-widest font-extrabold text-gold-500">
                — Chef Karan Manavalan
              </span>
            </div>

            <button
              onClick={() => addToCart(specialDish)}
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold px-8 py-4 text-xs uppercase tracking-widest transition-all duration-300 rounded-sm cursor-pointer"
            >
              Order Featured Special
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
