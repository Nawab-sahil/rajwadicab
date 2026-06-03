"use client";

import { ArrowRight, MapPin, Calendar, ArrowRightLeft } from "lucide-react";
import { Route } from "@/data/routes";
import { motion } from "framer-motion";

interface RouteCardProps {
  route: Route;
  onBookClick: (route: Route) => void;
}

export default function RouteCard({ route, onBookClick }: RouteCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="bg-navy border border-stone rounded-2xl p-6 hover:border-gold/50 hover:bg-gradient-to-br hover:from-navy hover:to-navy-light transition-all duration-500 flex flex-col justify-between h-full shadow-xl hover:shadow-[0_20px_50px_rgba(212,165,116,0.06)] group relative overflow-hidden"
    >
      {/* Decorative top corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold/10 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div>
        {/* Header Icon & Tag */}
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white group-hover:shadow-[0_4px_15px_rgba(212,165,116,0.4)] transition-all duration-300">
            {route.id.includes("airport") ? (
              <MapPin className="h-5.5 w-5.5" />
            ) : route.id.includes("corporate") ? (
              <Calendar className="h-5.5 w-5.5" />
            ) : (
              <ArrowRightLeft className="h-5.5 w-5.5 group-hover:rotate-180 transition-transform duration-500" />
            )}
          </div>
          {!route.isCustomQuote && (
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-emerald bg-emerald/10 px-2.5 py-1 rounded">
              Verified Route
            </span>
          )}
        </div>

        {/* Route Details */}
        <h3 className="font-sora text-lg sm:text-xl font-bold text-charcoal flex items-center flex-wrap mb-1.5 group-hover:text-gold transition-colors">
          <span>{route.from}</span>
          <ArrowRight className="h-4.5 w-4.5 mx-2 text-gold group-hover:translate-x-1.5 transition-transform duration-300" />
          <span>{route.to}</span>
        </h3>

        {/* Route Distance/Duration */}
        <p className="text-charcoal/60 text-xs font-inter mb-4 flex items-center font-medium">
          {route.isCustomQuote ? (
            <span>Tailored itineraries and pricing</span>
          ) : (
            <>
              <span className="font-bold text-charcoal">{route.distance}</span>
              <span className="mx-2 text-stone">•</span>
              <span>Est. {route.duration}</span>
            </>
          )}
        </p>
      </div>

      {/* Pricing and Button */}
      <div className="mt-5 pt-4.5 border-t border-stone flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-charcoal/45 block font-bold">
            {route.isCustomQuote ? "Pricing Structure" : "One-Way All Incl."}
          </span>
          <span className="font-sora text-xl font-extrabold text-gold tracking-tight">
            {route.isCustomQuote ? (
              <span className="text-xs font-bold text-charcoal/70">Custom Quote</span>
            ) : (
              <span>
                ₹{route.price.toLocaleString("en-IN")}
              </span>
            )}
          </span>
        </div>

        <button
          onClick={() => onBookClick(route)}
          className="flex items-center text-xs font-bold text-charcoal hover:text-gold transition-colors group/btn cursor-pointer uppercase tracking-wider bg-navy-dark hover:bg-gold/10 px-3.5 py-2 rounded-lg border border-stone"
        >
          <span>Book Route</span>
          <ArrowRight className="h-3.5 w-3.5 ml-1.5 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
