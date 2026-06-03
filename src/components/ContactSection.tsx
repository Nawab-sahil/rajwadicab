"use client";

import { useState } from "react";
import { Phone, Mail, MessageSquare, ShieldCheck, Lock, Star, Play, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [focusInput, setFocusInput] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  const contactMethods = [
    {
      Icon: Phone,
      label: "Phone Support",
      value: "+91 78745 67111",
      sub: "Available 24/7 for urgent bookings",
      href: "tel:+917874567111"
    },
    {
      Icon: Mail,
      label: "Email Support",
      value: "support@rajwadicab.com",
      sub: "Response within 1 hour guaranteed",
      href: "mailto:support@rajwadicab.com"
    },
    {
      Icon: MessageSquare,
      label: "Chat Support",
      value: "Start Live Chat",
      sub: "Replies in 2-3 minutes average",
      href: "#"
    }
  ];

  const trustBadges = [
    { Icon: Lock, label: "Secure Payments", desc: "PCI-DSS Compliant Gateways" },
    { Icon: Star, label: "Verified Drivers", desc: "Background & Police Vetted" },
    { Icon: ShieldCheck, label: "Certified Insurance", desc: "Passenger & Baggage Protection" }
  ];

  return (
    <section id="contact" className="py-24 bg-cream border-t border-stone/50 relative overflow-hidden">
      {/* Subtle backdrop glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 ambient-glow-gold rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 pb-16">
          
          {/* Column 1: Contact Methods */}
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="text-gold text-xs font-bold uppercase tracking-widest font-mono">
                Support Desk
              </span>
              <h3 className="font-sora text-3xl font-extrabold text-charcoal tracking-tight">
                Get in Touch
              </h3>
            </div>
            <p className="font-inter text-charcoal/70 text-sm leading-relaxed font-normal">
              Have questions, feedback, or custom trip specifications? Connect with our team 24/7.
            </p>
            
            <div className="space-y-4">
              {contactMethods.map((method, idx) => {
                const Icon = method.Icon;
                return (
                  <a
                    key={idx}
                    href={method.href}
                    className="flex items-start space-x-4.5 p-4.5 bg-white rounded-2xl border border-transparent hover:border-gold/30 hover:bg-gradient-to-br hover:from-white hover:to-cream transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_28px_rgba(212,165,116,0.08)] group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white group-hover:shadow-[0_4px_12px_rgba(212,165,116,0.3)] transition-all duration-300 shrink-0">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <div>
                      <h4 className="font-sora font-extrabold text-[10px] text-charcoal/45 group-hover:text-gold transition-colors uppercase tracking-widest">
                        {method.label}
                      </h4>
                      <p className="font-sora font-extrabold text-base text-charcoal mt-1 group-hover:text-navy transition-colors">
                        {method.value}
                      </p>
                      <p className="font-inter text-xs text-charcoal/65 mt-0.5 leading-normal">
                        {method.sub}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Newsletter Sign-up */}
          <div className="space-y-6 lg:border-x lg:border-stone/60 lg:px-10">
            <div className="space-y-3">
              <span className="text-gold text-xs font-bold uppercase tracking-widest font-mono">
                Newsletter
              </span>
              <h3 className="font-sora text-3xl font-extrabold text-charcoal tracking-tight">
                Stay Updated
              </h3>
            </div>
            <p className="font-inter text-charcoal/70 text-sm leading-relaxed font-normal">
              Get exclusive offers, custom travel itineraries, route tips, and local updates across Gujarat.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-success/8 border border-success/30 rounded-2xl p-6 text-center space-y-3 shadow-md"
              >
                <div className="w-11 h-11 rounded-full bg-success/15 flex items-center justify-center text-success mx-auto">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="font-sora font-extrabold text-charcoal text-base">Subscription Successful</h4>
                <p className="font-inter text-xs text-charcoal/60 leading-relaxed font-medium">
                  Thank you! You are now subscribed to Rajwadi Cab travel updates. Keep an eye on your inbox.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusInput(true)}
                    onBlur={() => setFocusInput(false)}
                    placeholder="Enter your email address"
                    className={`w-full text-sm text-charcoal bg-white px-4.5 py-3.5 rounded-xl border transition-all duration-300 placeholder-charcoal/30 font-medium ${
                      focusInput ? "border-gold ring-1 ring-gold" : "border-stone/85"
                    }`}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="shine-button w-full bg-gold hover:bg-gold-dark text-white font-sora font-extrabold py-3.5 rounded-xl transition-all shadow-[0_6px_15px_rgba(212,165,116,0.2)] hover:shadow-[0_10px_24px_rgba(212,165,116,0.35)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-xs uppercase tracking-widest"
                >
                  Subscribe
                </button>
                <p className="font-inter text-[11px] text-charcoal/50 flex items-center font-semibold">
                  <Check className="h-4 w-4 text-success mr-2 shrink-0" />
                  No spam guarantee. Unsubscribe at any time.
                </p>
              </form>
            )}
          </div>

          {/* Column 3: App Download */}
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="text-gold text-xs font-bold uppercase tracking-widest font-mono">
                Booking App
              </span>
              <h3 className="font-sora text-3xl font-extrabold text-charcoal tracking-tight">
                Download App
              </h3>
            </div>
            <p className="font-inter text-charcoal/70 text-sm leading-relaxed font-normal">
              Unlock faster premium bookings, live trip GPS tracking, emergency SOS support, and exclusive app discounts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2.5">
              {/* App Store Badge */}
              <a
                href="#"
                className="flex items-center space-x-3 bg-charcoal hover:bg-navy border border-white/10 rounded-2xl p-4 text-white transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-md group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 fill-current text-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.57 2.95-1.39" />
                  </svg>
                </div>
                <div className="text-left font-inter">
                  <p className="text-[9px] text-white/50 uppercase font-black tracking-wider leading-tight">App Store</p>
                  <p className="text-xs font-bold tracking-wide">Download</p>
                </div>
              </a>

              {/* Google Play Badge */}
              <a
                href="#"
                className="flex items-center space-x-3 bg-charcoal hover:bg-navy border border-white/10 rounded-2xl p-4 text-white transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-md group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Play className="w-5 h-5 text-white fill-current" />
                </div>
                <div className="text-left font-inter">
                  <p className="text-[9px] text-white/50 uppercase font-black tracking-wider leading-tight">Google Play</p>
                  <p className="text-xs font-bold tracking-wide">Get It On</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section: Trust Badges */}
        <div className="border-t border-stone/85 pt-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {trustBadges.map((badge, idx) => {
              const Icon = badge.Icon;
              return (
                <div
                  key={idx}
                  className="flex items-center space-x-4 bg-white p-5 rounded-2xl border border-stone shadow-[0_4px_16px_rgba(0,0,0,0.01)] hover:border-gold/30 hover:shadow-[0_10px_24px_rgba(212,165,116,0.05)] transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-gold shrink-0">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h4 className="font-sora font-extrabold text-charcoal text-sm leading-tight">
                      {badge.label}
                    </h4>
                    <p className="font-inter text-xs text-charcoal/60 mt-1 font-medium">
                      {badge.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
