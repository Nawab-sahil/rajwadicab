"use client";

import Image from "next/image";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Destination } from "@/data/destinations";
import { motion } from "framer-motion";

interface DestinationCardProps {
  destination: Destination;
  onExploreClick: (destination: Destination) => void;
}

export default function DestinationCard({
  destination,
  onExploreClick,
}: DestinationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative h-88 rounded-2xl overflow-hidden group shadow-xl cursor-pointer select-none border border-stone/60"
      onClick={() => onExploreClick(destination)}
    >
      {/* Background Image */}
      <Image
        src={destination.image}
        alt={destination.name}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
      />

      {/* Dark Overlay Gradient (from 35% down) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent transition-opacity duration-300 group-hover:from-black/98" />

      {/* Hover Info Tooltip/Badge (Top Right) */}
      <div className="absolute top-4 right-4 bg-navy-dark/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg border border-white/10 shadow-2xl transform -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center space-x-3">
        <span className="flex items-center text-gold">
          <MapPin className="h-3.5 w-3.5 mr-1" />
          {destination.distance}
        </span>
        <span className="text-white/20">|</span>
        <span className="flex items-center text-white/80">
          <Clock className="h-3.5 w-3.5 mr-1" />
          {destination.duration}
        </span>
      </div>

      {/* Content Area */}
      <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-2/3 text-white">
        <span className="text-gold text-[10px] font-bold tracking-widest uppercase font-inter mb-1.5 bg-gold/10 border border-gold/25 px-2 py-0.5 rounded self-start">
          {destination.experience}
        </span>
        
        <h3 className="font-sora text-xl sm:text-2xl font-bold text-white mb-1.5 group-hover:text-gold transition-colors duration-300">
          {destination.name}
        </h3>
        
        <p className="text-white/70 text-xs sm:text-sm font-inter line-clamp-2 mb-4.5 leading-relaxed max-w-sm group-hover:text-white/95 transition-colors">
          {destination.description}
        </p>

        {/* CTA link */}
        <div className="flex items-center text-xs font-bold text-white group-hover:text-gold transition-colors uppercase tracking-wider">
          <span className="relative pb-0.5 group">
            Explore Route Package
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
          </span>
          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1.5 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}
