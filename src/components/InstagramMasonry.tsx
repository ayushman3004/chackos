"use client";

import React from "react";
import { IMAGES } from "../data/assets";
import { Play, Heart, MessageCircle } from "lucide-react";
import { motion as motionFramer } from "framer-motion";

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2050/svg"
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

export default function InstagramMasonry() {
  const feedItems = [
    {
      id: "ig-1",
      url: IMAGES.tour[0].image, // creekside Goan street
      type: "image",
      likes: "245",
      comments: "18",
      aspect: "aspect-square",
    },
    {
      id: "ig-2",
      url: IMAGES.dishes.appam, // appam prep
      type: "reel",
      likes: "1.2k",
      comments: "84",
      aspect: "aspect-4/5",
    },
    {
      id: "ig-3",
      url: IMAGES.story.ambiance, // interior cozy seating
      type: "image",
      likes: "320",
      comments: "22",
      aspect: "aspect-square",
    },
    {
      id: "ig-4",
      url: IMAGES.dishes.cocktail, // cocktail mixology
      type: "reel",
      likes: "940",
      comments: "41",
      aspect: "aspect-4/5",
    },
    {
      id: "ig-5",
      url: IMAGES.story.ingredients, // crushed spices
      type: "image",
      likes: "188",
      comments: "9",
      aspect: "aspect-square",
    },
    {
      id: "ig-6",
      url: IMAGES.dishes.seafoodThali, // plated seafood thali
      type: "image",
      likes: "512",
      comments: "30",
      aspect: "aspect-4/5",
    },
  ];

  return (
    <section className="py-24 bg-cream-100 border-t border-gold-200/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-[10px] tracking-[0.35em] uppercase text-gold-600 font-bold mb-2 flex items-center space-x-1.5">
            <Instagram className="w-3.5 h-3.5 text-gold-600" />
            <span>@mychakos</span>
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal-900">
            Instagram Gallery
          </h2>
          <div className="w-12 h-[1px] bg-gold-400 mt-4" />
        </div>

        {/* Masonry Layout Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {feedItems.map((item, idx) => (
            <motionFramer.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className={`break-inside-avoid relative overflow-hidden rounded-sm group border border-gold-200/20 shadow-sm cursor-pointer ${item.aspect}`}
            >
              {/* Image */}
              <img
                src={item.url}
                alt="Chakos Instagram Post"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />

              {/* Cinematic Hover Overlay */}
              <div className="absolute inset-0 bg-charcoal-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-cream-100">
                {/* Top Corner Icon */}
                <div className="flex justify-end">
                  {item.type === "reel" ? (
                    <div className="bg-cream-100/10 backdrop-blur-sm p-2 rounded-full border border-cream-100/20">
                      <Play className="w-3.5 h-3.5 text-cream-100 fill-cream-100" />
                    </div>
                  ) : (
                    <Instagram className="w-4 h-4 text-cream-100" />
                  )}
                </div>

                {/* Engagement counts */}
                <div className="flex space-x-6 text-xs font-semibold tracking-wider justify-center pb-4">
                  <div className="flex items-center space-x-1.5">
                    <Heart className="w-4 h-4 text-gold-400 fill-gold-400" />
                    <span>{item.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <MessageCircle className="w-4 h-4 text-cream-100" />
                    <span>{item.comments}</span>
                  </div>
                </div>
              </div>
            </motionFramer.div>
          ))}
        </div>
      </div>
    </section>
  );
}
