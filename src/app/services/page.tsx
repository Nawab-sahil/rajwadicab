"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 80,
      damping: 14
    }
  }
};

export default function ServicesPage() {
  const categories = [
    {
      title: "Local Taxi Service",
      icon: "ti-map-pin",
      desc: "Flexible intra-city bookings for full day or half day errands, business client transits, or local sightseeing.",
      bullets: ["8 Hours / 80 Km Packages", "12 Hours / 120 Km Packages", "Immediate allocations and 24/7 dispatcher support"],
      image: "/service-local-taxi.png"
    },
    {
      title: "Outstation Rides",
      icon: "ti-arrow-up-right",
      desc: "One-way drop-offs or multi-day return journeys originating from Jamnagar to any town in Gujarat and neighboring states.",
      bullets: ["Covering Dwarka, Somnath, Gir & Kutch", "Toll charges and driver allowances included", "Free cancellation up to 24 hours prior"],
      image: "/service-outstation-rides.png"
    },
    {
      title: "Airport Transfers",
      icon: "ti-plane-departure",
      desc: "Reliable airport drop-offs and passenger pickup solutions from Jamnagar to regional airports.",
      bullets: ["Serving Jamnagar, Rajkot & Ahmedabad airports", "Driver waits with flight greeting board", "Punctual arrivals or fare refund assurance"],
      image: "/service-airport-transfers.png"
    },
    {
      title: "Corporate Delegations",
      icon: "ti-briefcase",
      desc: "Bespoke executive road travel for business summits, delegates, and monthly team travel contracts.",
      bullets: ["Consolidated monthly billing cycles", "WiFi on-board executive luxury SUVs", "Dedicated corporate helpline line"],
      image: "/service-corporate-delegations.png"
    },
    {
      title: "Wedding Protocols",
      icon: "ti-gift",
      desc: "Premium, spotless luxury fleets to transport brides, grooms, and esteemed guests in absolute comfort.",
      bullets: ["Decorated luxury sedans on request", "Coordinated dispatchers for large guest lists", "Uniformed polite chauffeurs"],
      image: "/service-wedding-protocols.png"
    },
    {
      title: "Heritage Tour Guides",
      icon: "ti-compass",
      desc: "Complete multi-day holiday itineraries led by experienced road chauffeurs who know Gujarat's culture.",
      bullets: ["Saurashtra and Rann of Kutch specials", "Curated stops for heritage landmarks", "Drivers double as local shopping/food guides"],
      image: "/service-heritage-tours.png"
    }
  ];

  const pricingTiers = [
    {
      tier: "Standard Sedan",
      base: "₹12/km",
      min: "250 Km/day",
      models: "Swift Dzire / Amaze",
      amenities: ["Climate AC", "Audio Aux", "Chilled Water Bottles", "Mobile Ports"]
    },
    {
      tier: "Premium SUV",
      base: "₹16/km",
      min: "250 Km/day",
      models: "Ertiga / XL6",
      amenities: ["Dual AC Zone", "Spacious Boot", "Premium Sound", "Chilled Water Bottles"]
    },
    {
      tier: "Luxury Executive",
      base: "₹22/km",
      min: "300 Km/day",
      models: "Innova Hycross / Crysta",
      amenities: ["Captain Seats", "VIP Comfort Suspension", "On-board WiFi", "Central AC & Mints"]
    }
  ];

  const steps = [
    { num: "01", title: "Select Journey Details", text: "Specify your pickup city, destination, travel time, and preferred cab tier." },
    { num: "02", title: "Review Fare Invoice", text: "Check your instantly itemized fare quote. Permits and driver allowances are included upfront." },
    { num: "03", title: "Confirm & Travel", text: "Pay securely. Receive driver details and dispatch confirmation alerts via WhatsApp." }
  ];

  const addOns = [
    { name: "Child Safety Seat", cost: "₹200 / ride", icon: "ti-baby-carriage" },
    { name: "Multiple Route Stops", cost: "₹150 / stop", icon: "ti-map-pins" },
    { name: "Late Night Operations (11 PM - 5 AM)", cost: "₹250 / night", icon: "ti-moon" },
    { name: "Additional Driver Allowance", cost: "₹400 / day", icon: "ti-user" }
  ];

  return (
    <main className="min-h-screen bg-bg pt-28 pb-12">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[50vh] flex flex-col items-center justify-center text-center px-5 py-20 bg-gradient-to-b from-bg-1 to-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#C9A96E_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-gold/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <span className="eyebrow">Services</span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-text leading-tight">
            Premium Transport <br />
            <span className="italic shimmer-text">Tailored for Every Need</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm md:text-base text-text-2 max-w-xl mx-auto leading-relaxed font-light">
            Based in Jamnagar, we provide premium airport transfers, multi-day heritage pilgrimages to Dwarka & Somnath, and corporate travel contracts with transparent rates.
          </p>
          <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-8" />
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 2. SERVICE CATEGORIES GRID */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card p-7 min-h-[360px] flex flex-col justify-between relative overflow-hidden group hover:border-gold/30"
            >
              {/* Background Image with Dark & Gold Gradients */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 brightness-[0.35] contrast-[0.9]"
                />
                {/* Overlay gradient to blend with luxury dark theme and gold accents */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-1/95 via-bg-1/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-tr from-gold/5 via-transparent to-transparent opacity-60 mix-blend-color-dodge" />
              </div>

              <div className="space-y-4 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-gold-dim border border-gold-line flex items-center justify-center text-gold">
                  <i className={`ti ${cat.icon} text-lg animate-float`}></i>
                </div>
                <h3 className="font-serif text-lg font-semibold text-text">{cat.title}</h3>
                <p className="font-sans text-xs text-text-2 leading-relaxed font-light">{cat.desc}</p>
                
                <ul className="space-y-2 pt-3 border-t border-gold-line/10">
                  {cat.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start text-[10px] text-text-2 font-medium">
                      <i className="ti ti-circle-check text-gold text-xs mr-2 mt-0.5 shrink-0"></i>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-gold-line/5 relative z-10">
                <Link
                  href="/booking"
                  className="font-sans text-xs font-bold text-gold hover:text-gold-light uppercase tracking-widest flex items-center space-x-1.5 transition-colors interactive-link"
                >
                  <span>Select Service</span>
                  <i className="ti ti-arrow-right"></i>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-12" />

      {/* 3. PROCESS TIMELINE */}
      <section className="py-24 bg-bg-1 border-t border-b border-gold-line/15">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Booking Flow</span>
            <h2 className="sec-h2">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="glass-card p-7 relative hover:border-gold/30"
              >
                <span className="font-mono text-3xl font-bold text-gold/30 block mb-4">
                  {step.num}
                </span>
                <h3 className="font-serif text-base font-semibold text-text mb-2">{step.title}</h3>
                <p className="font-sans text-xs text-text-3 leading-relaxed font-light">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRICING TABLE */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="eyebrow">Transparent Rates</span>
          <h2 className="sec-h2">Pricing Comparison</h2>
        </div>

        <div className="overflow-x-auto border border-gold-line/20 rounded-2xl glass-panel">
          <table className="w-full text-left font-sans text-xs border-collapse">
            <thead>
              <tr className="bg-bg-3/60 border-b border-gold-line/30">
                <th className="p-5 font-serif text-sm font-semibold text-text">Vehicle Class</th>
                <th className="p-5 font-serif text-sm font-semibold text-text text-center">Base Rate</th>
                <th className="p-5 font-serif text-sm font-semibold text-text text-center">Min Distance</th>
                <th className="p-5 font-serif text-sm font-semibold text-text">Sample Models</th>
                <th className="p-5 font-serif text-sm font-semibold text-text">Cabin Amenities</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-line/10">
              {pricingTiers.map((tier, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="p-5 font-semibold text-text">{tier.tier}</td>
                  <td className="p-5 text-center font-mono text-gold font-bold text-sm">{tier.base}</td>
                  <td className="p-5 text-center font-mono text-text-2">{tier.min}</td>
                  <td className="p-5 text-text-2 font-medium">{tier.models}</td>
                  <td className="p-5">
                    <div className="flex flex-wrap gap-1.5">
                      {tier.amenities.map((a, aIdx) => (
                        <span
                          key={aIdx}
                          className="bg-gold-dim border border-gold-line/60 px-2 py-0.5 rounded text-[9px] text-gold-light uppercase tracking-wider font-semibold"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-12" />

      {/* 5. ADD-ONS LIST */}
      <section className="py-24 bg-bg-1 border-t border-b border-gold-line/15">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Rate Options</span>
            <h2 className="sec-h2">Optional Ride Add-Ons</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((add, idx) => (
              <div
                key={idx}
                className="glass-card p-5.5 space-y-3 hover:border-gold/30"
              >
                <div className="w-8 h-8 rounded-lg bg-gold-dim border border-gold-line flex items-center justify-center text-gold">
                  <i className={`ti ${add.icon} text-base`}></i>
                </div>
                <div>
                  <h4 className="font-serif text-xs font-semibold text-text">{add.name}</h4>
                  <span className="font-mono text-xs font-bold text-gold block mt-1">{add.cost}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="bg-bg-2 border border-gold rounded-2xl p-8 md:p-14 text-center relative overflow-hidden space-y-6 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,169,110,0.07),transparent_60%)] pointer-events-none" />
          
          <div className="space-y-3">
            <span className="eyebrow">Experience the difference yourself</span>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-text">
              Looking for a custom business quote?
            </h3>
            <p className="font-sans text-xs sm:text-sm text-text-3 max-w-sm mx-auto leading-relaxed">
              If you require a specialized transport plan or corporate account billing rates, get in touch with our operations team directly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-gold hover:bg-gold-light text-bg font-sans font-bold text-xs uppercase tracking-widest px-7 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 shine-button"
            >
              Get Custom Quote
            </Link>
            <Link
              href="/booking"
              className="premium-btn-outline w-full sm:w-auto text-center"
            >
              Book Regular Ride
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
