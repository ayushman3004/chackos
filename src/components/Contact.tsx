"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Phone, MessageSquare, MapPin, Clock, Send, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Contact() {
  const { t } = useApp();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
      setMessage("");
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-cream-100 overflow-hidden border-t border-gold-200/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-[10px] tracking-[0.35em] uppercase text-gold-600 font-bold block mb-2">
                {t("contactTitle")}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal-900">
                Join Us at Chakos
              </h2>
              <div className="w-12 h-[1px] bg-gold-400" />
            </div>

            {/* Practical Details */}
            <div className="space-y-6 text-xs text-charcoal-700 font-light">
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0" />
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-charcoal-900">Address</h4>
                  <p className="leading-relaxed">
                    House No. 42, Rua de Ourém Creek,<br />
                    Fontainhas, Panjim, Goa — 403001
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="w-5 h-5 text-gold-600 shrink-0" />
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-charcoal-900">{t("hours")}</h4>
                  <p className="leading-relaxed">{t("hoursWeekday")}</p>
                  <p className="leading-relaxed text-red-700 font-medium">{t("hoursMonday")}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-5 h-5 text-gold-600 shrink-0" />
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-charcoal-900">Direct Line</h4>
                  <p className="leading-relaxed font-semibold">+91 832 242 5930</p>
                </div>
              </div>
            </div>

            {/* Messaging Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="https://wa.me/918322425930"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 bg-green-700 hover:bg-green-800 text-cream-100 px-5 py-3 text-[10px] uppercase tracking-widest font-extrabold rounded-sm transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-cream-100 text-green-750" />
                <span>{t("chatWhatsApp")}</span>
              </a>

              <a
                href="https://instagram.com/mychakos"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 border border-gold-450 hover:border-gold-600 text-charcoal-900 px-5 py-3 text-[10px] uppercase tracking-widest font-extrabold rounded-sm transition-colors cursor-pointer"
              >
                <Instagram className="w-4 h-4 text-gold-600" />
                <span>{t("viewInstagram")}</span>
              </a>
            </div>
          </div>

          {/* Form & Map Column */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            
            {/* Custom SVG Location Map */}
            <div className="md:col-span-5 bg-charcoal-950 border border-gold-500/10 p-5 rounded-sm flex flex-col justify-between text-cream-100 min-h-[300px]">
              <div>
                <span className="text-[8px] uppercase tracking-[0.2em] text-gold-500 font-extrabold block mb-1">
                  Fontainhas Neighborhood Map
                </span>
                <p className="text-[10px] text-charcoal-400 font-light leading-relaxed">
                  Located right beside the Rua de Ourém creek walk.
                </p>
              </div>

              {/* Styled Vector Map Illustration */}
              <div className="w-full flex-1 flex items-center justify-center py-4">
                <svg viewBox="0 0 120 120" className="w-28 h-28 stroke-gold-500/40 fill-none" aria-label="Map illustration of Fontainhas">
                  {/* Creek Water */}
                  <path d="M10,0 C10,40 25,80 30,120" stroke="#c5a880" strokeWidth="2" strokeDasharray="2,2" />
                  {/* Streets */}
                  <line x1="30" y1="30" x2="120" y2="30" strokeWidth="0.8" />
                  <line x1="30" y1="70" x2="120" y2="70" strokeWidth="0.8" />
                  <line x1="60" y1="30" x2="60" y2="120" strokeWidth="0.8" />
                  {/* Neighborhood houses */}
                  <rect x="75" y="10" width="15" height="12" rx="1" fill="#c5a880" fillOpacity="0.05" />
                  <rect x="75" y="42" width="18" height="15" rx="1" fill="#c5a880" fillOpacity="0.05" />
                  {/* Chakos Pin Marker */}
                  <circle cx="60" cy="70" r="3" fill="#D4AF37" className="animate-pulse" />
                  <text x="66" y="74" fill="#D4AF37" fontSize="5.5" fontWeight="bold" fontFamily="sans-serif">
                    CHAKOS
                  </text>
                </svg>
              </div>

              <div className="text-[9px] uppercase tracking-wider text-charcoal-400 font-medium">
                📍 2 Min walk from Mary Immaculate Chapel
              </div>
            </div>

            {/* Email Inquiry Form */}
            <div className="md:col-span-7 bg-cream-50 border border-gold-200/20 p-6 md:p-8 rounded-sm flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                  Drop a Message
                </h3>
                <p className="text-[11px] text-charcoal-500 font-light mb-6">
                  For private catering events, masterclasses, or general inquiries.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[8px] uppercase tracking-widest text-charcoal-550 font-semibold block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full bg-cream-100 border border-gold-200 focus:border-gold-500 text-charcoal-900 text-xs py-3 px-4 outline-none rounded-sm transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[8px] uppercase tracking-widest text-charcoal-550 font-semibold block">
                      Your Inquiry Message
                    </label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write details of your request..."
                      rows={4}
                      className="w-full bg-cream-100 border border-gold-200 focus:border-gold-500 text-charcoal-900 text-xs py-3 px-4 outline-none rounded-sm resize-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitted}
                    className="w-full bg-charcoal-900 hover:bg-gold-500 hover:text-charcoal-950 text-cream-100 font-bold py-3.5 text-[10px] uppercase tracking-widest rounded-sm transition-colors duration-300 flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    {submitted ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Message Sent</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-4 p-2 bg-green-100 border border-green-200 text-[10px] text-green-700 font-semibold text-center rounded-sm"
                  >
                    Thank you! We will get back to you shortly.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
