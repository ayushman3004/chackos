"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Award, Gift, Sparkles, Copy, Check, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoyaltyPortal() {
  const { t, loyaltyPoints, addPoints } = useApp();
  const [copied, setCopied] = useState(false);
  const [redeemedReward, setRedeemedReward] = useState<string | null>(null);

  const referralCode = "CHAKOS-DINE-5930";
  const referralLink = `https://mychakos.in/club?invite=${referralCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    // Give 50 points for simulating sharing/referral!
    addPoints(50);
    setTimeout(() => setCopied(false), 2000);
  };

  const getTier = (points: number) => {
    if (points >= 1000) return { name: "Platinum Connoisseur", next: "Max Tier", progress: 100, color: "text-amber-300 border-amber-300/30 bg-amber-500/5" };
    if (points >= 500) return { name: "Gold Gourmet", next: "1000 pts to Platinum", progress: ((points - 500) / 500) * 100, color: "text-yellow-400 border-yellow-400/30 bg-yellow-500/5" };
    return { name: "Silver Epicure", next: "500 pts to Gold", progress: (points / 500) * 100, color: "text-slate-350 border-slate-350/30 bg-slate-300/5" };
  };

  const tier = getTier(loyaltyPoints);

  const rewards = [
    { id: "rew-mocktail", name: "Free Spiced Toddy Mocktail", cost: 200, desc: "A refreshing double-pour digestive tea mocktail." },
    { id: "rew-appam", name: "Complimentary Appam Portion", cost: 350, desc: "A basket of fresh lacy appams served with stew." },
    { id: "rew-class", name: "Masterclass with Chef Karan", cost: 1000, desc: "Private 1-on-1 culinary masterclass detailing pickle spices." },
  ];

  const handleRedeem = (id: string, cost: number) => {
    if (loyaltyPoints >= cost) {
      addPoints(-cost);
      setRedeemedReward(id);
      setTimeout(() => setRedeemedReward(null), 3000);
    }
  };

  return (
    <section id="loyalty" className="py-24 bg-charcoal-900 text-cream-100 border-t border-gold-500/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Member Card Column */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 bg-charcoal-950 border border-gold-500/10 rounded-sm relative shadow-xl overflow-hidden">
            {/* Top Right Background Design */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl" />

            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-extrabold">
                    {t("loyaltyTitle")}
                  </span>
                  <p className="text-xs text-charcoal-400 font-light">{t("loyaltySub")}</p>
                </div>
                <Award className="w-8 h-8 text-gold-500" />
              </div>

              {/* Tier Tag */}
              <div className={`inline-flex items-center space-x-2 border px-3.5 py-1.5 rounded-full text-xs font-semibold ${tier.color}`}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>{tier.name}</span>
              </div>

              {/* Point Display */}
              <div className="py-2">
                <span className="text-xs text-charcoal-400">{t("points")}</span>
                <h3 className="font-serif text-5xl font-extrabold text-cream-100 mt-1">
                  {loyaltyPoints}
                </h3>
              </div>

              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-charcoal-400 font-bold">
                  <span>Progress to Next Tier</span>
                  <span>{tier.next}</span>
                </div>
                <div className="w-full h-1.5 bg-charcoal-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-500 transition-all duration-700"
                    style={{ width: `${tier.progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Member Invite System */}
            <div className="mt-8 pt-6 border-t border-gold-500/10 space-y-3">
              <span className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold flex items-center space-x-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>Refer a Fellow Gourmet</span>
              </span>
              <p className="text-[11px] text-charcoal-400 font-light leading-relaxed">
                Invite friends. When they book a table, they get a complimentary mocktail, and you receive +50 club points.
              </p>
              
              {/* Copy Bar */}
              <div className="flex items-center bg-charcoal-900 border border-charcoal-800 rounded-sm overflow-hidden">
                <input
                  type="text"
                  readOnly
                  value={referralLink}
                  className="flex-1 bg-transparent text-[10px] text-charcoal-300 py-3.5 px-4 outline-none select-all"
                />
                <button
                  onClick={handleCopyLink}
                  className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 p-3.5 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Copy Referral Link"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copied && (
                <span className="block text-[9px] text-green-400 font-semibold">
                  Link copied! +50 bonus points rewarded for simulating share.
                </span>
              )}
            </div>
          </div>

          {/* Rewards Board Column */}
          <div className="lg:col-span-7 p-8 bg-charcoal-950 border border-gold-500/10 rounded-sm flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold tracking-wide text-cream-100 flex items-center space-x-2">
                <Gift className="w-5 h-5 text-gold-500" />
                <span>Redeem Dining Perks</span>
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {rewards.map((reward) => {
                  const canRedeem = loyaltyPoints >= reward.cost;
                  const isRedeemed = redeemedReward === reward.id;

                  return (
                    <div
                      key={reward.id}
                      className="p-5 border border-charcoal-850 hover:border-gold-500/20 bg-charcoal-900 rounded-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-all"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-xs font-bold text-cream-100">{reward.name}</h4>
                          <span className="bg-gold-950/80 border border-gold-500/25 text-gold-400 text-[8px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full">
                            {reward.cost} pts
                          </span>
                        </div>
                        <p className="text-[11px] text-charcoal-400 font-light pr-4">{reward.desc}</p>
                      </div>

                      <button
                        onClick={() => handleRedeem(reward.id, reward.cost)}
                        disabled={!canRedeem || isRedeemed}
                        className={`text-[9px] uppercase tracking-widest font-extrabold py-2.5 px-4 rounded-sm border transition-all cursor-pointer ${
                          isRedeemed
                            ? "bg-green-950 border-green-500 text-green-300"
                            : canRedeem
                            ? "bg-gold-500 border-gold-500 text-charcoal-950 hover:bg-gold-600"
                            : "bg-transparent border-charcoal-800 text-charcoal-600 cursor-not-allowed"
                        }`}
                      >
                        {isRedeemed ? "Redeemed!" : "Claim Reward"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <AnimatePresence>
              {redeemedReward && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-6 p-3 bg-green-950/60 border border-green-500/20 rounded-sm text-[10px] text-green-300 font-semibold text-center"
                >
                  Reward claimed successfully! Present the unique voucher code sent to your member profile at your next dine-in visit.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
