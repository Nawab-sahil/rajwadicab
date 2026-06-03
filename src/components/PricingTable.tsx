"use client";

import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function PricingTable() {
  const steps = [
    {
      num: "01",
      title: "Choose Location",
      desc: "Pick your origin and destination cities, airports, or local hotel landmarks."
    },
    {
      num: "02",
      title: "Select Vehicle",
      desc: "Sedan, SUV, Luxury Executive, or Coach based on passenger and luggage needs."
    },
    {
      num: "03",
      title: "Confirm & Pay",
      desc: "Instant upfront pricing with secure digital pay options and email confirmations."
    },
    {
      num: "04",
      title: "Relax & Travel",
      desc: "Our elite, background-verified driver handles navigation while you sit back."
    }
  ];

  const pricingRows = [
    {
      vehicle: "Sedan Premium",
      hourly: "₹899/hour",
      sample: "Dwarka → Somnath",
      samplePrice: "₹2,499",
      sampleInfo: "(187 km, ~3.5h)"
    },
    {
      vehicle: "SUV Comfort",
      hourly: "₹1,299/hour",
      sample: "Ahmedabad → Statue of Unity",
      samplePrice: "₹3,299",
      sampleInfo: "(220 km, ~4h)"
    },
    {
      vehicle: "Luxury Executive",
      hourly: "₹1,799/hour",
      sample: "Premium City Tour",
      samplePrice: "₹4,999",
      sampleInfo: "(Half-day package, 6h)"
    },
    {
      vehicle: "Group Coach",
      hourly: "Custom Quote",
      sample: "Group Outstation",
      samplePrice: "Starting ₹8,999",
      sampleInfo: "(12-15 seater capacity)"
    }
  ];

  const trustNotes = [
    "No peak surge pricing guarantee",
    "Toll charges fully included in quotes",
    "Transparent waiting rate: ₹5 per minute",
    "Free cancellations within 5 minutes of booking",
    "All state taxes and service charges included"
  ];

  return (
    <section id="booking-pricing" className="py-24 bg-navy-dark border-t border-stone relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Steps & Text */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-gold text-xs font-bold uppercase tracking-widest font-mono">
                Booking Flow
              </span>
              <h2 className="font-sora text-3.5xl sm:text-4.5xl font-extrabold text-charcoal tracking-tight">
                Ready to Book Your Journey?
              </h2>
              <p className="font-inter text-charcoal/70 text-sm sm:text-base leading-relaxed font-normal">
                Our booking process is simple and entirely transparent. Enter details, select your vehicle class, and you are ready. No negotiations, no hidden fees.
              </p>
            </div>

            {/* Step List */}
            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div
                  key={step.num}
                  className="flex items-start space-x-4 bg-navy border border-stone hover:border-gold/30 hover:shadow-[0_8px_24px_rgba(212,165,116,0.06)] p-4 rounded-xl transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center font-sora font-extrabold text-gold text-sm shrink-0 group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                    {step.num}
                  </div>
                  <div>
                    <h4 className="font-sora font-bold text-[15px] sm:text-base text-charcoal group-hover:text-gold transition-colors">
                      {step.title}
                    </h4>
                    <p className="font-inter text-xs sm:text-sm text-charcoal/60 mt-0.5 leading-normal">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-2">
              <a
                href="#booking"
                className="shine-button inline-flex bg-gold hover:bg-gold-dark text-white font-inter font-bold px-8 py-4 rounded-xl transition-all shadow-[0_8px_24px_rgba(212,165,116,0.2)] hover:shadow-[0_12px_32px_rgba(212,165,116,0.35)] hover:-translate-y-0.5 active:translate-y-0 items-center space-x-2 cursor-pointer text-sm"
              >
                <span>Book Your First Ride</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Right Column - Table & Notes */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-navy rounded-2xl shadow-xl border border-stone overflow-hidden">
              <div className="bg-navy-light p-4.5 border-b border-stone flex items-center justify-between">
                <h3 className="font-sora text-xs font-bold text-white uppercase tracking-widest">
                  Transparent Pricing Structure
                </h3>
                <span className="text-[10px] text-gold font-mono uppercase tracking-wider font-extrabold">All-Inclusive</span>
              </div>
              
              {/* Table wrapper for horizontal scroll on mobile */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-stone bg-navy-dark text-[10px] font-extrabold text-charcoal/45 uppercase tracking-wider">
                      <th className="p-4.5 pl-6">Vehicle</th>
                      <th className="p-4.5">Hourly Rate</th>
                      <th className="p-4.5 pr-6">Sample Outstation Journey</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone font-inter text-sm text-charcoal">
                    {pricingRows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-navy-light/40 transition-colors duration-250 group">
                        <td className="p-4.5 pl-6 font-semibold font-sora text-charcoal group-hover:text-gold transition-colors">
                          {row.vehicle}
                        </td>
                        <td className="p-4.5 font-mono font-bold text-charcoal/80">
                          {row.hourly}
                        </td>
                        <td className="p-4.5 pr-6">
                          <div className="flex flex-col">
                            <span className="font-semibold text-charcoal/90">
                              {row.sample}:{" "}
                              <span className="text-gold font-sora font-extrabold ml-1">
                                {row.samplePrice}
                              </span>
                            </span>
                            <span className="text-[11px] text-charcoal/45 font-mono mt-0.5">
                              {row.sampleInfo}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2.5 pl-2">
              {trustNotes.map((note, idx) => (
                <div key={idx} className="flex items-center text-xs font-bold text-charcoal/70">
                  <div className="w-5.5 h-5.5 rounded-full bg-success/15 border border-success/25 flex items-center justify-center mr-3 shrink-0">
                    <Check className="h-3.5 w-3.5 text-success" />
                  </div>
                  <span>{note}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
