"use client";

import { MapPin, ArrowRight, CheckCircle2, Star } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="home" className="relative min-h-[95vh] lg:min-h-screen bg-cream overflow-hidden pt-24 lg:pt-28 flex items-center">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#D4A574" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 ambient-glow-gold rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-navy/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Asymmetrical Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 space-y-6 text-center lg:text-left py-4 lg:py-8"
          >
            {/* Tagline Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-navy/5 border border-navy/10 px-4 py-2 rounded-full text-[11px] font-bold text-navy tracking-widest uppercase shadow-sm"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
              <span>Gujarat&apos;s No.1 Luxury Ride Experience</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-sora text-3.5xl sm:text-5xl lg:text-5.5xl font-extrabold text-charcoal tracking-tight leading-tight lg:leading-[1.12] max-w-xl mx-auto lg:mx-0"
            >
              Experience Gujarat Like <span className="text-gold-gradient font-black">Royalty</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="font-inter text-base sm:text-lg text-charcoal/70 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal"
            >
              Premium taxi service designed for travelers exploring Dwarka, Somnath, Ahmedabad, and beyond. Airport transfers, outstation journeys, luxury reliability.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3.5 sm:space-y-0 sm:space-x-4 pt-2"
            >
              <a
                href="#booking"
                className="shine-button w-full sm:w-auto bg-gold hover:bg-gold-dark text-white font-inter font-bold px-8 py-4 rounded-xl transition-all shadow-[0_8px_24px_rgba(212,165,116,0.25)] hover:shadow-[0_12px_32px_rgba(212,165,116,0.4)] flex items-center justify-center space-x-2 group hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <MapPin className="h-4.5 w-4.5 text-white/90" />
                <span>Book Your Ride</span>
              </a>
              <a
                href="#fleet"
                className="w-full sm:w-auto bg-white/70 backdrop-blur-sm hover:bg-gold/10 border-2 border-gold text-gold font-inter font-bold px-8 py-3.5 rounded-xl transition-all flex items-center justify-center space-x-2 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-sm"
              >
                <span>View Fleet</span>
                <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1.5 transition-transform" />
              </a>
            </motion.div>

            {/* Trust Copy */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 pt-6 border-t border-stone/85"
            >
              {[
                "500+ Verified Vehicles",
                "24/7 Live Support",
                "Premium Clean Fleet"
              ].map((text, idx) => (
                <div key={idx} className="flex items-center text-xs font-bold text-charcoal/60">
                  <div className="w-5 h-5 rounded-full bg-success/15 border border-success/25 flex items-center justify-center mr-2 shrink-0">
                    <CheckCircle2 className="h-3.5 w-3.5 text-success fill-success/10" />
                  </div>
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side Visual (Parallax Floating Frame) */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            {/* Visual Frame wrapper with float animation */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative h-[380px] sm:h-[450px] lg:h-[530px] w-full rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(15,40,71,0.15)] border-4 border-white lg:-mr-12"
            >
              {/* Hero Image */}
              <Image
                src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1200"
                alt="Rajwadi Cab Premium Vehicle"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-right-bottom scale-105 hover:scale-110 transition-transform duration-700"
              />
              
              {/* Vignette Overlays */}
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent lg:hidden pointer-events-none" />

              {/* Floating Overlay Badge (Top Right) */}
              <div className="absolute top-4 right-4 bg-[#071526]/90 backdrop-blur-md border border-gold/30 rounded-lg p-2.5 text-white flex items-center space-x-2 shadow-lg">
                <div className="flex text-gold space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-gold" />
                  ))}
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-white/80">Premium Standard</span>
              </div>

              {/* Desktop Float Card Panel (Bottom Left) */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md border border-stone/80 rounded-xl p-4.5 shadow-2xl flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-white shadow-inner">
                    <span className="font-sora font-extrabold text-base">R</span>
                  </div>
                  <div>
                    <p className="text-[10px] text-charcoal/50 font-bold uppercase tracking-wider">Top-Tier Comfort</p>
                    <p className="font-sora font-bold text-sm text-charcoal leading-tight">Mercedes, Audi & BMW Fleet</p>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-emerald bg-emerald/10 px-3 py-1 rounded">
                  Available 24/7
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
