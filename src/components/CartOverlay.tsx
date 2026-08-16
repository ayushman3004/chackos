"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { X, Trash2, Plus, Minus, CreditCard, CheckCircle, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartOverlay() {
  const {
    showCart,
    setShowCart,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    t,
    addPoints,
  } = useApp();

  const [checkoutStep, setCheckoutStep] = useState<"cart" | "checkout" | "success">("cart");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [isPaying, setIsPaying] = useState(false);

  if (!showCart) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const packagingFee = total > 0 ? 30 : 0;
  const grandTotal = total + packagingFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardName || !cardNumber) return;

    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setCheckoutStep("success");
      // Reward points equivalent to 10% of total
      addPoints(Math.floor(total / 10));
      clearCart();
    }, 2000);
  };

  const closeOverlay = () => {
    setShowCart(false);
    // Reset state
    setTimeout(() => {
      setCheckoutStep("cart");
      setCardName("");
      setCardNumber("");
      setCardExpiry("");
      setCardCvc("");
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-charcoal-950/70 backdrop-blur-sm">
      {/* Background closer click */}
      <div className="absolute inset-0 z-0 cursor-pointer" onClick={closeOverlay} />

      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.35 }}
        className="relative z-10 w-full max-w-md bg-charcoal-900 border-l border-gold-500/15 h-full flex flex-col justify-between shadow-2xl text-cream-100"
      >
        {/* Header */}
        <div className="bg-charcoal-950 border-b border-gold-500/10 px-6 py-5 flex justify-between items-center">
          <h3 className="font-serif text-lg font-bold text-cream-100 flex items-center space-x-2">
            <span>Dining Order Bag</span>
          </h3>
          <button
            onClick={closeOverlay}
            className="p-1.5 hover:bg-gold-500 hover:text-charcoal-950 rounded-full border border-gold-500/15 text-cream-100 transition-colors cursor-pointer"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {checkoutStep === "cart" && (
            <>
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center py-24 text-center space-y-4">
                  <div className="w-12 h-12 bg-charcoal-800 rounded-full flex items-center justify-center border border-gold-500/10">
                    <Trash2 className="w-5 h-5 text-charcoal-400" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-cream-200">Your bag is empty</p>
                    <p className="text-[10px] text-charcoal-400 font-light">
                      Browse our digital menu to add delicious traditional dishes to your order.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 bg-charcoal-950 border border-charcoal-850 rounded-sm flex justify-between items-center"
                    >
                      <div className="space-y-1 pr-4">
                        <h4 className="text-xs font-bold text-cream-100">{item.name}</h4>
                        <p className="font-serif text-[11px] text-gold-400">₹{item.price}</p>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="flex items-center bg-charcoal-900 border border-charcoal-800 rounded-sm">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-charcoal-400 hover:text-gold-500 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs text-cream-200 font-semibold px-1 min-w-[16px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => addToCart(item)}
                            className="p-2 text-charcoal-400 hover:text-gold-500 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {checkoutStep === "checkout" && (
            <form onSubmit={handleCheckoutSubmit} className="space-y-5">
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-widest text-gold-500 font-extrabold flex items-center space-x-1.5">
                  <CreditCard className="w-4 h-4" />
                  <span>Stripe Secure Gateway</span>
                </span>
                <p className="text-[10px] text-charcoal-400 font-light">
                  Simulate your dining checkout. Complete order booking.
                </p>
              </div>

              {/* Form Input fields */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[8px] uppercase tracking-widest text-gold-400 font-semibold block">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Marcus D'Souza"
                    className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500 text-cream-100 text-xs py-3 px-4 outline-none rounded-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] uppercase tracking-widest text-gold-400 font-semibold block">
                    Card Number
                  </label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                    placeholder="4111 2222 3333 4444"
                    className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500 text-cream-100 text-xs py-3 px-4 outline-none rounded-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[8px] uppercase tracking-widest text-gold-400 font-semibold block">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      required
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                      placeholder="MM/YY"
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500 text-cream-100 text-xs py-3 px-4 outline-none rounded-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[8px] uppercase tracking-widest text-gold-400 font-semibold block">
                      CVC Code
                    </label>
                    <input
                      type="password"
                      required
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 3))}
                      placeholder="•••"
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500 text-cream-100 text-xs py-3 px-4 outline-none rounded-sm text-center"
                    />
                  </div>
                </div>
              </div>

              {/* Secure badge */}
              <div className="flex items-center space-x-1.5 text-[9px] text-green-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Simulated Secure Stripe Checkout Connection</span>
              </div>

              <button
                type="submit"
                disabled={isPaying}
                className="w-full bg-gold-500 hover:bg-gold-600 disabled:bg-charcoal-800 text-charcoal-950 font-bold py-4 text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
              >
                {isPaying ? "Authorizing Payment..." : `Pay ₹${grandTotal}`}
              </button>
            </form>
          )}

          {checkoutStep === "success" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
            >
              <div className="w-16 h-16 bg-green-950/80 border border-green-500/30 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-cream-100">Order Placed Successfully</h3>
                <p className="text-[11px] text-charcoal-300 leading-relaxed font-light px-6">
                  Thank you for dining with Chakos. Your order has been registered, and cooking prep is commencing.
                </p>
              </div>

              {/* Loyalty Bonus notification */}
              <div className="bg-gold-500/10 border border-gold-500/20 px-5 py-2.5 rounded-full text-[9px] uppercase tracking-widest text-gold-400 font-bold">
                +{Math.floor(total / 10)} Connoisseur Points Added!
              </div>

              <button
                onClick={closeOverlay}
                className="bg-charcoal-950 border border-charcoal-800 hover:border-gold-500 text-cream-100 px-8 py-3.5 text-xs uppercase tracking-widest font-extrabold rounded-sm transition-colors cursor-pointer"
              >
                Close Summary
              </button>
            </motion.div>
          )}
        </div>

        {/* Footer Summary (Only visible during cart stage) */}
        {checkoutStep === "cart" && cart.length > 0 && (
          <div className="bg-charcoal-950 border-t border-gold-500/10 p-6 space-y-4">
            <div className="space-y-2 text-xs font-light text-charcoal-300">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between">
                <span>Sustainable Packaging Fee</span>
                <span>₹{packagingFee}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-cream-100 border-t border-charcoal-850 pt-2">
                <span>Grand Total</span>
                <span className="font-serif text-gold-400">₹{grandTotal}</span>
              </div>
            </div>

            <button
              onClick={() => setCheckoutStep("checkout")}
              className="w-full bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold py-4 text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
            >
              Checkout Order
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
