"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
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

export default function HomePage() {
  const router = useRouter();

  // Booking Card State
  const [tripType, setTripType] = useState("one-way");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [vehicle, setVehicle] = useState("sedan");

  // Contact Form State
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // FAQ Accordion state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    // Set tomorrow as default booking date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const dd = String(tomorrow.getDate()).padStart(2, "0");
    setDate(`${yyyy}-${mm}-${dd}`);
    setTime("10:00");
  }, []);

  const handleHeroBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickup) return;
    router.push(
      `/booking?from=${encodeURIComponent(pickup)}&to=${encodeURIComponent(drop)}&type=${tripType}&date=${date}&time=${time}&vehicle=${vehicle}`
    );
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactName("");
      setContactPhone("");
      setContactMsg("");
    }, 500);
  };

  const routes = [
    { from: "Jamnagar", to: "Dwarka", dist: "117 km", time: "2h 15m", price: "₹1,299" },
    { from: "Jamnagar", to: "Somnath", dist: "187 km", time: "3h 30m", price: "₹1,899" },
    { from: "Jamnagar", to: "Sasan Gir", dist: "180 km", time: "3h 15m", price: "₹1,799" },
    { from: "Jamnagar", to: "Rajkot", dist: "90 km", time: "1h 45m", price: "₹999" },
    { from: "Jamnagar", to: "Ahmedabad", dist: "310 km", time: "5h 15m", price: "₹2,999" },
    { from: "Jamnagar", to: "Statue of Unity", dist: "410 km", time: "7h 30m", price: "₹3,999" }
  ];

  const fleet = [
    {
      id: "sedan",
      badge: "Economy",
      name: "Sedan Swift",
      desc: "Perfect for single business errands, local shopping or small family transits.",
      models: "Swift Dzire / Amaze",
      rate: "₹11/km",
      features: ["4 Seats", "Climate Control AC", "Mobile Charging Ports"],
      image: "/standard-sedan-white.png"
    },
    {
      id: "suv",
      badge: "Best Value",
      name: "SUV Ertiga",
      desc: "Robust performance and comfortable road seating for sightseeing groups.",
      models: "Ertiga / XL6",
      rate: "₹13/km",
      features: ["6 Seats", "Dual Zone AC", "Extended Luggage Space"],
      image: "/premium-suv-white.png"
    },
    {
      id: "luxury",
      badge: "Premium SUV",
      name: "Premium SUV Innova",
      desc: "Royal protocol travel. Plush leather seats, silent cabin, and professional hospitality.",
      models: "Innova Crysta / Hycross",
      rate: "₹20/km",
      features: ["7 Seats", "WiFi Onboard", "VIP Captain Recliners"],
      image: "/luxury-executive-white.png"
    }
  ];

  const destinations = [
    { name: "Dwarka Temple", category: "Spiritual", dist: "117 km", time: "2.5h", image: "/dwarka-temple.png", span: true },
    { name: "Gir National Park", category: "Wildlife", dist: "180 km", time: "3.5h", image: "/gir-national-park.png", span: false },
    { name: "Statue of Unity", category: "Landmark", dist: "200 km", time: "3.8h", image: "/statue-of-unity.png", span: false },
    { name: "Somnath Temple", category: "Spiritual", dist: "187 km", time: "3.5h", image: "/somnath-temple.png", span: false },
    { name: "Rann of Kutch", category: "Desert", dist: "340 km", time: "5.5h", image: "/rann-of-kutch.png", span: false }
  ];

  const whyUs = [
    { title: "Verified Drivers", desc: "Every chauffeur undergoes rigorous local police checks and behavior training.", icon: "ti-shield-check" },
    { title: "Zero Hidden Charges", desc: "Our flat rates cover toll taxes, permits, and driver allowance upfront.", icon: "ti-receipt" },
    { title: "24/7 Live Support", desc: "Dedicated dispatch desk and SOS helpline available day and night.", icon: "ti-headset" },
    { title: "Local Road Expertise", desc: "Drivers know the safest shortcuts, construction zones, and chai spots.", icon: "ti-map" },
    { title: "Advance Scheduling", desc: "Confirm booking 30 days ahead with flexible cancellation parameters.", icon: "ti-calendar-check" },
    { title: "Corporate Packages", desc: "Consolidated monthly billing and dedicated account coordinators.", icon: "ti-briefcase" }
  ];

  const testimonials = [
    {
      stars: 5,
      quote: "The car was spotless, and the driver Rajesh Mehta arrived 10 minutes early. He knew exactly where the best highway rest stops were.",
      author: "Priya Sharma",
      loc: "Ahmedabad",
      src: "Google Verified"
    },
    {
      stars: 5,
      quote: "We book Rajwadi for all our guest transfers. Their Innova Hycross is always pristine. Invoices are clean and auto-dispatched.",
      author: "Amit Kumar",
      loc: "Mumbai Corporate",
      src: "Trustpilot"
    },
    {
      stars: 5,
      quote: "Excellent English-speaking driver, felt very safe traveling to Gir and Somnath. Transparent pricing with no hidden toll tricks.",
      author: "James Wilson",
      loc: "UK Tourist",
      src: "App Review"
    }
  ];

  const faqs = [
    { q: "How does the booking process work?", a: "Enter pickup, drop, and dates. Select vehicle and pay via cash or card. Get immediate driver info via WhatsApp." },
    { q: "Are state toll taxes included in the fare?", a: "Yes. All state road permits, tolls, parking charges, and driver allowances are included in the fare estimate." },
    { q: "What is your cancellation policy?", a: "Free cancellation is available up to 24 hours prior to scheduled pickup. Cancel directly on the app or via WhatsApp support." },
    { q: "Do you operate 24/7 across Gujarat?", a: "Yes, our reservation system and dispatcher helpline are operational 24 hours a day, 365 days a year." },
    { q: "How are driver credentials verified?", a: "Every driver must pass a background check and have clean police records. We check documents annually." }
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden bg-bg">

      {/* 1. HERO SECTION (100vh, split layout on desktop) */}
      <section className="relative min-h-[calc(100vh-64px)] lg:h-[calc(100vh-64px)] flex items-center justify-center pt-24 pb-20 px-5 md:px-10 overflow-hidden radial-glow-hero">
        <div className="max-w-[1160px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">

          {/* Left Side Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-7 text-left"
          >
            {/* Badge pill */}
            <div className="inline-flex items-center space-x-2.5 bg-gold-dim border border-gold-line px-4 py-2 rounded-full">
              <span className="pulsing-dot shrink-0"></span>
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gold-light">
                Gujarat&apos;s No.1 Premium Cab
              </span>
            </div>

            {/* Title H1 */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-[76px] font-semibold tracking-tight text-text leading-[1.08] lg:max-w-xl">
              Premium Taxis <br />
              From <span className="italic shimmer-text">Jamnagar</span>
            </h1>

            {/* Body copy */}
            <p className="font-sans text-sm sm:text-base text-text-2 max-w-lg leading-relaxed font-light">
              Jamnagar&apos;s leading chauffeur service for outstation travel, temple tours, and local transits. Experience Gujarat like royalty in clean, premium white vehicles.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={() => {
                  const el = document.getElementById("hero-booking-card");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto premium-btn-primary flex items-center justify-center space-x-2 shine-button shadow-lg shadow-gold/10"
              >
                <i className="ti ti-map-pin text-sm"></i>
                <span>Book Your Ride</span>
              </button>
              <a
                href="#fleet"
                className="w-full sm:w-auto premium-btn-outline flex items-center justify-center space-x-2"
              >
                <i className="ti ti-car text-sm"></i>
                <span>Explore Fleet</span>
              </a>
            </div>

            {/* Stats Bar */}
            <div className="border-t border-gold-line/30 pt-7.5 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { val: "10K+", label: "Happy Riders" },
                { val: "500+", label: "Verified Cabs" },
                { val: "4.9★", label: "Avg Rating" },
                { val: "24/7", label: "Live Support" },
              ].map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-mono text-xl font-bold text-gold">{stat.val}</div>
                  <div className="font-sans text-[9px] text-text-2 font-semibold uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Quick Booking Card (Glassmorphic) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            id="hero-booking-card"
            className="lg:col-span-5 glass-panel p-6.5 sm:p-8 relative overflow-hidden shadow-2xl"
          >
            {/* Ambient decorative glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gold/8 rounded-full filter blur-3xl pointer-events-none" />

            {/* Title row */}
            <div className="flex items-start space-x-3.5 mb-6 pb-4 border-b border-gold-line/20">
              <div className="w-10 h-10 rounded-xl bg-gold-dim border border-gold-line flex items-center justify-center text-gold shrink-0">
                <i className="ti ti-car text-lg animate-float"></i>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-text">Quick Booking</h3>
                <p className="font-sans text-[10px] text-text-3 font-light mt-0.5">Instant confirmation · No hidden charges</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleHeroBookingSubmit} className="space-y-4">
              {/* Trip type toggle */}
              <div className="grid grid-cols-3 bg-bg-3 p-1 rounded-lg border border-gold-line/10">
                {[
                  { id: "one-way", label: "One Way" },
                  { id: "round-trip", label: "Round Trip" },
                  { id: "hourly", label: "Hourly" },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setTripType(type.id)}
                    className={`py-1.5 px-2 rounded-md text-[11px] font-sans font-medium transition-all ${tripType === type.id
                      ? "bg-gold text-bg shadow-md font-semibold"
                      : "text-text-2 hover:text-text"
                      }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              {/* Pickup field */}
              <div className="relative">
                <input
                  type="text"
                  required
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Pickup Location"
                  className="w-full bg-bg/40 border border-white/5 focus:border-gold rounded-lg py-2.5 pl-9 pr-4 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                />
                <i className="ti ti-current-location absolute left-3 top-3 text-gold text-sm"></i>
              </div>

              {/* Drop field */}
              <div className="relative">
                <input
                  type="text"
                  required
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  placeholder="Drop Location"
                  className="w-full bg-bg/40 border border-white/5 focus:border-gold rounded-lg py-2.5 pl-9 pr-4 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                />
                <i className="ti ti-map-pin absolute left-3 top-3 text-gold text-sm"></i>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-bg/40 border border-white/5 focus:border-gold rounded-lg py-2.5 pl-9 pr-3 text-xs text-text font-sans focus:outline-none transition-colors"
                  />
                  <i className="ti ti-calendar absolute left-3 top-3 text-gold text-sm"></i>
                </div>
                <div className="relative">
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-bg/40 border border-white/5 focus:border-gold rounded-lg py-2.5 pl-9 pr-3 text-xs text-text font-sans focus:outline-none transition-colors"
                  />
                  <i className="ti ti-clock absolute left-3 top-3 text-gold text-sm"></i>
                </div>
              </div>

              {/* Vehicle Type Dropdown */}
              <div className="relative">
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="w-full bg-bg/40 border border-white/5 focus:border-gold rounded-lg py-2.5 pl-9 pr-10 text-xs text-text font-sans focus:outline-none transition-colors appearance-none [&>option]:bg-bg-3"
                >
                  <option value="sedan">Sedan Swift (₹11/km)</option>
                  <option value="suv">SUV Ertiga (₹13/km)</option>
                  <option value="luxury">Premium SUV Innova (₹20/km)</option>
                  <option value="tempo-traveller">Tempo Traveller (₹28/km)</option>
                  <option value="urbania">Force Urbania (₹35/km)</option>
                  <option value="minibus">Luxury Minibus (₹45/km)</option>
                  <option value="bus-56">Premium Bus 56-Seat (₹55/km)</option>
                </select>
                <i className="ti ti-car absolute left-3 top-3 text-gold text-sm"></i>
                <i className="ti ti-chevron-down absolute right-3 top-3 text-text-3 pointer-events-none text-xs"></i>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-gold hover:bg-gold-light text-bg font-sans font-bold py-3 rounded-lg flex items-center justify-center space-x-2 transition-all hover:scale-[1.01] text-xs uppercase tracking-wider cursor-pointer"
              >
                <span>Get Instant Quote</span>
                <i className="ti ti-arrow-right text-sm"></i>
              </button>

              {/* Trust badges row */}
              <div className="flex items-center justify-center space-x-5 pt-3.5 text-[10px] text-text-3 font-sans font-semibold border-t border-gold-line/10">
                <div className="flex items-center space-x-1 hover:text-text-2 transition-colors">
                  <i className="ti ti-shield-check text-gold"></i>
                  <span>Secure Booking</span>
                </div>
                <div className="flex items-center space-x-1 hover:text-text-2 transition-colors">
                  <i className="ti ti-receipt text-gold"></i>
                  <span>No Hidden Fees</span>
                </div>
                <div className="flex items-center space-x-1 hover:text-text-2 transition-colors">
                  <i className="ti ti-brand-whatsapp text-gold"></i>
                  <span>WhatsApp Confirm</span>
                </div>
              </div>

            </form>
          </motion.div>

        </div>
      </section>

      {/* 2. TRUST MARQUEE BAR */}
      <section className="bg-bg-1 border-t border-b border-gold-line/20 py-5 overflow-hidden">
        <div className="marquee-container w-full select-none">
          <div className="marquee-content flex items-center space-x-12 shrink-0">
            {Array(3)
              .fill([
                { icon: "ti-shield-check", text: "Police-Verified Drivers" },
                { icon: "ti-receipt", text: "Zero Hidden Charges" },
                { icon: "ti-headset", text: "24/7 Live Support" },
                { icon: "ti-star-filled", text: "4.9 Rating · 2,800+ Reviews" },
                { icon: "ti-map", text: "Pan-Gujarat Coverage" },
                { icon: "ti-brand-whatsapp", text: "WhatsApp Booking" },
                { icon: "ti-calendar-check", text: "Advance Scheduling" },
                { icon: "ti-briefcase", text: "Corporate Packages Available" }
              ])
              .flat()
              .map((item, idx) => (
                <div key={idx} className="flex items-center space-x-2.5 shrink-0 font-sans text-xs text-text-2 hover:text-gold transition-colors duration-200">
                  <i className={`ti ${item.icon} text-gold text-base`}></i>
                  <span>{item.text}</span>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 3. ROUTES SECTION */}
      <section id="routes" className="py-24 sm:py-32 bg-bg-1">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">

          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Flat Rate Trips</span>
            <h2 className="sec-h2">Popular Regional Routes</h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {routes.map((route, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-card p-6 flex items-center justify-between border border-gold-line/10 hover:border-gold/40 hover:bg-bg-3"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-9 h-9 rounded-lg bg-gold-dim border border-gold-line flex items-center justify-center text-gold shrink-0">
                    <i className="ti ti-map-pin text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-serif text-[15px] font-semibold text-text flex items-center">
                      <span>{route.from}</span>
                      <i className="ti ti-arrow-narrow-right text-gold text-sm mx-1.5 mt-0.5"></i>
                      <span>{route.to}</span>
                    </h4>
                    <div className="font-sans text-[10px] text-text-3 font-semibold mt-1">
                      {route.dist} · {route.time}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono text-sm font-bold text-gold block">{route.price}</span>
                  <Link
                    href={`/booking?from=${route.from}&to=${route.to}`}
                    className="font-sans text-[9px] font-bold text-text-3 hover:text-gold uppercase tracking-wider block mt-1 transition-colors interactive-link"
                  >
                    Book Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 4. FLEET SECTION */}
      <section id="fleet" className="py-24 sm:py-32 bg-bg">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">

          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Luxury Garages</span>
            <h2 className="sec-h2">Meticulously Maintained Fleet</h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {fleet.map((car) => (
              <motion.div
                key={car.id}
                variants={itemVariants}
                className="glass-card flex flex-col justify-between"
              >
                <div>
                  {/* Real Image Area */}
                  <div className="h-[180px] relative w-full overflow-hidden bg-bg-3 border-b border-gold-line/10">
                    <Image
                      src={car.image}
                      alt={car.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 hover:scale-110"
                    />
                    <span className="absolute top-4 right-4 z-10 font-mono text-[9px] font-bold text-gold bg-bg-2/90 border border-gold-line/50 px-2 py-0.5 rounded uppercase tracking-wider">
                      {car.badge}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-4">
                    <div>
                      <span className="font-sans text-[9px] text-text-3 font-semibold uppercase tracking-widest block">
                        Category: {car.badge}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-text mt-1">
                        {car.name}
                      </h3>
                      <span className="font-sans text-[11px] text-text-3 font-medium block mt-0.5">{car.models}</span>
                    </div>

                    <p className="font-sans text-[12px] text-text-2 leading-relaxed font-light">
                      {car.desc}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-gold-line/10">
                      {car.features.map((f, fIdx) => (
                        <div key={fIdx} className="flex items-center text-[10px] text-text-2 font-medium">
                          <i className="ti ti-circle-check text-gold text-xs mr-2 shrink-0"></i>
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer price & book */}
                <div className="p-6 pt-0 border-t border-gold-line/5 mt-auto flex items-center justify-between">
                  <div>
                    <span className="font-sans text-[9px] text-text-3 block uppercase tracking-wider">Rate</span>
                    <span className="font-mono text-base font-bold text-gold">{car.rate}</span>
                  </div>
                  <Link
                    href={`/booking?vehicle=${car.id}`}
                    className="premium-btn-primary !py-2.5 !px-5 !text-[11px] uppercase tracking-wider shine-button shadow-lg shadow-gold/10"
                  >
                    Book Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Centered Explore Fleet Button */}
          <div className="flex justify-center mt-12">
            <Link
              href="/fleet"
              className="premium-btn-outline !py-3 !px-8 text-xs uppercase tracking-wider flex items-center gap-2 group hover:border-gold hover:text-gold transition-colors"
            >
              <span>Explore Fleet</span>
              <i className="ti ti-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </div>

        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 5. DESTINATIONS SECTION */}
      <section className="py-24 sm:py-32 bg-bg-1">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">

          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Heritage Hubs</span>
            <h2 className="sec-h2">Gujarat Destinations</h2>
          </div>

          {/* Asymmetric Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {destinations.map((dest, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`glass-card p-7 min-h-[220px] flex flex-col justify-between relative overflow-hidden group ${dest.span ? "lg:col-span-2 lg:row-span-2 lg:min-h-[460px] justify-center space-y-6" : ""
                  }`}
              >
                {/* Background Image with Dark & Gold Gradients */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes={dest.span ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"}
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 brightness-40 contrast-[0.95]"
                  />
                  {/* Overlay gradient to blend with luxury dark theme and gold accents */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-1/95 via-bg-1/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-gold/5 via-transparent to-transparent opacity-60 mix-blend-color-dodge" />
                </div>

                <div className="space-y-4 relative z-10">
                  <span className="font-sans text-[9px] font-bold text-gold bg-gold-dim border border-gold-line/60 px-3 py-1 rounded uppercase tracking-widest w-fit block">
                    {dest.category}
                  </span>

                  <h3 className={`font-serif font-semibold text-text ${dest.span ? "text-3xl sm:text-4.5xl leading-tight" : "text-xl"
                    }`}>
                    {dest.name}
                  </h3>

                  <div className="font-sans text-xs text-text-2 font-semibold flex items-center space-x-4 pt-1">
                    <span className="flex items-center space-x-1.5">
                      <i className="ti ti-road text-gold"></i>
                      <span>{dest.dist}</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <i className="ti ti-clock text-gold"></i>
                      <span>{dest.time}</span>
                    </span>
                  </div>
                </div>

                <div className="relative z-10 pt-6 mt-auto">
                  <Link
                    href={`/booking?to=${dest.name}`}
                    className="font-sans text-xs font-bold text-gold hover:text-gold-light uppercase tracking-widest flex items-center space-x-1 transition-colors interactive-link"
                  >
                    <span>Request Route Booking</span>
                    <i className="ti ti-arrow-right"></i>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 6. WHY US SECTION */}
      <section className="py-24 sm:py-32 bg-bg">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">

          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Excellence Rules</span>
            <h2 className="sec-h2">Why Choose Rajwadi</h2>
          </div>

          {/* Border-Joined Grid (borders between cells, no gaps) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gold-line/10 bg-bg-2"
          >
            {whyUs.map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-8.5 border-r border-b border-gold-line/10 hover:bg-bg-3/80 relative transition-all duration-300 group"
              >
                {/* Hover top border reveal gold */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-transparent group-hover:bg-gold transition-colors duration-300" />

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="w-10 h-10 rounded-xl bg-gold-dim border border-gold-line flex items-center justify-center text-gold">
                      <i className={`ti ${item.icon} text-lg`}></i>
                    </div>
                    <span className="font-mono text-xs font-semibold text-gold-line group-hover:text-gold transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <h4 className="font-serif text-base font-semibold text-text group-hover:text-gold transition-colors">
                    {item.title}
                  </h4>
                  <p className="font-sans text-xs text-text-3 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 7. TESTIMONIALS SECTION */}
      <section className="py-24 sm:py-32 bg-bg-1">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-center">
            {/* Rating row left */}
            <div className="lg:col-span-5 flex flex-col space-y-2.5 text-left">
              <span className="eyebrow">Guest Ledger</span>
              <div className="flex items-end space-x-4">
                <span className="font-serif text-6xl font-bold text-text leading-none">4.9</span>
                <div className="space-y-1">
                  <div className="flex text-gold text-sm space-x-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <i key={s} className="ti ti-star-filled"></i>
                    ))}
                  </div>
                  <span className="font-sans text-[10px] text-text-3 font-semibold uppercase tracking-widest block">
                    2,847 verified reviews
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 font-sans text-xs sm:text-sm text-text-2 leading-relaxed font-light">
              We benchmark our chauffeur standards against global hospitality guidelines. Every review is tracked by our operations panel to incentivize excellence.
            </div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-card p-7 border border-gold-line/10 hover:border-gold-line/45 flex flex-col justify-between bg-bg-2"
              >
                <div className="space-y-4">
                  <div className="flex text-gold text-xs space-x-0.5">
                    {Array(t.stars)
                      .fill(0)
                      .map((_, sIdx) => (
                        <i key={sIdx} className="ti ti-star-filled"></i>
                      ))}
                  </div>
                  <p className="font-serif text-[14px] text-text italic leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-gold-line/10 pt-4.5 mt-6">
                  <div className="flex items-center space-x-3.5">
                    <div className="w-8.5 h-8.5 rounded-full bg-gold-dim border border-gold-line flex items-center justify-center font-serif text-xs font-bold text-gold uppercase">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-serif text-xs font-semibold text-text">{t.author}</h4>
                      <span className="font-sans text-[9px] text-text-3 font-medium uppercase tracking-widest block">{t.loc}</span>
                    </div>
                  </div>
                  <span className="font-sans text-[8px] text-text-3 font-semibold uppercase tracking-wider bg-gold-dim px-2 py-0.5 rounded border border-gold-line/40">
                    {t.src}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 8. FAQ SECTION */}
      <section className="py-24 sm:py-32 max-w-[680px] mx-auto px-5">
        <div className="text-center mb-16">
          <span className="eyebrow">Clear Statements</span>
          <h2 className="sec-h2">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4.5">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-bg-2 border border-gold-line/20 rounded-xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left font-sans text-xs sm:text-sm font-semibold text-text hover:text-gold transition-colors focus:outline-none"
              >
                <span>{faq.q}</span>
                <i className={`ti ti-chevron-down text-lg transition-transform duration-300 ${activeFaq === idx ? "rotate-180 text-gold" : "text-text-3"
                  }`}></i>
              </button>
              <AnimatePresence initial={false}>
                {activeFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-bg-3/40 border-t border-gold-line/5 text-text-2 text-xs sm:text-sm leading-relaxed p-5 pt-3.5 font-sans font-light"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 9. CONTACT SECTION */}
      <section className="py-24 sm:py-32 bg-bg-1">
        <div className="max-w-[1160px] mx-auto px-5 md:px-10">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

            {/* Left side: contact method cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="eyebrow">Quick Dispatch</span>
                <h3 className="font-serif text-3xl font-semibold text-text">Get in touch now</h3>
                <p className="font-sans text-xs text-text-3 leading-relaxed">
                  Call our 24/7 control room or message us directly on WhatsApp for immediate allocations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: "ti-phone", title: "Phone Line", val: "+91 78745 67111", label: "24/7 Support" },
                  { icon: "ti-brand-whatsapp", title: "WhatsApp Support", val: "+91 78745 67111", label: "Message Dispatcher" },
                  { icon: "ti-mail", title: "Email support", val: "support@rajwadicab.com", label: "General Queries" },
                  { icon: "ti-building", title: "Central Desk", val: "Kuber Building, opposite Joggers Park Road, Park Colony, Jamnagar, Gujarat 361002", label: "Heritage Office" },
                ].map((c, idx) => (
                  <div key={idx} className="glass-card p-5 space-y-3.5">
                    <div className="w-8 h-8 rounded-lg bg-gold-dim border border-gold-line flex items-center justify-center text-gold">
                      <i className={`ti ${c.icon} text-base`}></i>
                    </div>
                    <div>
                      <span className="font-sans text-[9px] text-text-3 font-semibold uppercase tracking-wider block">{c.title}</span>
                      <span className="font-mono text-xs font-semibold text-text block mt-1 select-all">{c.val}</span>
                      <span className="font-sans text-[8px] text-gold uppercase tracking-wider font-semibold block mt-0.5">{c.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: contact form */}
            <div className="lg:col-span-7 bg-bg-2 border border-gold-line/30 rounded-2xl p-6.5 sm:p-8">
              <h4 className="font-serif text-xl font-semibold text-text mb-2">Send Enquiry</h4>
              <p className="font-sans text-xs text-text-3 mb-6 leading-relaxed">Have a query? Drop us a line. We reply within 15 minutes.</p>

              {contactSubmitted ? (
                <div className="bg-gold-dim border border-gold/30 rounded-xl p-6 text-center space-y-3 font-sans">
                  <i className="ti ti-check text-gold text-2xl"></i>
                  <h4 className="font-serif text-base font-semibold text-text">Message Dispatched</h4>
                  <p className="text-xs text-text-2">We have sent your proposal enquiry to the active dispatcher loop.</p>
                  <button onClick={() => setContactSubmitted(false)} className="premium-btn-outline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4.5 font-sans text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Full Name</label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g. Rajesh Mehta"
                        className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4.5 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="e.g. +91 78745 67111"
                        className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4.5 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Message Details</label>
                    <textarea
                      rows={5}
                      required
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Write your travel dates, preferred vehicle class, and itinerary stops..."
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4.5 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="premium-btn-primary w-full text-center shine-button text-xs uppercase tracking-widest shadow-lg shadow-gold/10"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
