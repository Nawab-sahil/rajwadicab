"use client";

import Image from "next/image";
import { Star, Check, Users, ShieldCheck } from "lucide-react";
import { Vehicle } from "@/data/fleet";
import { motion } from "framer-motion";

interface FleetCardProps {
  vehicle: Vehicle;
  onBookClick: (vehicleId: string) => void;
}

export default function FleetCard({ vehicle, onBookClick }: FleetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className="glass-panel rounded-2xl overflow-hidden flex flex-col justify-between h-full transition-all duration-300 group shadow-lg hover:border-gold/50 hover:shadow-[0_15px_35px_rgba(212,165,116,0.1)] bg-navy border border-stone"
    >
      <div>
        {/* Vehicle Image Container */}
        <div className="relative h-60 w-full overflow-hidden bg-navy-dark">
          <Image
            src={vehicle.image}
            alt={vehicle.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
            priority={false}
          />
          {/* Tag badge */}
          <div className="absolute top-4 left-4 bg-navy-dark/95 backdrop-blur-md border border-gold/40 text-gold text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-lg shadow-lg">
            {vehicle.useCase}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6.5">
          <div className="flex justify-between items-start mb-3.5">
            <div>
              <h3 className="font-sora text-xl font-bold text-charcoal group-hover:text-gold transition-colors duration-300">
                {vehicle.name}
              </h3>
              <p className="text-charcoal/50 text-[10px] uppercase font-bold tracking-wider mt-0.5 font-mono">
                {vehicle.type}
              </p>
            </div>
            <div className="flex items-center bg-gold/10 px-2.5 py-1 rounded-lg border border-gold/25 shadow-inner">
              <Star className="h-4 w-4 text-gold fill-gold mr-1" />
              <span className="text-gold text-xs font-extrabold font-sora">5.0</span>
            </div>
          </div>

          <p className="text-charcoal/70 text-sm leading-relaxed mb-5.5 font-inter">
            {vehicle.tagline}
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 gap-3 mb-6 bg-navy-dark border border-stone rounded-xl p-3.5">
            <div className="flex items-center text-charcoal/75 text-xs font-semibold font-inter">
              <Users className="h-4 w-4 text-gold mr-2 shrink-0" />
              <span>{vehicle.passengers} Pax Capacity</span>
            </div>
            <div className="flex items-center text-charcoal/75 text-xs font-semibold font-inter">
              <ShieldCheck className="h-4 w-4 text-gold mr-2 shrink-0" />
              <span>Safety Insured</span>
            </div>
          </div>

          {/* Bullet Feature List */}
          <div className="space-y-3.5 mb-2">
            {vehicle.features.map((feature, idx) => (
              <div key={idx} className="flex items-center text-charcoal/80 text-sm font-inter font-semibold">
                <div className="w-5 h-5 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center mr-3 shrink-0">
                  <Check className="h-3.5 w-3.5 text-gold" />
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing and Actions */}
      <div className="p-6.5 pt-0 mt-auto border-t border-stone">
        <div className="flex justify-between items-baseline mb-5.5 mt-5">
          <span className="text-charcoal/50 text-xs font-inter font-semibold">Base Package Fare</span>
          <div className="text-right">
            <span className="font-sora text-2.5xl font-extrabold text-gold tracking-tight">
              ₹{vehicle.journeyRate.toLocaleString("en-IN")}
            </span>
            <span className="text-charcoal/50 text-[10px] block mt-0.5 font-mono uppercase tracking-wide font-bold">
              or ₹{vehicle.hourlyRate}/hour
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onBookClick(vehicle.id)}
            className="flex items-center justify-center py-3 rounded-xl border border-stone hover:border-gold/40 text-charcoal/75 hover:text-gold text-xs font-bold uppercase tracking-wider transition-all hover:bg-gold/5 cursor-pointer"
          >
            Details
          </button>
          <button
            onClick={() => onBookClick(vehicle.id)}
            className="shine-button flex items-center justify-center bg-gold hover:bg-gold-dark text-white py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all shadow-[0_4px_12px_rgba(212,165,116,0.2)] hover:shadow-[0_8px_20px_rgba(212,165,116,0.35)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
