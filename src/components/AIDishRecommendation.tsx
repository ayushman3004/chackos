"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { X, Check, ArrowRight, RefreshCw, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { IMAGES } from "../data/assets";

interface RecommendedDish {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  reason: string;
}

export default function AIDishRecommendation() {
  const { showAI, setShowAI, t, addToCart } = useApp();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    flavor: "",
    diet: "",
    mood: "",
  });
  const [result, setResult] = useState<RecommendedDish | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  if (!showAI) return null;

  const handleSelect = (field: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep((prev) => prev + 1);
    } else {
      calculateRecommendation();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  const resetQuiz = () => {
    setStep(1);
    setAnswers({ flavor: "", diet: "", mood: "" });
    setResult(null);
    setIsAnalyzing(false);
  };

  const calculateRecommendation = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      let dish: RecommendedDish;

      // Matchmaking logic
      if (answers.diet === "veg") {
        if (answers.flavor === "sweet") {
          dish = {
            id: "menu-payasam",
            name: "Elaneer Payasam",
            price: 290,
            description: "Chilled sweet pudding made of tender coconut pulp, condensed milk, and cardamom.",
            image: IMAGES.dishes.payasam,
            reason: "Since you are looking for a sweet, comforting vegetarian delight, our chilled Elaneer Payasam is the perfect refreshing ending to your meal.",
          };
        } else {
          dish = {
            id: "sig-appam",
            name: "Heritage Appam & Vegetable Stew",
            price: 380,
            description: "Lacy fermented rice pancakes with soft, pillowy centers, served alongside a aromatic coconut milk stew infused with fresh spices.",
            image: IMAGES.dishes.appam,
            reason: "For a spicy, aromatic vegetarian dish, our Appam & Stew balances rich cardamoms with creamy, slow-cooked coconut milk.",
          };
        }
      } else if (answers.diet === "seafood") {
        if (answers.flavor === "tangy") {
          dish = {
            id: "sig-prawn",
            name: "Claypot Coastal Prawn Roast",
            price: 620,
            description: "Succulent tiger prawns slow-roasted in a thick caramelised shallot paste, sour Kudampuli tamarind, and cold-pressed coconut oil.",
            image: IMAGES.dishes.seafoodThali,
            reason: "You wanted tangy coastal seafood. The claypot-roasted tiger prawns cooked with authentic Kudampuli tamarind represents our finest seaside heritage.",
          };
        } else {
          dish = {
            id: "menu-karimeen",
            name: "Karimeen Pollichathu",
            price: 680,
            description: "Pearl spot fish marinated in spicy paste, wrapped in banana leaf, and pan-roasted to perfection.",
            image: IMAGES.dishes.cocktail, // fallback representative coastal visual
            reason: "Since you crave bold spice and seafood, this pan-roasted Pearl Spot fish cooked in a sealed banana leaf locks in the absolute fresh catch flavor.",
          };
        }
      } else {
        // everything
        if (answers.flavor === "spicy") {
          dish = {
            id: "sig-mdf",
            name: "Lockdown Mutton Dry Fry (MDF)",
            price: 520,
            description: "Tender slow-cooked mutton chunks roasted with crushed spices, thin fried coconut slices (thengacoth), and an abundance of fresh curry leaves.",
            image: IMAGES.dishes.muttonFry,
            reason: "You wanted a spicy, festive feast. Our signature Mutton Dry Fry is slow-roasted, packed with kanthari chillies, and fried coconut chips—perfect for celebration.",
          };
        } else if (answers.flavor === "sweet") {
          dish = {
            id: "menu-banana-gelato",
            name: "Pazham Pori with Gelato",
            price: 320,
            description: "Warm batter-fried ripe plantains served with a scoop of house-made toasted coconut gelato.",
            image: IMAGES.dishes.payasam,
            reason: "For a comforting, sweet indulgence, our hot plantain fritters paired with cold coconut gelato is a beautiful contrast of temperatures and textures.",
          };
        } else {
          dish = {
            id: "menu-chicken-curry",
            name: "Malabar Chicken Curry",
            price: 460,
            description: "Tender chicken simmered in a roasted coconut paste gravy, scented with star anise and fennel.",
            image: IMAGES.dishes.chickenRoast,
            reason: "For a comforting, slow-cooked gravy dish, our Malabar Chicken Curry contains aromatic spices toasted to golden perfection.",
          };
        }
      }

      setResult(dish);
      setIsAnalyzing(false);
    }, 1800);
  };

  const quizSteps = [
    {
      id: 1,
      question: t("aiQuestion1"),
      field: "flavor",
      options: [
        { value: "spicy", label: "Bold & Spicy (Kanthari Chillies & Black Pepper)" },
        { value: "tangy", label: "Tangy & Coastal (Kudampuli Tamarind & Coconut Oil)" },
        { value: "sweet", label: "Sweet & Mild (Creamy Coconut Milk & Cardamom)" },
      ],
    },
    {
      id: 2,
      question: t("aiQuestion2"),
      field: "diet",
      options: [
        { value: "all", label: "Eat Everything (Mutton, Chicken, Seafood & Greens)" },
        { value: "seafood", label: "Seafood Only (Fresh Catch Coastal Favorites)" },
        { value: "veg", label: "100% Vegetarian (Plant-Based Comforts)" },
      ],
    },
    {
      id: 3,
      question: t("aiQuestion3"),
      field: "mood",
      options: [
        { value: "casual", label: "Casual Catchup (Comfort food, sharing plates)" },
        { value: "festive", label: "Festive Celebration (Bold, premium specialties)" },
        { value: "relax", label: "Mindful Indulgence (Slow-cooked, classic roots)" },
      ],
    },
  ];

  const currentStepInfo = quizSteps[step - 1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/90 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="w-full max-w-xl bg-charcoal-900 border border-gold-500/20 p-6 md:p-10 rounded-sm relative shadow-2xl overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={() => setShowAI(false)}
          className="absolute top-4 right-4 z-10 bg-charcoal-950/80 hover:bg-gold-500 p-2 text-cream-100 hover:text-charcoal-950 rounded-full border border-gold-500/20 transition-all duration-300 cursor-pointer"
          aria-label="Close AI Match"
        >
          <X className="w-5 h-5" />
        </button>

        {!result && !isAnalyzing ? (
          <div>
            {/* Header */}
            <div className="mb-8">
              <span className="text-[9px] tracking-[0.25em] uppercase text-gold-500 font-extrabold block mb-1">
                {t("aiTitle")}
              </span>
              <p className="text-xs text-charcoal-400 font-light">{t("aiSub")}</p>
              {/* Progress bar */}
              <div className="w-full h-[2px] bg-charcoal-800 mt-6 relative">
                <div
                  className="h-full bg-gold-500 transition-all duration-500"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Section */}
            <div className="min-h-[220px]">
              <h3 className="font-serif text-lg md:text-xl font-bold text-cream-100 mb-6">
                {currentStepInfo.question}
              </h3>
              <div className="space-y-3">
                {currentStepInfo.options.map((opt) => {
                  const isSelected =
                    answers[currentStepInfo.field as keyof typeof answers] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleSelect(currentStepInfo.field, opt.value)}
                      className={`w-full text-left p-4 text-xs tracking-wider border rounded-sm flex items-center justify-between transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? "bg-gold-500/10 border-gold-500 text-gold-400 font-bold"
                          : "bg-charcoal-950 border-charcoal-800 text-charcoal-300 hover:border-gold-500/30"
                      }`}
                    >
                      <span>{opt.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-gold-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quiz Stepper Buttons */}
            <div className="mt-8 flex justify-between items-center border-t border-gold-500/10 pt-6">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className={`text-[10px] uppercase tracking-widest font-extrabold py-2 px-4 border border-charcoal-800 rounded-sm ${
                  step === 1 ? "opacity-30 cursor-not-allowed" : "text-cream-100 hover:bg-charcoal-800 cursor-pointer"
                }`}
              >
                {t("back")}
              </button>

              <button
                onClick={handleNext}
                disabled={!answers[currentStepInfo.field as keyof typeof answers]}
                className={`flex items-center space-x-1.5 font-bold px-6 py-2.5 text-[10px] uppercase tracking-widest rounded-sm transition-all ${
                  answers[currentStepInfo.field as keyof typeof answers]
                    ? "bg-gold-500 hover:bg-gold-600 text-charcoal-950 cursor-pointer"
                    : "bg-charcoal-800 text-charcoal-500 border border-charcoal-800 cursor-not-allowed"
                }`}
              >
                <span>{step === 3 ? t("aiRecommendBtn") : t("next")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : isAnalyzing ? (
          /* Analyzing animation state */
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
            <RefreshCw className="w-10 h-10 text-gold-500 animate-spin" />
            <div className="space-y-2">
              <h3 className="font-serif text-lg font-bold text-cream-100">
                Predictive Analysis Engine Running...
              </h3>
              <p className="text-xs text-charcoal-400 max-w-xs font-light">
                Calibrating spice levels, flavor balances, and traditional recipes matching your exact profile.
              </p>
            </div>
          </div>
        ) : (
          /* Result panel */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <span className="text-[9px] tracking-[0.25em] uppercase text-gold-500 font-extrabold block mb-1">
                {t("aiResultTitle")}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-cream-100">
                {result?.name}
              </h3>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-sm border border-gold-500/20 bg-charcoal-950">
              <img
                src={result?.image}
                alt={result?.name}
                className="w-full h-full object-cover opacity-90"
              />
            </div>

            <p className="text-xs text-charcoal-300 font-light leading-relaxed">
              {result?.description}
            </p>

            <div className="bg-gold-500/5 border-l border-gold-500 p-4 rounded-r-sm">
              <p className="text-xs text-gold-400 font-medium leading-relaxed italic">
                {result?.reason}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gold-500/10">
              <button
                onClick={resetQuiz}
                className="w-full sm:w-1/3 border border-charcoal-800 hover:border-gold-500 text-cream-100 px-5 py-3.5 text-[10px] uppercase tracking-widest font-extrabold rounded-sm transition-colors cursor-pointer"
              >
                {t("aiReset")}
              </button>

              <button
                onClick={() => {
                  if (result) {
                    addToCart({ id: result.id, name: result.name, price: result.price });
                  }
                  setShowAI(false);
                }}
                className="w-full sm:w-2/3 bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold px-6 py-3.5 text-[10px] uppercase tracking-widest rounded-sm flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Dining Order • ₹{result?.price}</span>
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
