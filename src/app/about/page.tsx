"use client";

import Link from "next/link";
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

export default function AboutPage() {
  const stats = [
    { label: "Founded", value: "2018" },
    { label: "Cities Covered", value: "12+" },
    { label: "Rides Completed", value: "50,000+" },
    { label: "Driver Partners", value: "500+" }
  ];

  const values = [
    {
      icon: "ti-shield-check",
      title: "Safety First",
      desc: "Police-verified, GPS-tracked, and absolute zero-compromise on passenger safety protocols."
    },
    {
      icon: "ti-receipt",
      title: "Honest Pricing",
      desc: "What you see is what you pay. No tricks, no sudden toll hikes or hidden fees at arrival."
    },
    {
      icon: "ti-map",
      title: "Local Heart",
      desc: "Every driver is from Gujarat. They know the roads, the heritage culture, and the best local chai stops."
    }
  ];

  const timeline = [
    { year: "2018", text: "Founded in Jamnagar with just 5 luxury cabs" },
    { year: "2019", text: "Expanded fleet and operations to Rajkot and Ahmedabad" },
    { year: "2020", text: "Launched 24/7 WhatsApp emergency bookings during COVID to assist stranded families" },
    { year: "2021", text: "Celebrated our 10,000 completed rides milestone" },
    { year: "2022", text: "Onboarded 50+ corporate clients for executive delegate transits" },
    { year: "2023", text: "Launched our premium Luxury Executive vehicle division" },
    { year: "2024", text: "Grew partner network to 500+ verified drivers across 12 Gujarat cities" },
    { year: "2026", text: "Recognized as Gujarat's most trusted premium road travel service" }
  ];

  const founders = [
    {
      initials: "RM",
      name: "Rajesh Mehta",
      role: "CEO & Co-Founder",
      bio: "Ex-logistics professional. Rajesh grew up watching pilgrims and international tourists struggle to find reliable, clean taxis in Dwarka, inspiring him to launch a premium regional alternative."
    },
    {
      initials: "KS",
      name: "Kavita Shah",
      role: "COO & Co-Founder",
      bio: "With over a decade of luxury hospitality experience, Kavita is obsessed with passenger comfort. She designed our signature 42-point driver etiquette and road safety training program."
    }
  ];

  const whyDrivers = [
    {
      icon: "ti-wallet",
      title: "Fair Earnings",
      desc: "We offer the highest industry payouts with prompt weekly clearances and zero commission tricks."
    },
    {
      icon: "ti-calendar",
      title: "Flexible Schedule",
      desc: "Driver partners choose their active regions, hours, and outstation multi-day availability."
    },
    {
      icon: "ti-headset",
      title: "Training & Support",
      desc: "Dedicated driver partner helpline, offline hospitality training and insurance cover."
    }
  ];

  const pressLogos = [
    "Gujarat Samachar",
    "Times of India (Gujarat)",
    "YourStory",
    "Startup Gujarat",
    "Economic Times",
    "Outlook Traveller"
  ];

  return (
    <main className="min-h-screen bg-bg pt-28 pb-12">
      
      {/* 1. HERO SECTION (60vh, centered text) */}
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center text-center px-5 py-20 bg-gradient-to-b from-bg-1 to-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#C9A96E_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-gold/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <span className="eyebrow">Our Story</span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-text leading-tight">
            Born in Gujarat. <br />
            <span className="italic shimmer-text">Built for Travelers.</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm md:text-base text-text-2 max-w-xl mx-auto leading-relaxed font-light">
            Started in Jamnagar in 2018, Rajwadi Cab was built by a local team who knew every highway bypass, but saw that no operator served travelers with genuine care, clean cabins, and transparent upfront fares.
          </p>

          {/* Subtle decorative horizontal gold line */}
          <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-8" />
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 2. OUR MISSION & STATS */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Mission statement left */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl text-text leading-snug border-l-2 border-gold pl-6">
              &ldquo;We don&apos;t just drive you places. We make sure you arrive feeling like you were taken care of.&rdquo;
            </h2>
            <div className="font-sans text-xs sm:text-sm text-text-2 leading-relaxed space-y-4 font-light">
              <p>
                From our very first trip, our goal was simple: to treat our clients like guests in our own home. In Gujarat, hospitality is in our blood. We believe road travel shouldn&apos;t be a stressful negotiation; it should be a quiet, comfortable experience where you can focus on the destination ahead.
              </p>
              <p>
                By training our drivers in hospitality protocols and paying them above-market rates, we ensure they arrive smiling, keep their vehicles pristine, and navigate Gujarat&apos;s roads with absolute safety.
              </p>
            </div>
          </div>

          {/* Stats blocks right (Glassmorphic) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-card p-6.5 text-center shadow-lg hover:border-gold/30"
              >
                <div className="font-mono text-xl sm:text-2xl font-bold text-gold mb-1">
                  {stat.value}
                </div>
                <div className="font-sans text-[10px] text-text-3 font-semibold uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-12" />

      {/* 3. OUR VALUES */}
      <section className="py-24 bg-bg-1 border-t border-b border-gold-line/15">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Core Standards</span>
            <h2 className="sec-h2">What Guides Us</h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {values.map((v, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-card p-7.5 relative border-t-2 border-t-gold border-r border-b border-l border-gold-line/10"
              >
                <div className="w-10 h-10 rounded-xl bg-gold-dim border border-gold-line flex items-center justify-center text-gold mb-5">
                  <i className={`ti ${v.icon} text-lg animate-float`}></i>
                </div>
                <h3 className="font-serif text-lg font-semibold text-text mb-2">{v.title}</h3>
                <p className="font-sans text-xs text-text-3 leading-relaxed font-light">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. TIMELINE / JOURNEY SECTION */}
      <section className="py-24 max-w-[900px] mx-auto px-5">
        <div className="text-center max-w-xl mx-auto mb-20">
          <span className="eyebrow">Milestones</span>
          <h2 className="sec-h2">Our Journey</h2>
        </div>

        <div className="relative border-l border-gold-line/30 ml-4 sm:ml-6 space-y-12">
          {timeline.map((item, idx) => (
            <div key={idx} className="relative pl-8 sm:pl-12 group">
              {/* Year badge circle */}
              <div className="absolute -left-[13px] top-0.5 w-6 h-6 rounded-full bg-bg-2 border-2 border-gold flex items-center justify-center font-mono text-[9px] font-bold text-gold group-hover:bg-gold group-hover:text-bg transition-colors shadow">
                {idx + 1}
              </div>
              
              <div className="transition-transform duration-300 group-hover:translate-x-1">
                <span className="font-mono text-base font-bold text-gold block mb-1">
                  {item.year}
                </span>
                <p className="font-sans text-xs sm:text-sm text-text-2 leading-relaxed font-light">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-12" />

      {/* 5. MEET THE FOUNDERS */}
      <section className="py-24 bg-bg-1 border-t border-b border-gold-line/15">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Leadership</span>
            <h2 className="sec-h2">Meet The Founders</h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {founders.map((f, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-card p-7 flex flex-col sm:flex-row items-start space-y-5 sm:space-y-0 sm:space-x-6"
              >
                {/* Avatar circle */}
                <div className="w-14 h-14 rounded-full bg-gold-dim border border-gold flex items-center justify-center font-serif text-lg font-bold text-gold shrink-0">
                  {f.initials}
                </div>
                
                <div className="space-y-2.5">
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-text">{f.name}</h4>
                    <span className="font-sans text-[10px] text-text-3 font-semibold uppercase tracking-widest block">{f.role}</span>
                  </div>
                  <p className="font-sans text-xs text-text-2 leading-relaxed font-light">
                    {f.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. WHY DRIVERS LOVE US */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="eyebrow">Our Partners</span>
          <h2 className="sec-h2">Drivers Are Partners, Not Just Resources</h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {whyDrivers.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card p-6.5 space-y-4 hover:border-gold/30"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-dim border border-gold-line flex items-center justify-center text-gold">
                <i className={`ti ${item.icon} text-lg animate-float`}></i>
              </div>
              <h4 className="font-serif text-base font-semibold text-text">{item.title}</h4>
              <p className="font-sans text-xs text-text-3 leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 7. MEDIA / PRESS MENTIONS */}
      <section className="py-16 bg-bg-1 border-t border-b border-gold-line/15">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10 text-center">
          <span className="eyebrow mb-8 block">As Seen In</span>
          
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 text-text-3 text-xs uppercase tracking-widest font-semibold font-sans">
            {pressLogos.map((logo, idx) => (
              <span
                key={idx}
                className="hover:text-text-2 transition-colors cursor-default select-none border border-gold-line/20 px-4 py-2 rounded bg-bg-2/30"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA BANNER */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="bg-bg-2 border border-gold rounded-2xl p-8 md:p-14 text-center relative overflow-hidden space-y-6 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,169,110,0.07),transparent_60%)] pointer-events-none" />
          
          <div className="space-y-3">
            <span className="eyebrow">Experience the difference yourself</span>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-text">
              Ready to travel like royalty?
            </h3>
            <p className="font-sans text-xs sm:text-sm text-text-3 max-w-sm mx-auto leading-relaxed">
              Plan your route across Gujarat now. Book in under 2 minutes with instant confirmation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/booking"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-gold hover:bg-gold-light text-bg font-sans font-bold text-xs uppercase tracking-widest px-7 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 shine-button"
            >
              Book Your First Ride
            </Link>
            <Link
              href="/services"
              className="premium-btn-outline w-full sm:w-auto text-center"
            >
              Explore Our Fleet
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
