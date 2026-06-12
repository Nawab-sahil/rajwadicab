"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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

export default function TourPackagesPage() {
  // Custom Tour Builder Form State
  const [startCity, setStartCity] = useState("Jamnagar");
  const [destinationsSelected, setDestinationsSelected] = useState<string[]>([]);
  const [days, setDays] = useState("3");
  const [guests, setGuests] = useState("2");
  const [vehicle, setVehicle] = useState("sedan");
  const [customSubmitted, setCustomSubmitted] = useState(false);

  // Sample Day-by-Day Accordion State
  const [activeDay, setActiveDay] = useState<number | null>(0);

  const packages = [
    {
      title: "Udaipur Royal Escapade",
      duration: "3 Days / 2 Nights",
      image: "/udaipur_palace.png",
      desc: "Cross the border into Rajasthan to experience the breathtaking City of Lakes. Includes luxury sightseeing at Lake Pichola and Sajjangarh Monsoon Palace.",
      capacity: "Up to 7 Guests",
      price: "₹16,999"
    },
    {
      title: "Mumbai Skyline & Heritage",
      duration: "4 Days / 3 Nights",
      image: "/mumbai_gateway.png",
      desc: "Premium transit to the financial capital. Experience the Gateway of India, Marine Drive sunsets, Bandra-Worli Sea Link, and luxury shopping hubs.",
      capacity: "Up to 7 Guests",
      price: "₹21,999"
    },
    {
      title: "Goa Beachfront Retreat",
      duration: "6 Days / 5 Nights",
      image: "/goa_beach.png",
      desc: "An epic road cruise from Gujarat to the beaches of Goa. Relax under the palms of Calangute, explore old Portuguese churches, and cruise on luxury yachts.",
      capacity: "Up to 6 Guests",
      price: "₹29,999"
    },
    {
      title: "Saurashtra Circuit Tour",
      duration: "4 Days / 3 Nights",
      image: "/dwarka-temple.png",
      desc: "Our signature regional package. Covering Dwarka temple protocols, Bet Dwarka, Somnath temple, and local coastal sights.",
      capacity: "Up to 7 Guests",
      price: "₹14,999"
    },
    {
      title: "Gir Safari Escape",
      duration: "3 Days / 2 Nights",
      image: "/gir-national-park.png",
      desc: "Travel into the deep forests of Sasan Gir. Includes transfers to safari entry gates, Devalia park, and nearby Junagadh forts.",
      capacity: "Up to 6 Guests",
      price: "₹11,499"
    },
    {
      title: "Statue of Unity Express",
      duration: "2 Days / 1 Night",
      image: "/statue-of-unity.png",
      desc: "Fast, comfortable transit to the world's tallest statue. Includes laser show transfers, gallery visits, and return drop-off.",
      capacity: "Up to 7 Guests",
      price: "₹8,999"
    },
    {
      title: "White Desert of Kutch Rann",
      duration: "5 Days / 4 Nights",
      image: "/rann-of-kutch.png",
      desc: "Immersive desert experience. White Rann sunset, Kala Dungar peaks, Bhuj palace shopping, and local Kutch artisan stops.",
      capacity: "Up to 7 Guests",
      price: "₹19,499"
    },
    {
      title: "Ahmedabad Heritage Loop",
      duration: "2 Days / 1 Night",
      image: "/service-heritage-tours.png",
      desc: "Explore India's first UNESCO World Heritage City. Covers Sabarmati Ashram, Adalaj Stepwell, Sidi Saiyyed Mosque, and the heritage old city.",
      capacity: "Up to 7 Guests",
      price: "₹6,999"
    },
    {
      title: "Diu Island Coastal Escape",
      duration: "3 Days / 2 Nights",
      image: "/diu_island.png",
      desc: "Scenic coastal retreat to Diu. Relax on Nagoa Beach, explore the historic Portuguese Diu Fort, and enjoy premium seaside hospitality.",
      capacity: "Up to 6 Guests",
      price: "₹12,499"
    }
  ];

  const saurashtraItinerary = [
    { day: "Day 1", title: "Arrival & Dwarka Rituals", detail: "Pickup from Jamnagar or Rajkot. Direct transit to Dwarka. Evening visit to Dwarkadhish temple and Gomti Ghat protocol arati." },
    { day: "Day 2", title: "Bet Dwarka & Rukmini Temple", detail: "Morning travel to Bet Dwarka island via ferry. Visit Nageshwar Jyotirlinga, Gopi Talav, and the historic Rukmini temple." },
    { day: "Day 3", title: "Somnath Transfer via Porbandar", detail: "Check out and drive to Somnath. En-route stop at Porbandar (Kirti Mandir, Gandhiji's birthplace). Evening Somnath Temple light and sound show." },
    { day: "Day 4", title: "Junagadh Sights & Return Drop", detail: "Morning visit to Somnath beach. Drive back via Junagadh (Uparkot Fort, Mahabat Maqbara). Return drop to Rajkot or Jamnagar airport." }
  ];

  const destinationsList = ["Dwarka", "Somnath", "Gir Safari", "Statue of Unity", "Rann of Kutch", "Ahmedabad", "Diu", "Udaipur", "Goa", "Mumbai"];

  const toggleDestination = (dest: string) => {
    if (destinationsSelected.includes(dest)) {
      setDestinationsSelected(destinationsSelected.filter(d => d !== dest));
    } else {
      setDestinationsSelected([...destinationsSelected, dest]);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomSubmitted(true);
    setTimeout(() => {
      setDestinationsSelected([]);
      setDays("3");
      setGuests("2");
    }, 4000);
  };

  return (
    <main className="min-h-screen bg-bg pt-28 pb-12">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[50vh] flex flex-col items-center justify-center text-center px-5 py-20 bg-gradient-to-b from-bg-1 to-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#C9A96E_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-gold/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <span className="eyebrow">Tour Packages</span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-text leading-tight">
            Discover Gujarat <br />
            <span className="italic shimmer-text">With Chauffeur Guides</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm md:text-base text-text-2 max-w-xl mx-auto leading-relaxed font-light">
            Skip the stress of route-planning. Our all-inclusive tour packages cover verified cabs, drivers, tolls, and flexible stop itineraries.
          </p>
          <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-8" />
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-6" />

      {/* 2. FEATURED PACKAGES */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card p-6.5 min-h-[380px] flex flex-col justify-between relative overflow-hidden group hover:border-gold/30"
            >
              {/* Background Image with Dark & Gold Gradients */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 brightness-[0.32] contrast-[0.9]"
                />
                {/* Overlay gradient to blend with luxury dark theme and gold accents */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-1/95 via-bg-1/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-tr from-gold/5 via-transparent to-transparent opacity-60 mix-blend-color-dodge" />
              </div>

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] font-bold text-gold bg-gold-dim border border-gold-line/60 px-2 py-0.5 rounded uppercase tracking-wider">
                    {pkg.duration}
                  </span>
                </div>
                
                <h3 className="font-serif text-lg font-semibold text-text">{pkg.title}</h3>
                <p className="font-sans text-xs text-text-2 leading-relaxed font-light">{pkg.desc}</p>
                <div className="font-sans text-[10px] text-text-2 font-semibold flex items-center space-x-1">
                  <i className="ti ti-users text-gold text-sm mr-1"></i>
                  <span>Capacity: {pkg.capacity}</span>
                </div>
              </div>

              <div className="pt-5.5 mt-6 border-t border-gold-line/10 flex items-center justify-between relative z-10">
                <div>
                  <span className="font-sans text-[8px] text-text-2 block uppercase tracking-wider">Price Starts</span>
                  <span className="font-mono text-base font-bold text-gold">{pkg.price}</span>
                </div>
                <Link
                  href={`/booking?package=${encodeURIComponent(pkg.title)}`}
                  className="premium-btn-primary !py-2 !px-4 !text-[11px] uppercase tracking-wider shine-button shadow-lg shadow-gold/10"
                >
                  Book Package
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-12" />

      {/* 3. SAMPLE TOUR ITINERARY WALKTHROUGH */}
      <section className="py-24 bg-bg-1 border-t border-b border-gold-line/15">
        <div className="max-w-[800px] mx-auto px-5">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="eyebrow">Itinerary Blueprint</span>
            <h2 className="sec-h2">Saurashtra Circuit Itinerary</h2>
          </div>

          <div className="space-y-4">
            {saurashtraItinerary.map((item, idx) => (
              <div
                key={idx}
                className="bg-bg-2 border border-gold-line/20 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setActiveDay(activeDay === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-sans text-xs sm:text-sm font-semibold text-text hover:text-gold transition-colors focus:outline-none"
                >
                  <div className="flex items-center space-x-4">
                    <span className="font-mono text-xs font-bold text-gold bg-gold-dim border border-gold-line/60 px-2 py-0.5 rounded uppercase tracking-wider">
                      {item.day}
                    </span>
                    <span>{item.title}</span>
                  </div>
                  <i className={`ti ti-chevron-down text-lg transition-transform duration-300 ${
                    activeDay === idx ? "rotate-180 text-gold" : "text-text-3"
                  }`}></i>
                </button>
                <AnimatePresence initial={false}>
                  {activeDay === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="bg-bg-3/40 border-t border-gold-line/5 text-text-2 text-xs sm:text-sm leading-relaxed p-5 pt-3.5 font-sans font-light"
                    >
                      {item.detail}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INCLUSIONS & EXCLUSIONS */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Inclusions */}
          <div className="glass-panel p-8 space-y-5">
            <h3 className="font-serif text-xl font-semibold text-text flex items-center">
              <i className="ti ti-circle-check text-gold text-lg mr-2 shrink-0"></i>
              <span>Package Inclusions</span>
            </h3>
            <ul className="space-y-3 font-sans text-xs text-text-2 font-light">
              {[
                "Spotless AC Vehicle (Sedan or SUV) for all itinerary transits.",
                "Professional chauffeur (inclusive of driver allowances and night halts).",
                "All toll road taxes, state border permits, and parking slips.",
                "Flexible stops along the route for scenic view photography or lunch.",
                "Flight/train arrival delay wait times covered without penalty fees."
              ].map((inc, idx) => (
                <li key={idx} className="flex items-start">
                  <i className="ti ti-check text-gold text-sm mr-2.5 mt-0.5"></i>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Exclusions */}
          <div className="glass-panel p-8 space-y-5">
            <h3 className="font-serif text-xl font-semibold text-text flex items-center">
              <i className="ti ti-circle-x text-danger text-lg mr-2 shrink-0"></i>
              <span>Package Exclusions</span>
            </h3>
            <ul className="space-y-3 font-sans text-xs text-text-2 font-light">
              {[
                "Personal meals, dining bills, hotel room stays and guide tipping.",
                "Entry ticket fee tickets for temples, monuments, sanctuaries or safari rides.",
                "Special custom detour routes beyond pre-allocated package borders.",
                "Airport parking tickets past 1 hour of scheduled arrival flights.",
                "Emergency medical costs or travel delays insurance coverage."
              ].map((exc, idx) => (
                <li key={idx} className="flex items-start">
                  <i className="ti ti-x text-danger text-sm mr-2.5 mt-0.5"></i>
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="height-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent max-w-[1160px] mx-auto my-12" />

      {/* 5. CUSTOM TOUR BUILDER FORM */}
      <section className="py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="eyebrow">Bespoke Travel</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-text leading-tight">
              Design Your Own <br />
              <span className="italic text-gold">Gujarat Itinerary</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-text-3 leading-relaxed font-light">
              Don&apos;t want to follow our pre-packaged loops? Check the places you wish to visit, tell us how many days you have, and our regional planners will send you a tailored route proposal with competitive pricing.
            </p>
          </div>

          <div className="lg:col-span-7 bg-bg-2 border border-gold-line/30 rounded-2xl p-6.5 sm:p-8">
            {customSubmitted ? (
              <div className="bg-gold-dim border border-gold/30 rounded-xl p-8 text-center space-y-4 font-sans">
                <i className="ti ti-check text-gold text-2xl"></i>
                <h4 className="font-serif text-lg font-semibold text-text">Proposal Sent</h4>
                <p className="text-xs text-text-2 max-w-xs mx-auto leading-relaxed">
                  We have received your custom stops list. Our operations route manager will message you with a tailored itinerary and quotation within 30 minutes.
                </p>
                <button onClick={() => setCustomSubmitted(false)} className="premium-btn-outline">Build another route</button>
              </div>
            ) : (
              <form onSubmit={handleCustomSubmit} className="space-y-5 font-sans text-xs">
                
                {/* Pickup City */}
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Departure City</label>
                  <select
                    value={startCity}
                    onChange={(e) => setStartCity(e.target.value)}
                    className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4 text-xs text-text font-sans focus:outline-none appearance-none [&>option]:bg-bg-3"
                  >
                    <option value="Jamnagar">Jamnagar</option>
                    <option value="Ahmedabad">Ahmedabad</option>
                    <option value="Rajkot">Rajkot</option>
                    <option value="Vadodara">Vadodara</option>
                  </select>
                </div>

                {/* Destinations checklist */}
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2.5">Stops to Include</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {destinationsList.map((dest) => {
                      const isSelected = destinationsSelected.includes(dest);
                      return (
                        <button
                          key={dest}
                          type="button"
                          onClick={() => toggleDestination(dest)}
                          className={`py-2 px-1 rounded-lg border text-[11px] font-medium transition-all ${
                            isSelected
                              ? "bg-gold-dim border-gold text-gold"
                              : "bg-bg-3 border-gold-line/10 text-text-2 hover:text-text hover:border-gold-line/30"
                          }`}
                        >
                          {dest}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Days, Guests & Vehicle Grid */}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Days</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={14}
                      value={days}
                      onChange={(e) => setDays(e.target.value)}
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4 text-xs text-text font-sans focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Guests</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={7}
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4 text-xs text-text font-sans focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-text-2 font-medium block mb-2">Vehicle Class</label>
                    <select
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-3 text-xs text-text font-sans focus:outline-none appearance-none [&>option]:bg-bg-3"
                    >
                      <option value="sedan">Sedan</option>
                      <option value="suv">SUV</option>
                      <option value="luxury">Luxury Innova</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="premium-btn-primary w-full text-center shine-button text-xs uppercase tracking-widest shadow-lg shadow-gold/10"
                >
                  Send Route Proposal Request
                </button>

              </form>
            )}
          </div>

        </div>
      </section>

    </main>
  );
}
