"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { IMAGES } from "../data/assets";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Award, Flame, Leaf } from "lucide-react";

interface Dish {
  id: string;
  name: string;
  price: number;
  description: string;
  ingredients: string[];
  chefQuote: string;
  spicyLevel: number;
  isVeg: boolean;
  image: string;
}

export default function SignatureDishes() {
  const { t, addToCart } = useApp();
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const dishes: Dish[] = [
    {
      id: "sig-appam",
      name: "Heritage Appam & Vegetable Stew",
      price: 380,
      description: "Lacy fermented rice pancakes with soft, pillowy centers, served alongside a aromatic coconut milk stew infused with fresh spices.",
      ingredients: ["Fermented Raw Rice", "Fresh Coconut Milk", "Wayanad Cardamoms", "Ginger", "Mild Green Chillies"],
      chefQuote: "A classic Malayali breakfast staple, reimagined as a luxurious comfort food. The stew is cooked slow to retain vegetable freshness.",
      spicyLevel: 1,
      isVeg: true,
      image: IMAGES.dishes.appam,
    },
    {
      id: "sig-mdf",
      name: "Lockdown Mutton Dry Fry (MDF)",
      price: 520,
      description: "Tender slow-cooked mutton chunks roasted with crushed black pepper, thin fried coconut slices (thengacoth), and an abundance of fresh curry leaves.",
      ingredients: ["Tender Mutton Chunks", "Coarse Black Pepper", "Fried Coconut Strips", "Kanthari Chillies", "Curry Leaves"],
      chefQuote: "This is the very recipe that launched Chakos during the lockdown, slow-roasted with freshly crushed spices to represent authentic Malabar soul-food.",
      spicyLevel: 4,
      isVeg: false,
      image: IMAGES.dishes.muttonFry,
    },
    {
      id: "sig-prawn",
      name: "Claypot Coastal Prawn Roast",
      price: 620,
      description: "Succulent tiger prawns slow-roasted in a thick caramelised shallot paste, sour Kudampuli tamarind, and cold-pressed coconut oil.",
      ingredients: ["Wild Tiger Prawns", "Kudampuli (Malabar Tamarind)", "Shallot Paste", "Fresh Turmeric", "Coconut Oil"],
      chefQuote: "We combine fresh Goan catches with the deep woodfire claypot roasting techniques of central Travancore.",
      spicyLevel: 3,
      isVeg: false,
      image: IMAGES.dishes.seafoodThali,
    },
  ];

  return (
    <section id="signature" className="py-24 md:py-32 bg-charcoal-900 text-cream-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20 flex flex-col items-center">
          <span className="text-[10px] tracking-[0.35em] uppercase text-gold-500 font-bold mb-2">
            {t("signatureSubtitle")}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight gold-gradient-text">
            {t("signatureTitle")}
          </h2>
          <div className="w-12 h-[1px] bg-gold-500 mt-4" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <motion.div
              key={dish.id}
              className="group border border-gold-500/10 hover:border-gold-500/40 bg-charcoal-950 p-5 rounded-sm flex flex-col justify-between hover:shadow-xl transition-all duration-500"
              whileHover={{ y: -8 }}
            >
              <div>
                {/* Image Wrap */}
                <div className="relative aspect-4/3 overflow-hidden mb-6 rounded-sm">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-gold-600/90 backdrop-blur-sm text-charcoal-950 font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center space-x-1">
                    <Award className="w-3 h-3" />
                    <span>{t("recommendation")}</span>
                  </div>
                  {dish.isVeg && (
                    <div className="absolute top-3 right-3 bg-green-900/95 backdrop-blur-sm text-green-300 p-1.5 rounded-full border border-green-500/30">
                      <Leaf className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-serif text-xl font-bold tracking-wide group-hover:text-gold-500 transition-colors duration-300">
                    {dish.name}
                  </h3>
                  <span className="font-serif text-gold-400 font-medium">₹{dish.price}</span>
                </div>

                <p className="text-xs text-charcoal-300 font-light leading-relaxed mb-6 line-clamp-2">
                  {dish.description}
                </p>
              </div>

              <div className="flex justify-between items-center border-t border-gold-500/10 pt-4">
                <button
                  onClick={() => setSelectedDish(dish)}
                  className="text-[10px] uppercase tracking-widest font-bold text-gold-500 hover:text-gold-600 transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Explore Dish</span>
                </button>

                <button
                  onClick={() => {
                    addToCart(dish);
                    // Add micro-interaction notification / visual feedback
                  }}
                  className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 px-4 py-2 text-[10px] uppercase tracking-widest font-extrabold rounded-sm transition-colors duration-300 cursor-pointer"
                >
                  {t("addToOrder")}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded Modal Overlay */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="bg-charcoal-900 border border-gold-500/30 w-full max-w-4xl rounded-sm overflow-hidden flex flex-col md:flex-row relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 z-10 bg-charcoal-950/80 hover:bg-gold-500 p-2 text-cream-100 hover:text-charcoal-950 rounded-full border border-gold-500/20 transition-all duration-300 cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image */}
              <div className="md:w-1/2 relative aspect-video md:aspect-auto">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-charcoal-900" />
              </div>

              {/* Modal Content */}
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="bg-gold-600/90 text-charcoal-950 text-[8px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded-full">
                      {t("recommendation")}
                    </span>
                    {selectedDish.isVeg && (
                      <span className="bg-green-900/60 text-green-300 text-[8px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded-full border border-green-500/30 flex items-center space-x-1">
                        <Leaf className="w-2.5 h-2.5" />
                        <span>Vegetarian</span>
                      </span>
                    )}
                    <span className="text-charcoal-400 text-[9px] uppercase tracking-widest flex items-center space-x-1 font-medium">
                      <Flame className="w-3.5 h-3.5 text-red-500" />
                      <span>Spicy Level: {selectedDish.spicyLevel}/5</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl font-bold tracking-wide text-cream-100 mb-2">
                    {selectedDish.name}
                  </h3>
                  <p className="font-serif text-gold-500 text-xl font-medium mb-6">
                    ₹{selectedDish.price}
                  </p>

                  <p className="text-sm text-charcoal-300 font-light leading-relaxed mb-6">
                    {selectedDish.description}
                  </p>

                  {/* Ingredients */}
                  <div className="mb-6">
                    <h4 className="text-[10px] uppercase tracking-widest text-gold-500 font-bold mb-3">
                      {t("ingredients")}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedDish.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="bg-charcoal-950 border border-gold-500/10 text-xs text-charcoal-200 px-3 py-1.5 rounded-sm"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Chef Quote */}
                  <div className="bg-charcoal-950/60 border-l-2 border-gold-500 p-4 rounded-r-sm italic text-xs text-charcoal-300 leading-relaxed font-light">
                    "{selectedDish.chefQuote}"
                    <span className="block mt-2 text-[9px] uppercase tracking-widest font-bold text-gold-500 not-italic">
                      — Chef Karan Manavalan
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex justify-end space-x-4">
                  <button
                    onClick={() => {
                      addToCart(selectedDish);
                      setSelectedDish(null);
                    }}
                    className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold px-6 py-3 text-xs uppercase tracking-widest rounded-sm transition-colors duration-300 w-full md:w-auto cursor-pointer"
                  >
                    Add to Dining Order
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
