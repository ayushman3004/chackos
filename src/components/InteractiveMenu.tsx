"use client";

import React, { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { IMAGES } from "../data/assets";
import { Search, Info, Flame, Leaf, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: "starters" | "mains" | "seafood" | "desserts" | "beverages";
  description: string;
  isVeg: boolean;
  isSpicy: boolean;
  isSeafood: boolean;
}

export default function InteractiveMenu() {
  const { t, addToCart } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  const menuItems: MenuItem[] = [
    {
      id: "menu-kakka",
      name: "Kakka Erachi (Clam Meat Fry)",
      price: 360,
      category: "starters",
      description: "Local brackish clams stir-fried with onions, crushed kanthari chillies, and shredded coconut.",
      isVeg: false,
      isSpicy: true,
      isSeafood: true,
    },
    {
      id: "menu-banana",
      name: "Kaya Cutlets (Raw Banana Fritters)",
      price: 280,
      category: "starters",
      description: "Crispy pan-seared patties made of spiced raw banana mash, ginger, and curry leaves.",
      isVeg: true,
      isSpicy: false,
      isSeafood: false,
    },
    {
      id: "menu-chicken-frit",
      name: "Kozhi Porichathu (Chicken Fritters)",
      price: 340,
      category: "starters",
      description: "Crispy chicken nuggets marinated in ginger, garlic, fennel seed powder, and deep-fried.",
      isVeg: false,
      isSpicy: true,
      isSeafood: false,
    },
    {
      id: "menu-chicken-curry",
      name: "Malabar Chicken Curry",
      price: 460,
      category: "mains",
      description: "Tender chicken simmered in a roasted coconut paste gravy, scented with star anise and fennel.",
      isVeg: false,
      isSpicy: false,
      isSeafood: false,
    },
    {
      id: "menu-kappa",
      name: "Kappa Biryani (Tapioca & Mutton Mash)",
      price: 480,
      category: "mains",
      description: "A rustic combination of boiled tapioca mashed with spiced tender mutton masala and cold-pressed coconut oil.",
      isVeg: false,
      isSpicy: true,
      isSeafood: false,
    },
    {
      id: "menu-potato",
      name: "Urulan Kizhangu Mappas",
      price: 360,
      category: "mains",
      description: "Baby potatoes cooked in thin and thick coconut milk with coriander powder and garam masala.",
      isVeg: true,
      isSpicy: false,
      isSeafood: false,
    },
    {
      id: "menu-karimeen",
      name: "Karimeen Pollichathu",
      price: 680,
      category: "seafood",
      description: "Pearl spot fish marinated in spicy paste, wrapped in banana leaf, and pan-roasted to perfection.",
      isVeg: false,
      isSpicy: true,
      isSeafood: true,
    },
    {
      id: "menu-squid",
      name: "Kozhikode Squid Roast",
      price: 540,
      category: "seafood",
      description: "Fresh squid rings tossed in an aromatic shallot-tomato reduction with black pepper and curry leaves.",
      isVeg: false,
      isSpicy: true,
      isSeafood: true,
    },
    {
      id: "menu-payasam",
      name: "Elaneer Payasam",
      price: 290,
      category: "desserts",
      description: "Chilled sweet pudding made of tender coconut pulp, condensed milk, and cardamom.",
      isVeg: true,
      isSpicy: false,
      isSeafood: false,
    },
    {
      id: "menu-banana-gelato",
      name: "Pazham Pori with Gelato",
      price: 320,
      category: "desserts",
      description: "Warm batter-fried ripe plantains served with a scoop of house-made toasted coconut gelato.",
      isVeg: true,
      isSpicy: false,
      isSeafood: false,
    },
    {
      id: "menu-toddy",
      name: "Sulaimani Mocktail",
      price: 220,
      category: "beverages",
      description: "Chilled Sulaimani black tea infused with lemon, mint leaves, and a touch of cardamoms.",
      isVeg: true,
      isSpicy: false,
      isSeafood: false,
    },
    {
      id: "menu-sulaimani",
      name: "Heritage Sulaimani Tea",
      price: 120,
      category: "beverages",
      description: "A warm, digestive black tea spiced with ginger, cloves, and served with a lemon slice.",
      isVeg: true,
      isSpicy: false,
      isSeafood: false,
    },
  ];

  const categories = [
    { value: "all", label: t("all") },
    { value: "starters", label: t("starters") },
    { value: "mains", label: t("mains") },
    { value: "seafood", label: t("seafood") },
    { value: "desserts", label: t("desserts") },
    { value: "beverages", label: t("beverages") },
  ];

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const handleAddClick = (item: MenuItem) => {
    addToCart(item);
    setAddedItems((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section id="menu" className="py-24 md:py-32 bg-cream-100 overflow-hidden border-t border-gold-200/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-[10px] tracking-[0.35em] uppercase text-gold-600 font-bold mb-2">
            {t("interactiveMenu")}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal-900">
            A Feast of Flavors
          </h2>
          <div className="w-12 h-[1px] bg-gold-400 mt-4" />
        </div>

        {/* Filter Controls (Search + Categories) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-gold-200/20 pb-8">
          {/* Search Box */}
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-400" />
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-cream-50 border border-gold-200 focus:border-gold-500 text-charcoal-900 pl-11 pr-4 py-3 text-xs tracking-wider rounded-sm outline-none transition-colors"
            />
          </div>

          {/* Categories Horizontal Scroller */}
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none max-w-full -mx-6 px-6 md:mx-0 md:px-0">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`whitespace-nowrap px-4 py-2.5 text-[10px] uppercase tracking-widest font-semibold border transition-all duration-300 rounded-sm cursor-pointer ${
                  activeCategory === cat.value
                    ? "bg-gold-500 border-gold-500 text-charcoal-950 shadow-sm"
                    : "bg-transparent border-gold-200 text-charcoal-700 hover:border-gold-400"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group p-6 bg-cream-50 border border-gold-200/10 hover:border-gold-500/30 rounded-sm flex justify-between items-start gap-4 transition-all duration-300"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                    <h3 className="font-serif text-lg font-bold tracking-wide text-charcoal-900 group-hover:text-gold-700 transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex items-center space-x-1.5">
                      {item.isVeg && (
                        <span className="bg-green-100 text-green-700 p-0.5 rounded-full border border-green-200" title="Vegetarian">
                          <Leaf className="w-2.5 h-2.5" />
                        </span>
                      )}
                      {item.isSpicy && (
                        <span className="bg-red-100 text-red-700 p-0.5 rounded-full border border-red-200" title="Spicy">
                          <Flame className="w-2.5 h-2.5" />
                        </span>
                      )}
                      {item.isSeafood && (
                        <span className="bg-blue-100 text-blue-700 px-1 py-0.5 rounded-sm border border-blue-200 text-[8px] uppercase tracking-wider font-extrabold">
                          Coastal
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-charcoal-600 font-light leading-relaxed pr-6">
                    {item.description}
                  </p>
                </div>

                <div className="text-right flex flex-col justify-between items-end h-full min-h-[70px]">
                  <span className="font-serif text-gold-700 font-bold text-base">
                    ₹{item.price}
                  </span>

                  <button
                    onClick={() => handleAddClick(item)}
                    className={`p-2.5 rounded-sm border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      addedItems[item.id]
                        ? "bg-green-700 border-green-700 text-cream-100"
                        : "border-gold-300 text-charcoal-700 hover:bg-gold-500 hover:border-gold-500 hover:text-charcoal-950"
                    }`}
                    aria-label="Add to cart"
                  >
                    {addedItems[item.id] ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <span className="text-[9px] uppercase tracking-widest font-extrabold px-1">
                        + Add
                      </span>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty Search Result */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-charcoal-500 italic text-sm">
              We couldn't find any dishes matching "{searchTerm}". Try exploring other categories!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
