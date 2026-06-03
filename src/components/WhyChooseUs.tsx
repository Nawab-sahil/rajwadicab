"use client";

import Image from "next/image";
import { Shield, Sparkles, Receipt, Map, CheckCircle2, Award, Heart, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const stats = [
    { Icon: ShieldCheck, title: "100% Safe Rides", desc: "SOS Alert & Vetted Drivers" },
    { Icon: Award, title: "Gujarat's Best", desc: "Top Rated Luxury Fleet" },
    { Icon: Heart, title: "10,000+ Happy Clients", desc: "99.8% Perfect Reviews" }
  ];

  const blocks = [
    {
      id: "safety",
      icon: Shield,
      headline: "Your Safety is Our Ultimate Priority",
      description: "Our fleet is meticulously inspected, tracked, and vetted to ensure peace of mind on every mile of your Gujarat journey.",
      features: [
        "GPS Real-time Route Tracking",
        "Emergency SOS Safety Alert Systems",
        "Strictly Background Verified Drivers",
        "24/7 Real-time Support Desk Monitoring"
      ],
      image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "comfort",
      icon: Sparkles,
      headline: "Premium Comfort & Luxury Cabins",
      description: "Step into clean, climate-controlled cabins configured with executive-class amenities so you travel in absolute luxury.",
      features: [
        "Pristine Hand-sanitized Interiors",
        "Climate Control & High-speed WiFi",
        "Hand-stitched Premium Leather Seating",
        "Dedicated Fast-charging Mobile Ports"
      ],
      image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "pricing",
      icon: Receipt,
      headline: "Transparent Flat-rate Pricing",
      description: "Enjoy upfront pricing with complete toll, tax, and driver allowance breakdowns. No hidden costs, no surprise surge fees.",
      features: [
        "No Hidden Taxes or Surge Fees",
        "Upfront Guaranteed Price Quotes",
        "Flexible Fixed & Hourly Standard Rates",
        "Comprehensive Toll Breakdown Included"
      ],
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "expertise",
      icon: Map,
      headline: "We Know Every Single Road in Gujarat",
      description: "Our drivers are local travel guides who know history, peak traffic times, shortcut routes, and local culinary gems.",
      features: [
        "1000+ Local Routes Fully Optimized",
        "Drivers Double as Expert Travel Guides",
        "Tailored Cultural Recommendations",
        "Smart Traffic Routing Optimization"
      ],
      image: "https://images.unsplash.com/photo-1524850011238-e3d235c7d4c9?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-navy-dark border-t border-stone overflow-hidden relative">
      {/* Background ambient glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 ambient-glow-gold rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-navy/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-gold text-xs font-bold uppercase tracking-widest font-mono bg-gold/10 px-3 py-1.5 rounded-lg border border-gold/15">
            Our Standards
          </span>
          <h2 className="font-sora text-3.5xl sm:text-4.5xl font-extrabold text-charcoal tracking-tight">
            Why Discerning Travelers Choose Us
          </h2>
          <p className="font-inter text-charcoal/70 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            We merge standard point-to-point transportation with premium hospitality to treat you like royalty.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {stats.map((stat, idx) => {
            const Icon = stat.Icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 15 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx}
                className="flex items-center space-x-4 bg-navy border border-stone p-5.5 rounded-2xl shadow-xl"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shrink-0">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-sora font-extrabold text-charcoal text-base">
                    {stat.title}
                  </h4>
                  <p className="font-inter text-xs text-charcoal/60 mt-0.5 font-medium">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Staggered Alternating List */}
        <div className="space-y-28">
          {blocks.map((block, idx) => {
            const Icon = block.icon;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={block.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Text Content */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-white shadow-md">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <h3 className="font-sora text-2.5xl sm:text-3.5xl font-extrabold text-charcoal tracking-tight leading-tight">
                    {block.headline}
                  </h3>
                  <p className="font-inter text-sm sm:text-base text-charcoal/70 leading-relaxed font-normal">
                    {block.description}
                  </p>
                  
                  {/* Feature Bullets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    {block.features.map((feature, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-start text-charcoal/80 text-sm font-semibold font-inter"
                      >
                        <div className="w-5 h-5 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center mr-2.5 shrink-0 mt-0.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Staggered Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative aspect-square w-full max-w-[450px] mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-navy group"
                  >
                    <Image
                      src={block.image}
                      alt={block.headline}
                      fill
                      sizes="(max-width: 768px) 100vw, 450px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-navy/30 to-transparent pointer-events-none" />
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
