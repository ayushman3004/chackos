"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { Menu, X, ShoppingBag, Globe, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const {
    language,
    setLanguage,
    t,
    cart,
    setShowCart,
    setShowAI,
    setShowTour,
    setShowReserve,
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { label: t("navStory"), href: "#story" },
    { label: t("navDishes"), href: "#signature" },
    { label: t("navMenu"), href: "#menu" },
    { label: t("navTour"), action: () => setShowTour(true) },
    { label: t("navAI"), action: () => setShowAI(true) },
    { label: t("navReserve"), action: () => setShowReserve(true) },
    { label: t("navLoyalty"), href: "#loyalty" },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-cream-100/80 backdrop-blur-xl border-b border-gold-200/20 py-4 shadow-sm"
          : "bg-transparent py-6"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#" className="flex flex-col">
          <span className="font-serif text-2xl font-bold tracking-wider text-charcoal-900">
            CHAKOS
          </span>
          <span className="text-[9px] uppercase tracking-[0.25em] text-gold-600 font-sans -mt-1 font-semibold">
            Kitchen & Bar
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link, idx) => (
            <React.Fragment key={idx}>
              {link.href ? (
                <a
                  href={link.href}
                  className="text-xs uppercase tracking-widest text-charcoal-700 hover:text-gold-600 transition-colors duration-300 font-medium"
                >
                  {link.label}
                </a>
              ) : (
                <button
                  onClick={link.action}
                  className="text-xs uppercase tracking-widest text-charcoal-700 hover:text-gold-600 transition-colors duration-300 font-medium cursor-pointer"
                >
                  {link.label}
                </button>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Actions (Language, Cart, Reservation Button) */}
        <div className="hidden lg:flex items-center space-x-6">
          {/* Language Selector */}
          <div className="flex items-center space-x-2 border-r border-gold-200/30 pr-4">
            <Globe className="w-3.5 h-3.5 text-gold-600" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-transparent text-xs text-charcoal-700 outline-none cursor-pointer font-medium"
            >
              <option value="en">EN</option>
              <option value="ml">ML</option>
              <option value="pt">PT</option>
            </select>
          </div>

          {/* Cart Icon */}
          <button
            onClick={() => setShowCart(true)}
            className="relative p-2 text-charcoal-700 hover:text-gold-600 transition-colors cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 bg-gold-600 text-cream-100 text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold"
              >
                {totalItems}
              </motion.span>
            )}
          </button>

          {/* Reserve Table Button */}
          <button
            onClick={() => setShowReserve(true)}
            className="border border-gold-500/70 hover:border-gold-600 text-charcoal-900 px-5 py-2 text-[10px] uppercase tracking-widest font-semibold hover:bg-gold-500 hover:text-cream-100 transition-all duration-300 rounded-sm cursor-pointer"
          >
            {t("reserveTable")}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center space-x-4 lg:hidden">
          <button
            onClick={() => setShowCart(true)}
            className="relative p-2 text-charcoal-700 hover:text-gold-600"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-gold-600 text-cream-100 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-charcoal-900"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cream-200 border-b border-gold-200/30 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <React.Fragment key={idx}>
                  {link.href ? (
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm uppercase tracking-wider text-charcoal-800 font-medium py-1"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        link.action?.();
                      }}
                      className="text-sm uppercase tracking-wider text-left text-charcoal-800 font-medium py-1 cursor-pointer"
                    >
                      {link.label}
                    </button>
                  )}
                </React.Fragment>
              ))}

              <div className="border-t border-gold-200/20 pt-4 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-gold-600" />
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as any)}
                    className="bg-transparent text-sm text-charcoal-800 outline-none"
                  >
                    <option value="en">English</option>
                    <option value="ml">മലയാളം</option>
                    <option value="pt">Português</option>
                  </select>
                </div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowReserve(true);
                  }}
                  className="bg-gold-600 text-cream-100 px-4 py-2 text-[10px] uppercase tracking-widest font-bold rounded-sm"
                >
                  {t("reserveTable")}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
