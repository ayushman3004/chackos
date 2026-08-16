"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { TRANSLATIONS } from "../data/translations";

export type Language = "en" | "ml" | "pt";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Reservation {
  date: string;
  time: string;
  guests: number;
  requests: string;
  tableZone: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof TRANSLATIONS["en"]) => string;
  cart: CartItem[];
  addToCart: (dish: { id: string; name: string; price: number }) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  loyaltyPoints: number;
  addPoints: (points: number) => void;
  showCart: boolean;
  setShowCart: (show: boolean) => void;
  showAI: boolean;
  setShowAI: (show: boolean) => void;
  showTour: boolean;
  setShowTour: (show: boolean) => void;
  showReserve: boolean;
  setShowReserve: (show: boolean) => void;
  reservation: Reservation | null;
  submitReservation: (res: Reservation) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loyaltyPoints, setLoyaltyPoints] = useState<number>(350); // Starting simulated loyalty points
  const [showCart, setShowCart] = useState<boolean>(false);
  const [showAI, setShowAI] = useState<boolean>(false);
  const [showTour, setShowTour] = useState<boolean>(false);
  const [showReserve, setShowReserve] = useState<boolean>(false);
  const [reservation, setReservation] = useState<Reservation | null>(null);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedLang = localStorage.getItem("chakos_lang");
    if (savedLang) setLanguageState(savedLang as Language);

    const savedCart = localStorage.getItem("chakos_cart");
    if (savedCart) setCart(JSON.parse(savedCart));

    const savedPoints = localStorage.getItem("chakos_points");
    if (savedPoints) setLoyaltyPoints(Number(savedPoints));

    const savedRes = localStorage.getItem("chakos_res");
    if (savedRes) setReservation(JSON.parse(savedRes));
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("chakos_lang", lang);
  };

  const t = (key: keyof typeof TRANSLATIONS["en"]): string => {
    const langDict = TRANSLATIONS[language] || TRANSLATIONS["en"];
    return langDict[key] || TRANSLATIONS["en"][key] || String(key);
  };

  const addToCart = (dish: { id: string; name: string; price: number }) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === dish.id);
      let updated;
      if (existing) {
        updated = prev.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updated = [...prev, { ...dish, quantity: 1 }];
      }
      localStorage.setItem("chakos_cart", JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const updated = prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
      localStorage.setItem("chakos_cart", JSON.stringify(updated));
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("chakos_cart");
  };

  const addPoints = (points: number) => {
    setLoyaltyPoints((prev) => {
      const updated = prev + points;
      localStorage.setItem("chakos_points", String(updated));
      return updated;
    });
  };

  const submitReservation = (res: Reservation) => {
    setReservation(res);
    localStorage.setItem("chakos_res", JSON.stringify(res));
    // Reward points for booking a table!
    addPoints(100);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        loyaltyPoints,
        addPoints,
        showCart,
        setShowCart,
        showAI,
        setShowAI,
        showTour,
        setShowTour,
        showReserve,
        setShowReserve,
        reservation,
        submitReservation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
