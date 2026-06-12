"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

export default function ContactPage() {
  // Query Form State
  const [queryName, setQueryName] = useState("");
  const [queryPhone, setQueryPhone] = useState("");
  const [queryMsg, setQueryMsg] = useState("");
  const [querySubmitted, setQuerySubmitted] = useState(false);

  // Review Feedback State
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const contactChannels = [
    {
      icon: "ti-phone",
      title: "Chauffeur Dispatch Central",
      val: "+91 78745 67111",
      desc: "For immediate cab requests, airport pick-ups, or driver location status.",
      actionLabel: "Call Dispatch Desk"
    },
    {
      icon: "ti-brand-whatsapp",
      title: "WhatsApp Dispatcher",
      val: "+91 78745 67111",
      desc: "For digital invoicing, driver documentation, or quick booking quotes.",
      actionLabel: "Message Dispatcher"
    },
    {
      icon: "ti-mail",
      title: "Corporate Proposal Desk",
      val: "support@rajwadicab.com",
      desc: "For consolidated corporate billing contracts or multi-car wedding bookings.",
      actionLabel: "Email Support Desk"
    },
    {
      icon: "ti-building",
      title: "Central Administrative Desk",
      val: "Kuber Building, opposite Joggers Park Road, Park Colony, Jamnagar, Gujarat 361002",
      desc: "For face-to-face partner queries or administrative team applications.",
      actionLabel: "Get Office Location"
    }
  ];

  const sidebarFaqs = [
    { q: "How soon do I get driver details?", a: "Driver name, phone number, and vehicle registration number are dispatched 2 hours before scheduled pickup time via WhatsApp and SMS." },
    { q: "Can I edit itinerary route mid-ride?", a: "Yes, you can modify stops by speaking to our dispatcher desk or notifying the driver, subject to distance adjustments." },
    { q: "What if my flight gets delayed?", a: "We monitor flight arrival schedules at Rajkot and Ahmedabad. Driver wait times for flight delays are covered free of charge." }
  ];

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuerySubmitted(true);
    setTimeout(() => {
      setQueryName("");
      setQueryPhone("");
      setQueryMsg("");
    }, 4000);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackText("");
      setRating(5);
    }, 4000);
  };

  return (
    <main className="min-h-screen bg-bg pt-28 pb-12">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[50vh] flex flex-col items-center justify-center text-center px-5 py-20 bg-gradient-to-b from-bg-1 to-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#C9A96E_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-gold/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <span className="eyebrow">Contact Desk</span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-text leading-tight">
            Connect With Us <br />
            <span className="italic shimmer-text">24/7 Dispatch Central</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm md:text-base text-text-2 max-w-xl mx-auto leading-relaxed font-light">
            Need an immediate cab allocation, an invoice audit, or a customized wedding travel plan? Our dispatchers are available day and night.
          </p>
          <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-8" />
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 2. 2x2 CONTACT CHANNELS */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {contactChannels.map((c, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card p-7.5 hover:border-gold/30 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-gold-dim border border-gold-line flex items-center justify-center text-gold">
                  <i className={`ti ${c.icon} text-lg animate-float`}></i>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-text">{c.title}</h3>
                  <span className="font-mono text-base font-bold text-gold block mt-1.5 select-all">{c.val}</span>
                </div>
                <p className="font-sans text-xs text-text-3 leading-relaxed font-light">{c.desc}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-gold-line/5">
                <span className="font-sans text-xs font-bold text-gold hover:text-gold-light uppercase tracking-widest flex items-center space-x-1.5 transition-colors interactive-link cursor-pointer">
                  <span>{c.actionLabel}</span>
                  <i className="ti ti-arrow-right"></i>
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-12" />

      {/* 3. 2-COLUMN FORM & ACCORDION HELPERS */}
      <section className="py-24 bg-bg-1 border-t border-b border-gold-line/15">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-7 bg-bg-2 border border-gold-line/30 rounded-2xl p-6.5 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-text mb-2">Send Urgent Inquiry</h3>
              <p className="font-sans text-xs text-text-3 mb-6 leading-relaxed">Fill out the details below. Our dispatcher will call you within 15 minutes.</p>

              {querySubmitted ? (
                <div className="bg-gold-dim border border-gold/30 rounded-xl p-8 text-center space-y-4 font-sans">
                  <i className="ti ti-check text-gold text-2xl animate-pulse"></i>
                  <h4 className="font-serif text-lg font-semibold text-text">Inquiry Dispatched</h4>
                  <p className="text-xs text-text-2 max-w-xs mx-auto leading-relaxed">
                    Your request has been routed to the active shift commander. We will follow up via phone call.
                  </p>
                  <button onClick={() => setQuerySubmitted(false)} className="premium-btn-outline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleQuerySubmit} className="space-y-4.5 font-sans text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Full Name</label>
                      <input
                        type="text"
                        required
                        value={queryName}
                        onChange={(e) => setQueryName(e.target.value)}
                        placeholder="e.g. Rajesh Mehta"
                        className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4.5 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={queryPhone}
                        onChange={(e) => setQueryPhone(e.target.value)}
                        placeholder="e.g. +91 78745 67111"
                        className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4.5 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Query Details</label>
                    <textarea
                      rows={5}
                      required
                      value={queryMsg}
                      onChange={(e) => setQueryMsg(e.target.value)}
                      placeholder="Write your travel dates, preferred vehicle class, and itinerary stops..."
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4.5 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="premium-btn-primary w-full text-center shine-button text-xs uppercase tracking-widest shadow-lg shadow-gold/10"
                  >
                    Dispatch Inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Mini FAQ */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-1">
                <span className="eyebrow">Helpful Answers</span>
                <h4 className="font-serif text-lg font-semibold text-text">Immediate Operations FAQ</h4>
              </div>

              <div className="space-y-4">
                {sidebarFaqs.map((faq, idx) => (
                  <div key={idx} className="bg-bg-2/60 border border-gold-line/10 rounded-xl p-5 space-y-2">
                    <h5 className="font-sans text-xs font-semibold text-text">{faq.q}</h5>
                    <p className="font-sans text-[11px] text-text-3 leading-relaxed font-light">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. OFFICE LOCATION (Google Map grayscaled) */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="eyebrow">Central Station</span>
          <h2 className="sec-h2">Visit Our Central Office</h2>
        </div>

        <div className="border border-gold-line/20 rounded-2xl overflow-hidden glass-panel h-[400px] relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117961.56499878297!2d70.00769399726563!3d22.470438100000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39571542f5555555%3A0xf6575191de03f8f1!2sJamnagar%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1716100000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(1.15)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location Map"
          ></iframe>
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 5. FEEDBACK SYSTEM WITH CLICKABLE STARS */}
      <section className="py-24 max-w-[650px] mx-auto px-5">
        <div className="bg-bg-2 border border-gold-line/30 rounded-2xl p-6.5 sm:p-8 text-center space-y-6">
          <div className="space-y-1">
            <span className="eyebrow">Guest Opinion</span>
            <h3 className="font-serif text-2xl font-semibold text-text">Rate Your Last Ride</h3>
            <p className="font-sans text-xs text-text-3 max-w-sm mx-auto leading-relaxed">
              Every review directly impacts chauffeur performance payouts. Tell us how we did.
            </p>
          </div>

          {feedbackSubmitted ? (
            <div className="bg-gold-dim border border-gold/30 rounded-xl p-6 text-center space-y-3 font-sans">
              <i className="ti ti-heart text-gold text-2xl animate-pulse"></i>
              <h4 className="font-serif text-base font-semibold text-text">Thank You!</h4>
              <p className="text-xs text-text-2">We have logged your star review into our active dispatch panel.</p>
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              
              {/* Star selector */}
              <div className="flex items-center justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="text-2xl text-gold focus:outline-none transition-transform active:scale-95 duration-100 cursor-pointer"
                  >
                    <i className={`ti ${
                      (hoverRating !== null ? star <= hoverRating : star <= rating)
                        ? "ti-star-filled"
                        : "ti-star"
                    }`}></i>
                  </button>
                ))}
              </div>

              {/* Feedback comment input */}
              <div>
                <textarea
                  rows={4}
                  required
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Tell us about the driver's behavior, car cleanliness, and route navigation..."
                  className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4.5 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="premium-btn-primary w-full text-center shine-button text-xs uppercase tracking-widest shadow-lg shadow-gold/10"
              >
                Submit Star Review
              </button>
            </form>
          )}
        </div>
      </section>

    </main>
  );
}
