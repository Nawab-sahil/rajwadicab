"use client";

import { Star, Quote } from "lucide-react";
import { Testimonial } from "@/data/testimonials";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const renderPlatformLogo = () => {
    switch (testimonial.platform) {
      case "Google":
        return (
          <span className="flex items-center text-blue-400 font-extrabold text-[10px] uppercase tracking-wider bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg">
            Google <span className="text-white/50 ml-1 font-normal">Reviews</span>
          </span>
        );
      case "Trustpilot":
        return (
          <span className="flex items-center text-emerald-400 font-extrabold text-[10px] uppercase tracking-wider bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg">
            ★ Trustpilot
          </span>
        );
      case "App Store":
        return (
          <span className="flex items-center text-white/90 text-[10px] uppercase tracking-wider bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg">
            App Store
          </span>
        );
      case "Google Play":
        return (
          <span className="flex items-center text-amber-400 text-[10px] uppercase tracking-wider bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg">
            Google Play
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{
        y: -6,
        borderColor: "rgba(212, 165, 116, 0.5)",
        backgroundColor: "rgba(212, 165, 116, 0.12)",
        boxShadow: "0px 15px 35px rgba(212, 165, 116, 0.18)",
      }}
      className="glass-gold rounded-2xl p-6.5 backdrop-blur-md shadow-xl transition-all duration-500 flex flex-col justify-between h-full group relative overflow-hidden"
    >
      {/* Quotation watermark background */}
      <div className="absolute top-4 right-4 text-gold/8 pointer-events-none transition-transform duration-500 group-hover:scale-110">
        <Quote className="h-16 w-16 rotate-180 fill-current" />
      </div>

      <div className="relative z-10">
        {/* Star Rating */}
        <div className="flex items-center space-x-1.5 mb-4.5">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star
              key={i}
              className="h-4.5 w-4.5 text-gold fill-gold transition-transform group-hover:scale-110"
              style={{ transitionDelay: `${i * 40}ms` }}
            />
          ))}
        </div>

        {/* Quote Content */}
        <p className="text-white/90 text-[15px] sm:text-base leading-relaxed italic mb-6 font-inter font-light">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      {/* Author and Platform Details */}
      <div className="flex items-center justify-between mt-auto pt-4.5 border-t border-white/10 relative z-10">
        <div>
          <h4 className="font-sora text-sm font-bold text-white group-hover:text-gold transition-colors duration-300">
            {testimonial.author}
          </h4>
          <p className="text-white/60 text-xs font-inter mt-0.5 font-medium">
            {testimonial.role}
          </p>
        </div>
        <div>{renderPlatformLogo()}</div>
      </div>
    </motion.div>
  );
}
