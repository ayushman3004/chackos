"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { X, Calendar, Clock, Users, MessageSquare, MapPin, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReservationSystem() {
  const { showReserve, setShowReserve, t, submitReservation, reservation } = useApp();

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [requests, setRequests] = useState("");
  const [tableZone, setTableZone] = useState("hall");
  const [isBooked, setIsBooked] = useState(false);

  if (!showReserve) return null;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time) return;

    submitReservation({
      date,
      time,
      guests,
      requests,
      tableZone,
    });
    setIsBooked(true);
  };

  const resetBooking = () => {
    setDate("");
    setTime("");
    setGuests(2);
    setRequests("");
    setTableZone("hall");
    setIsBooked(false);
  };

  const zones = [
    { id: "balcony", name: t("zoneBalcony"), cap: "Max 4 per table" },
    { id: "hall", name: t("zoneHall"), cap: "Max 8 per table" },
    { id: "bar", name: t("zoneBar"), cap: "Max 2 per table" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/90 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="w-full max-w-2xl bg-charcoal-900 border border-gold-500/25 p-6 md:p-10 rounded-sm relative shadow-2xl overflow-y-auto max-h-[90vh]"
      >
        {/* Close Button */}
        <button
          onClick={() => {
            setShowReserve(false);
            resetBooking();
          }}
          className="absolute top-4 right-4 z-10 bg-charcoal-950/80 hover:bg-gold-500 p-2 text-cream-100 hover:text-charcoal-950 rounded-full border border-gold-500/20 transition-all duration-300 cursor-pointer"
          aria-label="Close Reservation"
        >
          <X className="w-5 h-5" />
        </button>

        {!isBooked ? (
          <form onSubmit={handleBooking} className="space-y-6">
            {/* Header */}
            <div>
              <span className="text-[9px] tracking-[0.25em] uppercase text-gold-500 font-extrabold block mb-1">
                {t("reserveTitle")}
              </span>
              <p className="text-xs text-charcoal-400 font-light">{t("reserveSub")}</p>
            </div>

            {/* Date & Time Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{t("date")}</span>
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500 text-cream-100 text-xs py-3 px-4 outline-none rounded-sm transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t("time")}</span>
                </label>
                <select
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500 text-cream-100 text-xs py-3 px-4 outline-none rounded-sm transition-colors cursor-pointer"
                >
                  <option value="">Select a Slot</option>
                  <option value="12:30">12:30 PM</option>
                  <option value="13:30">1:30 PM</option>
                  <option value="14:30">2:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="21:00">9:00 PM</option>
                  <option value="22:00">10:00 PM</option>
                </select>
              </div>
            </div>

            {/* Guests Row */}
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold flex items-center space-x-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>{t("guests")}: {guests}</span>
              </label>
              <input
                type="range"
                min="1"
                max="8"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-1 bg-charcoal-800 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="flex justify-between text-[9px] text-charcoal-500 font-bold px-1">
                <span>1 Guest</span>
                <span>2</span>
                <span>4</span>
                <span>6</span>
                <span>8 Guests</span>
              </div>
            </div>

            {/* Dining Zone Selector */}
            <div className="space-y-3">
              <label className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Dining Lounge Zone</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {zones.map((zone) => {
                  const isSelected = tableZone === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setTableZone(zone.id)}
                      className={`text-left p-4 border rounded-sm flex items-center justify-between transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? "bg-gold-500/10 border-gold-500 text-gold-400 font-semibold"
                          : "bg-charcoal-950 border-charcoal-800 text-charcoal-300 hover:border-gold-500/25"
                      }`}
                    >
                      <div className="space-y-1">
                        <span className="text-xs">{zone.name}</span>
                        <span className="block text-[8px] uppercase tracking-wider text-charcoal-400 font-normal">
                          {zone.cap}
                        </span>
                      </div>
                      {isSelected && (
                        <div className="w-4 h-4 bg-gold-500 rounded-full flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-charcoal-950 rounded-full" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Special Requests */}
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold flex items-center space-x-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{t("requests")}</span>
              </label>
              <textarea
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                placeholder="Mention allergies, dietary conditions, or window seating preferences here..."
                rows={3}
                className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500 text-cream-100 text-xs py-3 px-4 outline-none rounded-sm resize-none transition-colors"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold py-4 text-xs uppercase tracking-widest transition-colors rounded-sm cursor-pointer"
            >
              {t("confirmBooking")}
            </button>
          </form>
        ) : (
          /* Confirmation State */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-8 space-y-6 flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-gold-500/10 border border-gold-500/35 rounded-full flex items-center justify-center mb-2">
              <Award className="w-8 h-8 text-gold-500" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-cream-100">
                Reservation Confirmed
              </h3>
              <p className="text-xs text-charcoal-400 max-w-sm mx-auto font-light leading-relaxed">
                {t("confirmMsg")}
              </p>
            </div>

            {/* Summary Details */}
            <div className="bg-charcoal-950 border border-gold-500/10 w-full max-w-md p-6 rounded-sm text-left space-y-3.5 text-xs font-light text-charcoal-300">
              <div className="flex justify-between border-b border-charcoal-850 pb-2">
                <span className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">Zone</span>
                <span className="font-medium text-cream-200">
                  {tableZone === "balcony"
                    ? "Balcony Creekside"
                    : tableZone === "bar"
                    ? "Chef's Counter"
                    : "Main Hall"}
                </span>
              </div>
              <div className="flex justify-between border-b border-charcoal-850 pb-2">
                <span className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">Date</span>
                <span className="font-medium text-cream-200">{date}</span>
              </div>
              <div className="flex justify-between border-b border-charcoal-850 pb-2">
                <span className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">Time</span>
                <span className="font-medium text-cream-200">{time} PM</span>
              </div>
              <div className="flex justify-between border-b border-charcoal-850 pb-2">
                <span className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">Guests</span>
                <span className="font-medium text-cream-200">{guests} Diners</span>
              </div>
              {requests && (
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">Notes</span>
                  <span className="text-cream-200 text-[11px] leading-relaxed">{requests}</span>
                </div>
              )}
            </div>

            {/* Loyalty bonus reward banner */}
            <div className="bg-gold-500/5 border border-gold-500/20 px-5 py-3 rounded-full text-[10px] uppercase tracking-wider text-gold-400 font-semibold flex items-center space-x-1.5">
              <span>+100 Club Points Earned</span>
            </div>

            <button
              onClick={() => {
                setShowReserve(false);
                resetBooking();
              }}
              className="bg-charcoal-950 border border-charcoal-800 hover:border-gold-500 text-cream-100 px-8 py-3.5 text-xs uppercase tracking-widest font-extrabold rounded-sm transition-colors cursor-pointer"
            >
              Back to Dining Site
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
