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
      setIsScrolled(window.scrollY > 10);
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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 ${
          isScrolled
            ? "h-16 bg-[rgba(7,8,13,0.82)] backdrop-blur-[20px] border-b border-gold-line"
            : "h-16 bg-transparent"
        }`}
      >
        <div className="max-w-[1160px] mx-auto h-full px-5 md:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col select-none group">
            <span className="font-serif text-2xl font-semibold tracking-tight text-gold group-hover:text-gold-light transition-colors leading-none">
              Rajwadi Cab
            </span>
            <span className="font-sans text-[9px] font-medium tracking-[2.5px] uppercase text-text-3 group-hover:text-text-2 transition-colors mt-0.5">
              Premium Travel · Gujarat
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 font-sans text-[11px] font-semibold uppercase tracking-wider transition-colors duration-200 select-none ${
                    isActive ? "text-gold" : "text-text-2 hover:text-gold"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navActiveLine"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold"
                      transition={{ type: "spring", stiffness: 350, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/booking"
              className="premium-btn-primary !py-2.5 !px-5.5 !text-xs uppercase tracking-wider shine-button"
            >
              Book a Ride
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsOpen(true)}
              className="text-text-2 hover:text-gold transition-colors p-1"
              aria-label="Open Menu"
            >
              <i className="ti ti-menu-2 text-2xl"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[250] lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 35 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-[320px] bg-bg-1 text-text z-[300] p-6 flex flex-col justify-between border-l border-gold-line lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-gold-line pb-5 mb-6">
                  <div className="flex flex-col">
                    <span className="font-serif text-xl font-semibold tracking-tight text-gold">
                      Rajwadi Cab
                    </span>
                    <span className="font-sans text-[8px] font-medium tracking-[2px] uppercase text-text-3 mt-0.5">
                      Premium Travel · Gujarat
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-text-2 hover:text-gold transition-colors"
                    aria-label="Close Menu"
                  >
                    <i className="ti ti-x text-2xl"></i>
                  </button>
                </div>

                {/* Mobile Links */}
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`font-sans text-[14px] font-medium py-2 px-3 rounded-lg transition-all ${
                          isActive
                            ? "text-gold bg-gold-dim border border-gold-line"
                            : "text-text-2 hover:text-gold hover:bg-white/5 border border-transparent"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Mobile CTA */}
              <div className="pt-6 border-t border-gold-line">
                <Link
                  href="/booking"
                  onClick={() => setIsOpen(false)}
                  className="premium-btn-primary w-full text-center py-3 text-xs uppercase tracking-wider shine-button"
                >
                  Book a Ride
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
