"use client";

import { useState, useEffect, useRef } from "react";
import { MapPin, Calendar, Car, ArrowRight, Loader2, CheckCircle2, ShieldCheck, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BookingFormProps {
  initialFrom?: string;
  initialTo?: string;
  initialVehicle?: string;
}

const GUJARAT_CITIES = [
  "Ahmedabad",
  "Dwarka",
  "Somnath",
  "Jamnagar",
  "Rajkot",
  "Statue of Unity",
  "Gir National Park",
  "Kutch (Bhuj)",
  "Surat",
  "Vadodara"
];

const VEHICLE_TYPES = [
  { id: "sedan-premium", name: "Sedan Premium (4 Pax)", priceMul: 1.0 },
  { id: "suv-comfort", name: "SUV Comfort (6 Pax)", priceMul: 1.3 },
  { id: "luxury-executive", name: "Luxury Executive (4 Pax)", priceMul: 2.0 },
  { id: "group-coach", name: "Group Coach (15 Pax)", priceMul: 3.5 }
];

export default function BookingForm({
  initialFrom = "",
  initialTo = "",
  initialVehicle = "sedan-premium"
}: BookingFormProps) {
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [date, setDate] = useState("");
  const [vehicle, setVehicle] = useState(initialVehicle);

  const [fromSuggestions, setFromSuggestions] = useState<string[]>([]);
  const [toSuggestions, setToSuggestions] = useState<string[]>([]);
  const [showFromDrop, setShowFromDrop] = useState(false);
  const [showToDrop, setShowToDrop] = useState(false);
  
  const [bookingState, setBookingState] = useState<"idle" | "loading" | "success">("idle");
  const [bookingId, setBookingId] = useState("");
  const [estimatedPrice, setEstimatedPrice] = useState(0);

  const [focusInput, setFocusInput] = useState<"from" | "to" | "date" | "vehicle" | null>(null);

  const fromRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);

  // Sync with prop changes
  useEffect(() => {
    if (initialFrom) setFrom(initialFrom);
    if (initialTo) setTo(initialTo);
    if (initialVehicle) setVehicle(initialVehicle);
  }, [initialFrom, initialTo, initialVehicle]);

  // Set default date to today
  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  // Calculate pricing based on a mock distance calculation
  useEffect(() => {
    if (from && to) {
      const dist = Math.abs((from.length + to.length) * 8) + 50; 
      const baseRate = 12.5;
      const multiplier = VEHICLE_TYPES.find(v => v.id === vehicle)?.priceMul || 1.0;
      setEstimatedPrice(Math.round(dist * baseRate * multiplier));
    } else {
      setEstimatedPrice(0);
    }
  }, [from, to, vehicle]);

  // Suggestions handler
  const handleFromChange = (val: string) => {
    setFrom(val);
    if (val.trim().length > 0) {
      const filtered = GUJARAT_CITIES.filter(c =>
        c.toLowerCase().includes(val.toLowerCase()) && c.toLowerCase() !== val.toLowerCase()
      );
      setFromSuggestions(filtered);
    } else {
      setFromSuggestions(GUJARAT_CITIES);
    }
  };

  const handleToChange = (val: string) => {
    setTo(val);
    if (val.trim().length > 0) {
      const filtered = GUJARAT_CITIES.filter(c =>
        c.toLowerCase().includes(val.toLowerCase()) && c.toLowerCase() !== val.toLowerCase()
      );
      setToSuggestions(filtered);
    } else {
      setToSuggestions(GUJARAT_CITIES);
    }
  };

  // Close dropdowns on outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (fromRef.current && !fromRef.current.contains(event.target as Node)) {
        setShowFromDrop(false);
      }
      if (toRef.current && !toRef.current.contains(event.target as Node)) {
        setShowToDrop(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!from || !to || !date) return;

    setBookingState("loading");
    const randomId = "RC-" + Math.floor(100000 + Math.random() * 900000);
    setBookingId(randomId);

    setTimeout(() => {
      setBookingState("success");
    }, 2000);
  };

  const selectedVehicleName = VEHICLE_TYPES.find(v => v.id === vehicle)?.name || "Sedan Premium";

  return (
    <>
      <form
        id="booking-form"
        onSubmit={handleBookNow}
        className="w-full bg-navy rounded-2xl shadow-[0_30px_70px_rgba(0,0,0,0.4)] border border-stone p-7 lg:p-9 relative"
      >
        {/* Subtle decorative gold line at top */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold via-gold-dark to-gold rounded-t-2xl" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-end">
          {/* Pickup */}
          <div ref={fromRef} className="lg:col-span-3 relative">
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center transition-colors duration-300 ${
              focusInput === "from" ? "text-gold" : "text-charcoal/50"
            }`}>
              <MapPin className={`h-4 w-4 mr-1.5 transition-transform duration-300 ${
                focusInput === "from" ? "text-gold scale-110" : "text-charcoal/40"
              }`} />
              From (Pickup)
            </label>
            <input
              type="text"
              value={from}
              onChange={(e) => handleFromChange(e.target.value)}
              onFocus={() => {
                setShowFromDrop(true);
                setFocusInput("from");
                if (!from) setFromSuggestions(GUJARAT_CITIES);
              }}
              onBlur={() => setFocusInput(null)}
              placeholder="Enter pickup city or hotel"
              className="w-full text-charcoal bg-transparent pb-2.5 border-b border-stone focus:border-gold focus:outline-none transition-all duration-300 font-inter text-base placeholder-charcoal/30 font-medium"
              required
            />
            {/* Suggestions drop */}
            <AnimatePresence>
              {showFromDrop && fromSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute left-0 right-0 mt-3 bg-navy-light border border-stone rounded-xl shadow-2xl z-30 max-h-60 overflow-y-auto"
                >
                  {fromSuggestions.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setFrom(city);
                        setShowFromDrop(false);
                      }}
                      className="w-full text-left px-5 py-3 hover:bg-navy-dark text-charcoal hover:text-gold text-sm font-semibold transition-colors border-b border-stone/30 last:border-b-0 flex items-center"
                    >
                      <MapPin className="h-3.5 w-3.5 mr-2 text-gold/60" />
                      {city}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dropoff */}
          <div ref={toRef} className="lg:col-span-3 relative">
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center transition-colors duration-300 ${
              focusInput === "to" ? "text-gold" : "text-charcoal/50"
            }`}>
              <MapPin className={`h-4 w-4 mr-1.5 transition-transform duration-300 ${
                focusInput === "to" ? "text-gold scale-110" : "text-charcoal/40"
              }`} />
              To (Destination)
            </label>
            <input
              type="text"
              value={to}
              onChange={(e) => handleToChange(e.target.value)}
              onFocus={() => {
                setShowToDrop(true);
                setFocusInput("to");
                if (!to) setToSuggestions(GUJARAT_CITIES);
              }}
              onBlur={() => setFocusInput(null)}
              placeholder="Enter destination city"
              className="w-full text-charcoal bg-transparent pb-2.5 border-b border-stone focus:border-gold focus:outline-none transition-all duration-300 font-inter text-base placeholder-charcoal/30 font-medium"
              required
            />
            {/* Suggestions drop */}
            <AnimatePresence>
              {showToDrop && toSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute left-0 right-0 mt-3 bg-navy-light border border-stone rounded-xl shadow-2xl z-30 max-h-60 overflow-y-auto"
                >
                  {toSuggestions.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setTo(city);
                        setShowToDrop(false);
                      }}
                      className="w-full text-left px-5 py-3 hover:bg-navy-dark text-charcoal hover:text-gold text-sm font-semibold transition-colors border-b border-stone/30 last:border-b-0 flex items-center"
                    >
                      <MapPin className="h-3.5 w-3.5 mr-2 text-gold/60" />
                      {city}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Date */}
          <div className="lg:col-span-2">
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center transition-colors duration-300 ${
              focusInput === "date" ? "text-gold" : "text-charcoal/50"
            }`}>
              <Calendar className={`h-4 w-4 mr-1.5 transition-transform duration-300 ${
                focusInput === "date" ? "text-gold scale-110" : "text-charcoal/40"
              }`} />
              Travel Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              onFocus={() => setFocusInput("date")}
              onBlur={() => setFocusInput(null)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full text-charcoal bg-transparent pb-2.5 border-b border-stone focus:border-gold focus:outline-none transition-all duration-300 font-inter text-base cursor-pointer font-medium"
              required
            />
          </div>

          {/* Vehicle Type */}
          <div className="lg:col-span-2">
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center transition-colors duration-300 ${
              focusInput === "vehicle" ? "text-gold" : "text-charcoal/50"
            }`}>
              <Car className={`h-4 w-4 mr-1.5 transition-transform duration-300 ${
                focusInput === "vehicle" ? "text-gold scale-110" : "text-charcoal/40"
              }`} />
              Vehicle Type
            </label>
            <select
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              onFocus={() => setFocusInput("vehicle")}
              onBlur={() => setFocusInput(null)}
              className="w-full text-charcoal bg-transparent pb-2.5 border-b border-stone focus:border-gold focus:outline-none transition-all duration-300 font-inter text-base cursor-pointer font-medium [&>option]:bg-navy"
            >
              {VEHICLE_TYPES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          {/* Book Now Button */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="shine-button w-full bg-gold hover:bg-gold-dark text-white font-sora font-extrabold py-3.5 px-6 rounded-xl transition-all shadow-[0_6px_20px_rgba(212,165,116,0.25)] hover:shadow-[0_10px_28px_rgba(212,165,116,0.45)] flex items-center justify-center space-x-2 group hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-sm"
            >
              <span>Book Ride</span>
              <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Real-time price display */}
        {estimatedPrice > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-6 pt-5 border-t border-stone flex flex-wrap justify-between items-center text-sm font-inter"
          >
            <span className="text-charcoal/60 font-semibold">Estimated Inclusive Fare</span>
            <div className="flex items-baseline space-x-2.5 mt-1 sm:mt-0">
              <span className="font-sora text-2.5xl font-black text-gold">
                ₹{estimatedPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-[10px] text-charcoal/40 uppercase font-black tracking-widest bg-stone px-2 py-0.5 rounded">
                Tolls & Taxes Incl.
              </span>
            </div>
          </motion.div>
        )}
      </form>

      {/* Booking Confirmation Dialog (Portal-like modal using Framer Motion) */}
      <AnimatePresence>
        {bookingState !== "idle" && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-navy-dark/90 backdrop-blur-md"
              onClick={() => {
                if (bookingState === "success") setBookingState("idle");
              }}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="bg-navy rounded-2xl shadow-2xl p-8 max-w-md w-full relative z-10 border border-stone overflow-hidden"
            >
              {bookingState === "loading" ? (
                <div className="flex flex-col items-center py-10 relative">
                  {/* Decorative rotating gold ring */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                      className="w-48 h-48 border-4 border-dashed border-gold rounded-full"
                    />
                  </div>
                  
                  <Loader2 className="h-16 w-16 text-gold animate-spin mb-6 relative z-10" />
                  <h3 className="font-sora text-xl font-extrabold text-charcoal mb-2 relative z-10">
                    Securing Your Journey
                  </h3>
                  <p className="text-charcoal/60 text-sm text-center max-w-xs font-inter leading-relaxed relative z-10">
                    Calculating optimized routes, verifying vehicle status, and assigning our nearest elite driver...
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => setBookingState("idle")}
                    className="absolute top-4 right-4 text-charcoal/40 hover:text-charcoal transition-colors p-1.5 hover:bg-navy-light rounded-lg border border-transparent hover:border-stone"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  {/* Icon with scaling springs */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    <CheckCircle2 className="h-16 w-16 text-emerald fill-emerald/10 mb-5" />
                  </motion.div>
                  
                  <h3 className="font-sora text-2.5xl font-black text-charcoal mb-1">
                    Booking Confirmed!
                  </h3>
                  <p className="text-emerald text-xs font-bold bg-emerald/10 px-3.5 py-1.5 rounded-full mb-6 font-inter uppercase tracking-wider">
                    Your luxury ride is scheduled
                  </p>

                  <div className="w-full bg-navy-dark rounded-xl p-5 border border-stone space-y-3.5 mb-6">
                    <div className="flex justify-between items-center border-b border-stone pb-2.5 text-xs">
                      <span className="text-charcoal/50 uppercase font-bold tracking-wider">Booking Reference</span>
                      <span className="font-mono font-black text-gold bg-navy-light px-2 py-0.5 rounded border border-stone">{bookingId}</span>
                    </div>

                    <div className="text-sm space-y-2.5">
                      <div className="flex justify-between">
                        <span className="text-charcoal/60 font-inter font-medium">Route</span>
                        <span className="font-extrabold text-charcoal text-right font-sora">
                          {from} → {to}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-charcoal/60 font-inter font-medium">Date</span>
                        <span className="font-semibold text-charcoal font-inter">{date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-charcoal/60 font-inter font-medium">Premium Fleet</span>
                        <span className="font-semibold text-charcoal font-inter">{selectedVehicleName}</span>
                      </div>
                      <div className="flex justify-between border-t border-stone pt-3.5 font-bold text-charcoal">
                        <span className="font-inter">Total Fare (Inclusive)</span>
                        <span className="text-gold font-sora text-lg font-extrabold">
                          ₹{estimatedPrice.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center text-xs text-charcoal/50 font-semibold font-inter mb-6">
                    <ShieldCheck className="h-4.5 w-4.5 text-emerald mr-1.5 shrink-0" />
                    <span>Free cancellation up to 5 minutes before pickup.</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 w-full">
                    <button
                      onClick={() => setBookingState("idle")}
                      className="py-3.5 rounded-xl border border-stone hover:bg-navy-light text-charcoal font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                    <a
                      href={`https://wa.me/917874567111?text=Hello%2C%20I%20have%20booked%20a%20ride%20with%20Rajwadi%20Cab.%20ID%3A%20${bookingId}%2C%20From%3A%20${from}%2C%20To%3A%20${to}%2C%20Date%3A%20${date}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shine-button py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors shadow-md shadow-green-500/20 cursor-pointer"
                    >
                      <span>Share Details</span>
                      <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.386 9.805-9.778.002-2.613-1.01-5.068-2.85-6.91-1.84-1.842-4.29-2.853-6.906-2.855-5.41 0-9.813 4.39-9.817 9.78-.002 1.953.51 3.86 1.484 5.56l-.979 3.57 3.638-.954zm10.934-7.506c-.302-.15-1.786-.882-2.07-.984-.282-.102-.489-.153-.69.15-.204.305-.789.986-.969 1.189-.18.204-.36.23-.663.08-1.004-.503-1.662-.734-2.327-1.305-.526-.452-.876-.997-.979-1.173-.102-.178-.01-.274.08-.423.08-.135.18-.285.27-.428.09-.143.12-.24.18-.4.06-.162.03-.305-.015-.407-.045-.102-.489-1.18-.69-1.662-.195-.47-.393-.404-.54-.41-.143-.007-.307-.007-.472-.007-.165 0-.435.063-.663.314-.228.251-.87.85-.87 2.072 0 1.22.886 2.4 1.011 2.56.126.16 1.745 2.664 4.226 3.733 1.97.85 2.568.75 3.01.69.444-.06 1.436-.587 1.638-1.157.202-.57.202-1.058.14-1.157-.06-.1-.24-.15-.543-.3z" />
                      </svg>
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
