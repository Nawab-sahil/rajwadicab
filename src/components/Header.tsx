"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Fleet", href: "/fleet" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Tour Packages", href: "/tour-packages" },
    { name: "Booking", href: "/booking" },
    { name: "Contact", href: "/contact" },
  ];

  const whatsappUrl = "https://wa.me/917874567111?text=Hello%2C%20I%20would%20like%20to%20book%20a%20premium%20cab%20with%20Rajwadi%20Cab.";
  const phoneUrl = "tel:+917874567111";

  // Framer Motion variants for staggered mobile drawer links
  const drawerVariants = {
    hidden: { x: "100%", transition: { type: "spring", stiffness: 300, damping: 30 } },
    visible: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.07,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 25 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 260, damping: 25 } },
  };

  return (
    <>
      <header
        className={`fixed top-4 left-0 right-0 z-[200] mx-auto max-w-[1160px] w-[92%] md:w-[94%] rounded-2xl md:rounded-full bg-bg-1/85 backdrop-blur-xl border border-gold-line/30 shadow-[0_12px_40px_rgba(0,0,0,0.65)] transition-all duration-500 ease-out ${
          isScrolled ? "h-15 lg:h-16 bg-bg-1/90 shadow-[0_16px_40px_rgba(0,0,0,0.8)] border-gold-line/45" : "h-16 lg:h-18"
        }`}
      >
        <div className="w-full h-full flex items-center justify-between px-4 md:px-8">
          {/* Logo & Brand positioning */}
          <Link href="/" className="flex flex-col select-none group shrink-0">
            <span className="font-serif text-xl md:text-2xl font-semibold tracking-tight text-gold group-hover:text-gold-light transition-all duration-300 leading-none">
              Rajwadi Cab
            </span>
            <span className="font-sans text-[8px] md:text-[9px] font-semibold tracking-[2px] uppercase text-text-3 group-hover:text-text-2 transition-all duration-300 mt-1">
              Premium Travel - Gujarat
            </span>
          </Link>

          {/* Desktop Navigation with sliding active pill */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-wider transition-colors duration-300 select-none rounded-full ${
                    isActive ? "text-gold" : "text-text-2 hover:text-gold"
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="absolute inset-0 bg-gold-dim border border-gold-line/25 rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Quick Actions (Phone, WhatsApp, Book Now) */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Quick Phone Call */}
            <a
              href={phoneUrl}
              className="w-10 h-10 rounded-full border border-gold-line/45 flex items-center justify-center text-text-2 hover:text-gold hover:border-gold hover:bg-gold-dim transition-all duration-300 group shadow-sm"
              title="Call Dispatch Center"
            >
              <i className="ti ti-phone text-sm group-hover:scale-110 transition-transform"></i>
            </a>

            {/* Quick WhatsApp Link */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-gold-line/45 flex items-center justify-center text-text-2 hover:text-[#25D366] hover:border-[#25D366]/40 hover:bg-[#25D366]/5 transition-all duration-300 group shadow-sm"
              title="WhatsApp Booking Quote"
            >
              <i className="ti ti-brand-whatsapp text-base group-hover:scale-110 transition-transform"></i>
            </a>

            {/* Book Now Button with luxury hover and shadow */}
            <Link
              href="/booking"
              className="relative overflow-hidden group flex items-center justify-center px-5.5 py-2.5 rounded-full border border-gold/45 bg-navy/30 hover:bg-gold text-gold hover:text-bg-1 font-sans text-[11px] font-bold tracking-wider uppercase transition-all duration-300 shadow-[0_4px_16px_rgba(15,40,71,0.25)] hover:shadow-[0_4px_22px_rgba(201,169,110,0.35)] active:scale-98"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span>Book Now</span>
                <i className="ti ti-arrow-right text-[10px] transition-transform duration-300 group-hover:translate-x-1"></i>
              </span>
            </Link>
          </div>

          {/* Mobile Actions (Phone, WhatsApp, Hamburger Menu) */}
          <div className="flex lg:hidden items-center space-x-2">
            <a
              href={phoneUrl}
              className="w-9 h-9 rounded-full border border-gold-line/35 flex items-center justify-center text-text-2 hover:text-gold active:scale-95 transition-all"
              aria-label="Call Dispatch"
            >
              <i className="ti ti-phone text-sm"></i>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-gold-line/35 flex items-center justify-center text-text-2 hover:text-[#25D366] active:scale-95 transition-all"
              aria-label="WhatsApp Chat"
            >
              <i className="ti ti-brand-whatsapp text-base"></i>
            </a>

            <button
              onClick={() => setIsOpen(true)}
              className="w-9 h-9 rounded-full border border-gold-line/35 flex items-center justify-center text-text-2 hover:text-gold active:scale-95 transition-all"
              aria-label="Open Navigation Menu"
            >
              <i className="ti ti-menu-2 text-base"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop with blur and slow fade */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[250] lg:hidden"
            />

            {/* Drawer with Glassmorphism & custom border */}
            <motion.div
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[340px] bg-bg-1/95 backdrop-blur-2xl text-text z-[300] p-6.5 flex flex-col justify-between border-l border-gold-line/30 lg:hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            >
              <div>
                {/* Header inside drawer */}
                <div className="flex items-center justify-between border-b border-gold-line/20 pb-5 mb-6">
                  <div className="flex flex-col">
                    <span className="font-serif text-lg font-semibold tracking-tight text-gold">
                      Rajwadi Cab
                    </span>
                    <span className="font-sans text-[8px] font-semibold tracking-[1.5px] uppercase text-text-3 mt-0.5">
                      Premium Travel - Gujarat
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-8 h-8 rounded-full border border-gold-line/30 flex items-center justify-center text-text-2 hover:text-gold transition-colors hover:rotate-90 duration-300"
                    aria-label="Close Menu"
                  >
                    <i className="ti ti-x text-sm"></i>
                  </button>
                </div>

                {/* Staggered Navigation Links */}
                <nav className="flex flex-col space-y-2">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <motion.div key={link.name} variants={itemVariants}>
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={`font-sans text-sm font-semibold tracking-wide py-2.5 px-4 rounded-xl flex items-center justify-between transition-all duration-300 border ${
                            isActive
                              ? "text-gold bg-gold-dim border-gold-line/45"
                              : "text-text-2 hover:text-gold hover:bg-white/5 border-transparent"
                          }`}
                        >
                          <span>{link.name}</span>
                          {isActive && <i className="ti ti-chevron-right text-[10px] text-gold"></i>}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Contact Info & CTA Block */}
              <div className="space-y-6 pt-6 border-t border-gold-line/20">
                {/* Dispatch Desk Card */}
                <div className="bg-bg-2/60 border border-gold-line/10 rounded-2xl p-4 space-y-3.5">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-gold-dim border border-gold-line flex items-center justify-center text-gold">
                      <i className="ti ti-phone text-xs"></i>
                    </div>
                    <div>
                      <p className="font-sans text-[8px] font-semibold tracking-wider text-text-3 uppercase">
                        24/7 Dispatch Desk
                      </p>
                      <a
                        href={phoneUrl}
                        className="font-mono text-xs font-bold text-gold hover:text-gold-light transition-colors"
                      >
                        +91 78745 67111
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-gold-dim border border-gold-line flex items-center justify-center text-gold">
                      <i className="ti ti-brand-whatsapp text-sm"></i>
                    </div>
                    <div>
                      <p className="font-sans text-[8px] font-semibold tracking-wider text-text-3 uppercase">
                        WhatsApp Booking
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs font-bold text-gold hover:text-gold-light transition-colors"
                      >
                        Quick Chat Dispatch
                      </a>
                    </div>
                  </div>
                </div>

                {/* Main Book Now Button */}
                <motion.div variants={itemVariants}>
                  <Link
                    href="/booking"
                    onClick={() => setIsOpen(false)}
                    className="relative overflow-hidden group flex items-center justify-center w-full py-3.5 rounded-xl border border-gold/45 bg-gold text-bg-1 hover:bg-gold-light font-sans text-xs font-bold tracking-wider uppercase transition-all duration-300 text-center shine-button"
                  >
                    <span>Book a Luxury Ride</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
