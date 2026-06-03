"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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

export default function BookingPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-bg pt-28 pb-12 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-sans text-xs text-text-3 uppercase tracking-wider">Loading Booking Desk...</p>
        </div>
      </main>
    }>
      <BookingContent />
    </Suspense>
  );
}

function BookingContent() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [tripType, setTripType] = useState("one-way");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [specialRequests, setSpecialRequests] = useState("");

  const [selectedVehicle, setSelectedVehicle] = useState("sedan");
  
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [coupon, setCoupon] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("arrival");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [isBooked, setIsBooked] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const vehicles = [
    {
      id: "sedan",
      name: "Standard Sedan",
      desc: "Swift Dzire/Amaze",
      rate: 12,
      features: ["AC", "Charging Ports", "4 Seats"],
      svg: (
        <svg viewBox="0 0 88 44" fill="none" className="w-16 h-8" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 30h72M12 30l6-12h36l8 12" stroke="#C9A96E" strokeWidth="2" strokeLinecap="round"/>
          <path d="M18 18h4l2-6h20l4 6h4" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="22" cy="32" r="5" stroke="#C9A96E" strokeWidth="2"/>
          <circle cx="66" cy="32" r="5" stroke="#C9A96E" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: "suv",
      name: "Premium SUV",
      desc: "Ertiga/XL6",
      rate: 16,
      features: ["AC", "Charging Ports", "6 Seats", "Best Value"],
      svg: (
        <svg viewBox="0 0 88 44" fill="none" className="w-16 h-8" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 30h76M10 30l4-15h42l6 15" stroke="#C9A96E" strokeWidth="2" strokeLinecap="round"/>
          <path d="M16 15h6l3-8h26l3 8h6" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="20" cy="32" r="5" stroke="#C9A96E" strokeWidth="2"/>
          <circle cx="68" cy="32" r="5" stroke="#C9A96E" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: "luxury",
      name: "Luxury Executive",
      desc: "Innova Crysta/Hycross",
      rate: 22,
      features: ["AC", "WiFi Included", "VIP Captain Seats", "Luxury Accent"],
      svg: (
        <svg viewBox="0 0 88 44" fill="none" className="w-16 h-8" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 28h80M8 28l6-13h46l8 13" stroke="#C9A96E" strokeWidth="2" strokeLinecap="round"/>
          <path d="M14 15h8l2-7h28l2 7h8" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="18" cy="30" r="5" stroke="#C9A96E" strokeWidth="2"/>
          <circle cx="70" cy="30" r="5" stroke="#C9A96E" strokeWidth="2"/>
        </svg>
      )
    }
  ];

  // Set default date/time on load and read search parameters
  useEffect(() => {
    const fromParam = searchParams.get("from");
    const toParam = searchParams.get("to");
    const typeParam = searchParams.get("type");
    const dateParam = searchParams.get("date");
    const timeParam = searchParams.get("time");
    const vehicleParam = searchParams.get("vehicle");
    const packageParam = searchParams.get("package");

    if (fromParam) setFrom(fromParam);
    if (toParam) setTo(toParam);
    if (typeParam && (typeParam === "one-way" || typeParam === "round-trip" || typeParam === "hourly")) {
      setTripType(typeParam);
    }
    if (vehicleParam && (vehicleParam === "sedan" || vehicleParam === "suv" || vehicleParam === "luxury")) {
      setSelectedVehicle(vehicleParam);
    }
    if (packageParam) {
      setSpecialRequests(`Tour Package: ${packageParam}`);
    }

    if (dateParam) {
      setPickupDate(dateParam);
    } else {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate() + 1).padStart(2, "0");
      setPickupDate(`${yyyy}-${mm}-${dd}`);
    }

    if (timeParam) {
      setPickupTime(timeParam);
    } else {
      setPickupTime("10:00");
    }
  }, [searchParams]);

  const calculateDistance = () => {
    if (!from || !to) return 150; // Mock base distance
    const combinedLength = from.length + to.length;
    return Math.max(50, Math.min(600, combinedLength * 12));
  };

  const getDistanceFare = () => {
    const distance = calculateDistance();
    const rate = vehicles.find((v) => v.id === selectedVehicle)?.rate || 12;
    let baseMultiplier = tripType === "round-trip" ? 1.8 : 1.0;
    if (tripType === "hourly") return 0; // Hourly doesn't charge per KM standard
    return Math.round(distance * rate * baseMultiplier);
  };

  const getBaseFare = () => {
    if (tripType === "hourly") return 1200; // Mock base hourly fare
    return 299;
  };

  const getTotalFare = () => {
    const base = getBaseFare();
    const distanceFare = getDistanceFare();
    const discount = coupon.toUpperCase() === "WELCOME10" ? (base + distanceFare) * 0.1 : 0;
    return Math.max(0, Math.round(base + distanceFare - discount));
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) return;

    const randomId = "RC-" + Math.floor(100000 + Math.random() * 900000);
    setBookingId(randomId);
    setIsBooked(true);
  };

  const faqs = [
    {
      q: "When will I receive confirmation?",
      a: "Instant SMS, email, and WhatsApp confirmation are triggered within 60 seconds of hitting 'Confirm Booking'."
    },
    {
      q: "What if my driver is late?",
      a: "We guarantee 10-minute early arrivals. In the highly unlikely event of a delay, you receive an automatic 15% refund."
    },
    {
      q: "Can I book for someone else?",
      a: "Yes. Simply fill in their name and phone number on Step 3, and they will receive all driver allocation updates directly."
    }
  ];

  const activeVehicle = vehicles.find((v) => v.id === selectedVehicle);

  return (
    <main className="min-h-screen bg-bg pt-28 pb-12">
      <div className="max-w-[1160px] mx-auto px-5 md:px-10">
        
        {/* HERO HEADER */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="eyebrow">Book Your Ride</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text leading-tight mt-2">
            Fast. <span className="italic shimmer-text">Transparent.</span> Reliable.
          </h1>
          <p className="font-sans text-xs sm:text-sm text-text-2 font-light mt-3 leading-relaxed">
            Fill in your details below. See the exact price before you confirm — no surprises.
          </p>
        </div>

        {/* 2-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT SIDE: MULTI-STEP BOOKING CARD */}
          <div className="lg:col-span-8 glass-panel p-6 sm:p-8 relative overflow-hidden">
            
            {/* Progress indicators */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gold-line/20">
              {[
                { label: "Journey Details", num: 1 },
                { label: "Choose Vehicle", num: 2 },
                { label: "Confirm Booking", num: 3 },
              ].map((s) => (
                <div key={s.num} className="flex items-center space-x-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-[11px] font-bold transition-all ${
                      step >= s.num
                        ? "bg-gold text-bg shadow-lg shadow-gold/20"
                        : "bg-bg-3 text-text-3 border border-gold-line/20"
                    }`}
                  >
                    {step > s.num ? <i className="ti ti-check"></i> : s.num}
                  </div>
                  <span
                    className={`font-sans text-[10px] font-semibold uppercase tracking-wider hidden sm:inline ${
                      step === s.num ? "text-gold" : "text-text-3"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* STEP 1: JOURNEY DETAILS */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2.5 font-medium">
                    Trip Type
                  </label>
                  <div className="grid grid-cols-3 bg-bg-3 p-1 rounded-xl border border-gold-line/10">
                    {[
                      { id: "one-way", label: "One Way" },
                      { id: "round-trip", label: "Round Trip" },
                      { id: "hourly", label: "Hourly Packages" },
                    ].map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setTripType(type.id)}
                        className={`py-2 px-2.5 rounded-lg text-xs font-sans font-medium transition-all ${
                          tripType === type.id
                            ? "bg-gold text-bg shadow-md font-semibold"
                            : "text-text-2 hover:text-text"
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                      Pickup Location
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                        placeholder="Enter city, area or hotel"
                        className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 pl-10 pr-4 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                      />
                      <i className="ti ti-current-location absolute left-3.5 top-3.5 text-gold text-base"></i>
                    </div>
                  </div>

                  <div className="relative">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                      Drop Location
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                        placeholder="Enter destination"
                        disabled={tripType === "hourly"}
                        className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 pl-10 pr-4 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors disabled:opacity-40"
                      />
                      <i className="ti ti-map-pin absolute left-3.5 top-3.5 text-gold text-base"></i>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div>
                    <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                      Pickup Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 pl-10 pr-4 text-xs text-text font-sans focus:outline-none transition-colors"
                      />
                      <i className="ti ti-calendar absolute left-3.5 top-3.5 text-gold text-base"></i>
                    </div>
                  </div>

                  <div>
                    <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                      Pickup Time
                    </label>
                    <div className="relative">
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 pl-10 pr-4 text-xs text-text font-sans focus:outline-none transition-colors"
                      />
                      <i className="ti ti-clock absolute left-3.5 top-3.5 text-gold text-base"></i>
                    </div>
                  </div>

                  {tripType === "round-trip" && (
                    <div>
                      <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                        Return Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 pl-10 pr-4 text-xs text-text font-sans focus:outline-none transition-colors"
                        />
                        <i className="ti ti-calendar absolute left-3.5 top-3.5 text-gold text-base"></i>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                      Passengers
                    </label>
                    <div className="relative">
                      <select
                        value={passengers}
                        onChange={(e) => setPassengers(Number(e.target.value))}
                        className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 pl-10 pr-4 text-xs text-text font-sans focus:outline-none transition-colors appearance-none [&>option]:bg-bg-3"
                      >
                        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                          <option key={n} value={n}>
                            {n} Passenger{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                      <i className="ti ti-users absolute left-3.5 top-3.5 text-gold text-base"></i>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                    Special Requests (Optional)
                  </label>
                  <div className="relative">
                    <textarea
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Wheelchair access, extra luggage room, flight connection number..."
                      rows={3}
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4.5 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (from) setStep(2);
                  }}
                  disabled={!from}
                  className="w-full bg-gold hover:bg-gold-light text-bg font-sans font-bold py-3.5 rounded-lg flex items-center justify-center space-x-2 transition-all hover:scale-[1.01] disabled:opacity-40 disabled:pointer-events-none text-xs uppercase tracking-widest cursor-pointer shadow-lg shadow-gold/10"
                >
                  <span>Check Availability</span>
                  <i className="ti ti-arrow-right text-sm"></i>
                </button>
              </div>
            )}

            {/* STEP 2: CHOOSE VEHICLE */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-3.5">
                  {vehicles.map((v) => (
                    <label
                      key={v.id}
                      onClick={() => setSelectedVehicle(v.id)}
                      className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 rounded-xl border transition-all cursor-pointer select-none ${
                        selectedVehicle === v.id
                          ? "bg-gold-dim border-gold"
                          : "bg-bg-3 border-gold-line/20 hover:border-gold-line/50"
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="shrink-0">{v.svg}</div>
                        <div>
                          <div className="font-serif text-lg font-semibold text-text">{v.name}</div>
                          <div className="font-sans text-[11px] text-text-3 mt-0.5">{v.desc}</div>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {v.features.map((feat) => (
                              <span
                                key={feat}
                                className={`text-[9px] font-sans font-medium uppercase px-2 py-0.5 rounded ${
                                  feat === "Best Value" || feat === "Luxury Accent"
                                    ? "bg-gold/20 text-gold border border-gold-line"
                                    : "bg-bg-2 text-text-2"
                                  }`}
                              >
                                {feat}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 mt-4 sm:mt-0 self-end sm:self-center">
                        <span className="font-mono text-base font-bold text-gold">
                          ₹{v.rate}/km
                        </span>
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                            selectedVehicle === v.id ? "border-gold" : "border-gold-line/45"
                          }`}
                        >
                          {selectedVehicle === v.id && (
                            <div className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
                          )}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 bg-transparent border border-gold-line hover:bg-gold-dim text-gold font-sans font-bold py-3.5 rounded-lg text-xs uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="w-2/3 bg-gold hover:bg-gold-light text-bg font-sans font-bold py-3.5 rounded-lg flex items-center justify-center space-x-2 transition-all hover:scale-[1.01] text-xs uppercase tracking-widest cursor-pointer shadow-lg shadow-gold/10"
                  >
                    <span>Continue to Confirm</span>
                    <i className="ti ti-arrow-right text-sm"></i>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: CONFIRM & PAY */}
            {step === 3 && (
              <form onSubmit={handleBooking} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Mehta"
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. name@domain.com"
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
                  <div className="sm:col-span-2">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-2 font-medium">
                      Coupon Code
                    </label>
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Enter promo code (e.g. WELCOME10)"
                      className="w-full bg-bg-3 border border-gold-line/20 focus:border-gold rounded-lg py-3 px-4 text-xs text-text font-sans placeholder-text-3 focus:outline-none transition-colors"
                    />
                  </div>
                  <button
                    type="button"
                    className="bg-bg-3 hover:bg-gold-dim border border-gold-line/20 hover:border-gold text-gold font-sans font-semibold py-3 rounded-lg text-xs uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    Apply Coupon
                  </button>
                </div>

                <div>
                  <label className="font-sans text-[10px] uppercase tracking-widest text-text-2 block mb-3 font-medium">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div
                      onClick={() => setPaymentMethod("arrival")}
                      className={`p-4.5 rounded-xl border flex items-center space-x-3.5 cursor-pointer select-none transition-all ${
                        paymentMethod === "arrival"
                          ? "bg-gold-dim border-gold"
                          : "bg-bg-3 border-gold-line/20 hover:border-gold-line/50"
                      }`}
                    >
                      <i className="ti ti-cash text-2xl text-gold"></i>
                      <div>
                        <div className="font-sans text-xs font-semibold text-text">Pay on Arrival</div>
                        <div className="font-sans text-[10px] text-text-3 mt-0.5">Pay driver after journey ends</div>
                      </div>
                    </div>

                    <div
                      onClick={() => setPaymentMethod("online")}
                      className={`p-4.5 rounded-xl border flex items-center space-x-3.5 cursor-pointer select-none transition-all ${
                        paymentMethod === "online"
                          ? "bg-gold-dim border-gold"
                          : "bg-bg-3 border-gold-line/20 hover:border-gold-line/50"
                      }`}
                    >
                      <i className="ti ti-credit-card text-2xl text-gold"></i>
                      <div>
                        <div className="font-sans text-xs font-semibold text-text">Pay Online</div>
                        <div className="font-sans text-[10px] text-text-3 mt-0.5">Credit/Debit Cards, UPI, NetBanking</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5 pt-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 accent-gold cursor-pointer"
                  />
                  <label htmlFor="terms" className="font-sans text-[11px] text-text-2 leading-relaxed cursor-pointer select-none">
                    I agree to the cancellation policy and terms of service. Free cancellation up to 24 hours before pickup.
                  </label>
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-1/3 bg-transparent border border-gold-line hover:bg-gold-dim text-gold font-sans font-bold py-3.5 rounded-lg text-xs uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!agreeTerms}
                    className="w-2/3 bg-gold hover:bg-gold-light text-bg font-sans font-bold py-3.5 rounded-lg flex items-center justify-center space-x-2 transition-all hover:scale-[1.01] disabled:opacity-40 disabled:pointer-events-none text-xs uppercase tracking-widest cursor-pointer shadow-lg shadow-gold/10"
                  >
                    <span>Confirm Booking</span>
                    <i className="ti ti-shield-check text-sm"></i>
                  </button>
                </div>

                {/* Trust Row */}
                <div className="flex justify-center items-center space-x-8 pt-4 border-t border-gold-line/15 text-text-3 text-[10px] font-sans font-semibold uppercase tracking-wider">
                  <div className="flex items-center space-x-1.5">
                    <i className="ti ti-lock text-gold"></i>
                    <span>Secure Booking</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <i className="ti ti-shield-check text-gold"></i>
                    <span>Verified Drivers</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <i className="ti ti-brand-whatsapp text-gold"></i>
                    <span>Instant Confirmation</span>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT SIDE: FARE SUMMARY SIDEBAR (STICKY) */}
          <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-6">
            <div className="glass-panel p-6.5 relative overflow-hidden">
              <h3 className="font-serif text-lg font-semibold text-text mb-4 pb-3.5 border-b border-gold-line/20 flex items-center justify-between">
                <span>Your Fare Estimate</span>
                <span className="font-sans text-[10px] text-gold uppercase tracking-widest font-semibold bg-gold-dim border border-gold-line/50 px-2 py-0.5 rounded">
                  All-Inclusive
                </span>
              </h3>

              <div className="space-y-4 font-sans text-xs">
                {/* Journey Summary */}
                <div className="space-y-2">
                  <div className="text-[10px] uppercase tracking-wider text-text-3 font-semibold">Route</div>
                  <div className="text-text font-medium flex items-center justify-between">
                    <span>{from || "Departure City"}</span>
                    {to && (
                      <>
                        <i className="ti ti-arrow-right text-gold mx-1.5"></i>
                        <span>{to}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-gold-line/10">
                  <div className="text-[10px] uppercase tracking-wider text-text-3 font-semibold">Estimated Distance</div>
                  <div className="text-text font-mono text-sm font-semibold">{calculateDistance()} KM</div>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-gold-line/10 text-text-2">
                  <div className="flex justify-between">
                    <span>Base Booking Fee</span>
                    <span className="font-mono text-text">₹{getBaseFare()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Distance Fare ({activeVehicle?.name || "Sedan"})</span>
                    <span className="font-mono text-text">₹{getDistanceFare()}</span>
                  </div>
                  {coupon.toUpperCase() === "WELCOME10" && (
                    <div className="flex justify-between text-success">
                      <span>Promo Discount (WELCOME10)</span>
                      <span className="font-mono">-₹{Math.round((getBaseFare() + getDistanceFare()) * 0.1)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Tolls & Taxes</span>
                    <span className="text-gold font-medium uppercase text-[9px] tracking-wider bg-gold-dim border border-gold-line/40 px-1.5 py-0.2 rounded">Included</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Driver Allowance</span>
                    <span className="text-gold font-medium uppercase text-[9px] tracking-wider bg-gold-dim border border-gold-line/40 px-1.5 py-0.2 rounded">Included</span>
                  </div>
                </div>

                {/* Total */}
                <div className="border-t border-gold-line/30 pt-4 flex items-end justify-between">
                  <span className="text-text-2 font-medium">Total Fare</span>
                  <div className="text-right">
                    <span className="font-mono text-2xl font-bold text-gold">
                      ₹{getTotalFare().toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="bg-bg-3 border border-gold-line/10 rounded-lg p-3.5 text-[11px] text-text-3 font-light text-center leading-relaxed">
                  Price is final — no extras at destination.
                </div>
              </div>
            </div>

            {/* Sidebar Trust Badges */}
            <div className="grid grid-cols-2 gap-3.5">
              {[
                { icon: "ti-shield-check", title: "Verified Drivers" },
                { icon: "ti-receipt", title: "No Hidden Charges" },
                { icon: "ti-clock", title: "On-Time Guarantee" },
                { icon: "ti-headset", title: "24/7 Support Desk" },
              ].map((b, idx) => (
                <div
                  key={idx}
                  className="glass-card p-3.5 flex items-center space-x-2.5"
                >
                  <i className={`ti ${b.icon} text-lg text-gold shrink-0`}></i>
                  <span className="font-sans text-[11px] font-medium text-text-2 leading-tight">
                    {b.title}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* BELOW FORM TRUST SECTION */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gold-line/20 pt-12">
          {[
            { icon: "ti-calendar-check", title: "Free Cancellation", desc: "No charge up to 24h before trip" },
            { icon: "ti-shield-check", title: "Instant Confirmation", desc: "Get details via WhatsApp/SMS" },
            { icon: "ti-wallet", title: "Cash or Online Payment", desc: "Pay driver directly or pre-pay online" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-gold-dim border border-gold-line flex items-center justify-center text-gold shrink-0">
                <i className={`ti ${item.icon} text-lg`}></i>
              </div>
              <div>
                <h4 className="font-serif text-base font-semibold text-text">{item.title}</h4>
                <p className="font-sans text-[12px] text-text-3 mt-1.5 leading-relaxed font-light">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ SECTION */}
        <div className="mt-24 max-w-2xl mx-auto border-t border-gold-line/20 pt-16">
          <h3 className="font-serif text-2.5xl font-semibold text-center text-text mb-8">
            Booking FAQs
          </h3>
          <div className="space-y-4">
            {faqs.map((f, idx) => (
              <details
                key={idx}
                className="group bg-bg-2 border border-gold-line/20 rounded-xl overflow-hidden [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between p-5 text-left cursor-pointer focus:outline-none select-none">
                  <span className="font-sans text-xs sm:text-sm font-semibold text-text group-open:text-gold transition-colors duration-250">
                    {f.q}
                  </span>
                  <div className="text-text-3 group-open:text-gold transition-transform group-open:rotate-180 duration-200">
                    <i className="ti ti-chevron-down text-lg"></i>
                  </div>
                </summary>
                <div className="px-5 pb-5 font-sans text-xs sm:text-sm text-text-2 leading-relaxed border-t border-gold-line/5 pt-3.5 bg-bg-3/40 font-light">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>

      </div>

      {/* CONFIRMATION POPUP MODAL */}
      <AnimatePresence>
        {isBooked && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.82 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-bg"
              onClick={() => setIsBooked(false)}
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-bg-2 border border-gold rounded-2xl p-8 max-w-md w-full relative z-[510] text-center shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            >
              <div className="w-16 h-16 rounded-full bg-gold-dim border border-gold flex items-center justify-center text-gold mx-auto mb-5">
                <i className="ti ti-shield-check text-4xl animate-pulse"></i>
              </div>
              
              <h2 className="font-serif text-3xl font-semibold text-text mb-2">Booking Requested!</h2>
              <p className="font-sans text-xs text-text-2 px-2 mb-6 leading-relaxed">
                Your request <span className="font-mono font-bold text-gold">{bookingId}</span> has been dispatched. Our driver allocation unit will confirm details via WhatsApp.
              </p>

              <div className="bg-bg-3 border border-gold-line/20 rounded-xl p-4.5 mb-6 text-left text-xs space-y-2.5 font-sans">
                <div className="flex justify-between">
                  <span className="text-text-3">Pickup Location:</span>
                  <span className="text-text font-medium">{from}</span>
                </div>
                {to && (
                  <div className="flex justify-between">
                    <span className="text-text-3">Destination:</span>
                    <span className="text-text font-medium">{to}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-text-3">Vehicle Class:</span>
                  <span className="text-text font-medium">{activeVehicle?.name}</span>
                </div>
                <div className="flex justify-between border-t border-gold-line/10 pt-2.5">
                  <span className="text-text-3 font-semibold">Total Inclusive Fare:</span>
                  <span className="text-gold font-mono font-bold text-sm">₹{getTotalFare()}</span>
                </div>
              </div>

              <div className="flex flex-col space-y-3">
                <a
                  href={`https://wa.me/919876543210?text=Hello%20Rajwadi%20Cab!%20I%20just%20placed%20a%20booking.%20Ref%3A%20${bookingId}%2C%20From%3A%20${from}%20To%3A%20${to}%20on%20${pickupDate}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="premium-btn-primary w-full text-center flex items-center justify-center space-x-2 shine-button bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-none"
                >
                  <i className="ti ti-brand-whatsapp text-lg"></i>
                  <span>Share on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsBooked(false)}
                  className="premium-btn-outline w-full text-center"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
