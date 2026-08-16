"use client";

import React from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import SignatureDishes from "@/components/SignatureDishes";
import InteractiveMenu from "@/components/InteractiveMenu";
import ChefSpecials from "@/components/ChefSpecials";
import VirtualTour from "@/components/VirtualTour";
import AIDishRecommendation from "@/components/AIDishRecommendation";
import InstagramMasonry from "@/components/InstagramMasonry";
import Reviews from "@/components/Reviews";
import ReservationSystem from "@/components/ReservationSystem";
import LoyaltyPortal from "@/components/LoyaltyPortal";
import Contact from "@/components/Contact";
import CartOverlay from "@/components/CartOverlay";
import { Award, ChevronUp } from "lucide-react";

function HomeContent() {
  const { t } = useApp();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream-100 selection:bg-gold-500 selection:text-charcoal-950">
      {/* Floating Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero />
        <Story />
        <SignatureDishes />
        <InteractiveMenu />
        <ChefSpecials />
        <InstagramMasonry />
        <Reviews />
        <LoyaltyPortal />
        <Contact />
      </main>

      {/* Luxury Editorial Footer */}
      <footer className="bg-charcoal-950 text-cream-100 border-t border-gold-500/10 py-16 md:py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Brand Intro */}
            <div className="space-y-4 md:col-span-2">
              <a href="#" className="flex flex-col w-fit">
                <span className="font-serif text-2xl font-bold tracking-wider text-cream-100">
                  CHAKOS
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold-500 font-sans -mt-1 font-semibold">
                  Kitchen & Bar
                </span>
              </a>
              <p className="text-xs text-charcoal-400 font-light leading-relaxed max-w-sm">
                A boutique Kerala kitchen and bar in historic Fontainhas, Panjim. Combining authentic Malayali flavors, heirloom recipes, and artisanal cocktails with cozy Goan spirit.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest text-gold-500 font-extrabold">
                Navigation
              </h4>
              <ul className="space-y-2 text-xs font-light text-charcoal-400">
                <li>
                  <a href="#story" className="hover:text-gold-500 transition-colors">
                    {t("navStory")}
                  </a>
                </li>
                <li>
                  <a href="#signature" className="hover:text-gold-500 transition-colors">
                    {t("navDishes")}
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-gold-500 transition-colors">
                    {t("navMenu")}
                  </a>
                </li>
                <li>
                  <a href="#loyalty" className="hover:text-gold-500 transition-colors">
                    {t("navLoyalty")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Accolades */}
            <div className="space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest text-gold-500 font-extrabold">
                Accolades
              </h4>
              <div className="flex items-start space-x-3 text-xs text-charcoal-400 font-light">
                <Award className="w-5 h-5 text-gold-500 shrink-0" />
                <p className="leading-relaxed">
                  Featured in Goa Culinary Guides — "Best Regional Specialty Dining Experience"
                </p>
              </div>
            </div>

          </div>

          {/* Bottom copyright row */}
          <div className="border-t border-charcoal-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-charcoal-500 font-bold uppercase tracking-wider">
            <p>© {new Date().getFullYear()} Chakos Kitchen & Bar. All rights reserved.</p>
            
            <button
              onClick={handleScrollTop}
              className="flex items-center space-x-1.5 hover:text-gold-500 transition-colors group cursor-pointer"
            >
              <span>Back To Top</span>
              <ChevronUp className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </footer>

      {/* Global Interactive Overlays */}
      <CartOverlay />
      <VirtualTour />
      <AIDishRecommendation />
      <ReservationSystem />
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <HomeContent />
    </AppProvider>
  );
}
