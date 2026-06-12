"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 14
    }
  }
};

export default function FleetPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const fleet = [
    {
      id: "sedan",
      badge: "Economy",
      category: "sedan",
      name: "Sedan Swift",
      desc: "Perfect for quick errands, airport runs, or daily local travel.",
      models: "Swift / Dzire / Amaze",
      rate: "₹11/km",
      features: ["4 Seats", "Climate Control AC", "Mobile Charging Ports", "Standard Luggage Space"],
      image: "/standard-sedan-white.png"
    },
    {
      id: "suv",
      badge: "Best Value",
      category: "suv",
      name: "SUV Ertiga",
      desc: "Robust performance and comfortable road seating for family group travel.",
      models: "Ertiga / XL6",
      rate: "₹13/km",
      features: ["6 Seats", "Dual Zone AC", "Extended Luggage Space", "Highway Stability"],
      image: "/premium-suv-white.png"
    },
    {
      id: "luxury",
      badge: "Premium SUV",
      category: "luxury",
      name: "Premium SUV Innova",
      desc: "Royal comfort and premium suspension. Ideal for long-distance business or family travel.",
      models: "Innova Crysta / Hycross",
      rate: "₹20/km",
      features: ["7 Seats", "WiFi Onboard", "VIP Captain Recliners", "Bottled Water & Media"],
      image: "/luxury-executive-white.png"
    },
    {
      id: "tempo-traveller",
      badge: "Group Touring",
      category: "group",
      name: "Tempo Traveller",
      desc: "Spacious luxury transport for corporate groups, weddings, and family pilgrimages.",
      models: "Force Traveller Luxury",
      rate: "₹28/km",
      features: ["15 Seats", "Group Entertainment System", "High Headroom Layout", "Large Luggage Bay"],
      image: "/luxury-coach-traveller-white.png"
    },
    {
      id: "urbania",
      badge: "VIP Group",
      category: "group",
      name: "Force Urbania",
      desc: "State-of-the-art luxury group traveler with plush reclining seats and individual AC controls.",
      models: "Luxury Force Urbania",
      rate: "₹35/km",
      features: ["17 Seats", "Individual Reclining Seats", "Premium Sound & Screen", "Ample Headroom & Luggage"],
      image: "/luxury-urbania-white.png"
    },
    {
      id: "minibus",
      badge: "Large Group",
      category: "group",
      name: "Luxury Minibus",
      desc: "Comfortable medium-sized coach ideal for wedding guest transport and corporate outings.",
      models: "25-32 Seater Luxury Minibus",
      rate: "₹45/km",
      features: ["32 Seats", "Fully Air Conditioned", "PA & Entertainment System", "Spacious Overhead Racks"],
      image: "/luxury-minibus-white.png"
    },
    {
      id: "bus-56",
      badge: "Grand Coach",
      category: "group",
      name: "Premium Bus (56 Seat)",
      desc: "Grand Volvo passenger coach with air suspension, ideal for large wedding parties and long distance tours.",
      models: "56 Seater Luxury Volvo Coach",
      rate: "₹55/km",
      features: ["56 Seats", "Air Suspension Comfort", "Individual Reading Lights", "Massive Under-floor Luggage"],
      image: "/premium-bus-56-white.png"
    }
  ];

  const filteredFleet = selectedCategory === "all" 
    ? fleet 
    : fleet.filter(car => car.category === selectedCategory);

  return (
    <div className="flex flex-col w-full overflow-hidden bg-bg pt-24 min-h-screen">
      
      {/* 1. HERO HEADER */}
      <section className="relative py-16 px-5 md:px-10 overflow-hidden radial-glow-hero">
        <div className="max-w-[1160px] w-full mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Rajwadi Garages</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-text leading-tight mt-2">
              Our Premium <span className="italic shimmer-text">White</span> Fleet
            </h1>
            <p className="font-sans text-xs sm:text-sm text-text-2 font-light mt-4 max-w-xl mx-auto leading-relaxed">
              Every vehicle in our fleet is meticulously inspected, detailed daily, and equipped with modern comforts to make your journey across Gujarat truly royal.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. FLEET FILTER */}
      <section className="py-6 bg-bg-1 border-t border-b border-gold-line/20">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10 flex flex-wrap items-center justify-center gap-3">
          {[
            { id: "all", label: "All Vehicles" },
            { id: "sedan", label: "Sedan" },
            { id: "suv", label: "SUV" },
            { id: "luxury", label: "Luxury / VIP" },
            { id: "group", label: "Group Coach" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`py-2 px-4.5 rounded-lg text-xs font-sans font-medium transition-all ${
                selectedCategory === tab.id
                  ? "bg-gold text-bg font-semibold shadow-lg shadow-gold/15"
                  : "text-text-2 hover:text-text hover:bg-white/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. VEHICLE CARDS GRID SECTION */}
      <section className="py-20 bg-bg">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredFleet.map((car) => (
              <motion.div
                key={car.id}
                variants={itemVariants}
                className="glass-card flex flex-col justify-between"
              >
                <div>
                  {/* Image Area */}
                  <div className="h-[180px] relative w-full overflow-hidden bg-bg-3 border-b border-gold-line/10">
                    <Image
                      src={car.image}
                      alt={car.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 hover:scale-110"
                    />
                    <span className="absolute top-4 right-4 z-10 font-mono text-[9px] font-bold text-gold bg-bg-2/90 border border-gold-line/50 px-2 py-0.5 rounded uppercase tracking-wider">
                      {car.badge}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-4">
                    <div>
                      <span className="font-sans text-[9px] text-text-3 font-semibold uppercase tracking-widest block">
                        Category: {car.badge}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-text mt-1">
                        {car.name}
                      </h3>
                      <span className="font-sans text-[11px] text-text-3 font-medium block mt-0.5">{car.models}</span>
                    </div>

                    <p className="font-sans text-[12px] text-text-2 leading-relaxed font-light">
                      {car.desc}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2 pt-3 border-t border-gold-line/10">
                      {car.features.map((f, fIdx) => (
                        <div key={fIdx} className="flex items-center text-[10px] text-text-2 font-medium">
                          <i className="ti ti-circle-check text-gold text-xs mr-2 shrink-0"></i>
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer price & book */}
                <div className="p-6 pt-0 border-t border-gold-line/5 mt-auto flex items-center justify-between">
                  <div>
                    <span className="font-sans text-[9px] text-text-3 block uppercase tracking-wider">Rate</span>
                    <span className="font-mono text-base font-bold text-gold">{car.rate}</span>
                  </div>
                  <Link
                    href={`/booking?vehicle=${car.id}`}
                    className="premium-btn-primary !py-2.5 !px-5 !text-[11px] uppercase tracking-wider shine-button shadow-lg shadow-gold/10"
                  >
                    Book Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. COMPARISON MATRIX TABLE */}
      <section className="py-24 bg-bg-1 border-t border-gold-line/20">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Decision Matrix</span>
            <h2 className="sec-h2">Compare Vehicle Classes</h2>
            <p className="font-sans text-xs text-text-3 leading-relaxed font-light mt-2">
              Find the perfect match for your travel style and logistics requirements.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gold-line/10">
            <table className="w-full min-w-[700px] border-collapse text-left text-xs text-text-2 font-sans bg-bg-2">
              <thead>
                <tr className="border-b border-gold-line/25 bg-bg-3 font-semibold uppercase tracking-wider text-[10px] text-gold">
                  <th className="p-5">Vehicle Class</th>
                  <th className="p-5">Ideal Models</th>
                  <th className="p-5 text-center">Max Seats</th>
                  <th className="p-5">Base Rate</th>
                  <th className="p-5">Best Suited For</th>
                  <th className="p-5 text-center">Book</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-line/10 font-light">
                {fleet.map((car) => (
                  <tr key={car.id} className="hover:bg-bg-3/40 transition-colors">
                    <td className="p-5 font-serif text-sm font-semibold text-text">{car.name}</td>
                    <td className="p-5 font-mono text-xs">{car.models}</td>
                    <td className="p-5 text-center font-semibold text-text">{car.features[0]}</td>
                    <td className="p-5 font-mono font-bold text-gold">{car.rate}</td>
                    <td className="p-5 text-xs leading-relaxed">{car.desc}</td>
                    <td className="p-5 text-center">
                      <Link
                        href={`/booking?vehicle=${car.id}`}
                        className="interactive-link font-semibold text-gold hover:text-gold-light uppercase tracking-wider text-[10px]"
                      >
                        Book
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. GENERAL TERMS INCLUDED */}
      <section className="py-20 bg-bg">
        <div className="max-w-[900px] mx-auto px-5">
          <div className="glass-panel p-8 sm:p-10 border border-gold-line/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full filter blur-2xl pointer-events-none" />
            <h3 className="font-serif text-xl font-semibold text-text mb-4 pb-3 border-b border-gold-line/10 flex items-center">
              <i className="ti ti-info-circle text-gold text-2xl mr-2"></i> All-Inclusive Fare Structure
            </h3>
            <p className="font-sans text-xs text-text-3 leading-relaxed mb-6 font-light">
              Unlike local operators, Rajwadi Cab provides fully transparent pricing with zero additional requests at the end of your journey.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans font-light">
              <div className="flex items-center space-x-2">
                <i className="ti ti-check text-success text-base"></i>
                <span className="text-text-2">State Highway Toll Fees Included</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ti ti-check text-success text-base"></i>
                <span className="text-text-2">Driver Allowance & Boarding Included</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ti ti-check text-success text-base"></i>
                <span className="text-text-2">Inter-state entry taxes (if applicable)</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ti ti-check text-success text-base"></i>
                <span className="text-text-2">GPS-tracked routes with SOS alarm</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ti ti-check text-success text-base"></i>
                <span className="text-text-2">24/7 Dispatch Control Room Backup</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ti ti-check text-success text-base"></i>
                <span className="text-text-2">Free Cancellation up to 24h before pick-up</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
