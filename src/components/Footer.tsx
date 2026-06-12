"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "#" },
    { name: "Press & Media", href: "#" },
    { name: "Blog & Travel Tips", href: "#" },
  ];

  const servicesLinks = [
    { name: "Outstation Cab", href: "/services" },
    { name: "Airport Transfers", href: "/services" },
    { name: "City Local", href: "/services" },
    { name: "Corporate Travel", href: "/services" },
    { name: "Tour Packages", href: "/tour-packages" },
    { name: "Wedding & Events", href: "/services" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms & Conditions", href: "#" },
    { name: "Cancellation Policy", href: "/services" },
    { name: "Refund Policy", href: "#" },
  ];

  return (
    <footer className="bg-bg border-t border-gold-line pt-12 pb-6 px-5 md:px-10 relative overflow-hidden">
      {/* Ambient background bottom light */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[250px] bg-gold/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-[1160px] mx-auto relative z-10">
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex flex-col select-none group w-fit">
              <span className="font-serif text-2xl font-semibold tracking-tight text-gold group-hover:text-gold-light transition-colors">
                Rajwadi Cab
              </span>
              <span className="font-sans text-[9px] font-medium tracking-[2.5px] uppercase text-text-3 group-hover:text-text-2 transition-colors mt-0.5">
                Premium Travel · Gujarat
              </span>
            </Link>
            <p className="text-text-3 text-[12px] leading-relaxed font-sans font-light max-w-sm">
              Experience Gujarat Like Royalty. Premium, reliable taxi journeys across Dwarka, Somnath, Ahmedabad, and beyond.
            </p>
          </div>

          {/* Company Links */}
          <div className="space-y-4.5">
            <h4 className="font-sans text-[10px] font-semibold tracking-[2px] text-text-2 uppercase">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-text-3 hover:text-gold transition-colors text-[12px] font-sans font-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-4.5">
            <h4 className="font-sans text-[10px] font-semibold tracking-[2px] text-text-2 uppercase">
              Services
            </h4>
            <ul className="space-y-2.5">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-text-3 hover:text-gold transition-colors text-[12px] font-sans font-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-4.5">
            <h4 className="font-sans text-[10px] font-semibold tracking-[2px] text-text-2 uppercase">
              Legal
            </h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-text-3 hover:text-gold transition-colors text-[12px] font-sans font-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Developer Signature Block */}
        <div className="pt-8 border-t border-gold-line/10 mt-10 text-center">
          <span className="font-sans text-[9px] font-semibold tracking-[4px] uppercase text-text-3 block">
            Designed & Developed By
          </span>
          <a
            href="https://nawabsahil.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-serif text-2xl font-medium tracking-wide text-gold hover:text-gold-light mt-2 transition-all duration-300 hover:scale-[1.03]"
          >
            Nawab Sahil
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gold-line/30 pt-6 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          {/* Copyright */}
          <div className="text-text-3 text-[11px] font-sans font-light text-center sm:text-left">
            © {currentYear} Rajwadi Cab Services Pvt. Ltd. All rights reserved.
          </div>

          {/* Social Icons */}
          <div className="flex space-x-2.5">
            {[
              { icon: "ti-brand-instagram", href: "https://instagram.com" },
              { icon: "ti-brand-facebook", href: "https://facebook.com" },
              { icon: "ti-brand-x", href: "https://x.com" },
            ].map(({ icon, href }, idx) => (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-gold-line/50 flex items-center justify-center text-text-3 hover:text-gold hover:border-gold hover:bg-gold-dim transition-all duration-300 hover:-translate-y-0.5"
                aria-label="Social Link"
              >
                <i className={`ti ${icon} text-base`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
