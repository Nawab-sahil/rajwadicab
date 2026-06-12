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
    { name: "Outstation Cabs", href: "/services" },
    { name: "Airport Transfers", href: "/services" },
    { name: "City Local", href: "/services" },
    { name: "Corporate Travel", href: "/services" },
    { name: "Tour Packages", href: "/tour-packages" },
    { name: "Wedding & Events", href: "/services" },
  ];

  const contactInfo = [
    { icon: "ti-phone", text: "+91 78745 67111", href: "tel:+917874567111" },
    { icon: "ti-brand-whatsapp", text: "WhatsApp Dispatch", href: "https://wa.me/917874567111?text=Hello%2C%20I%20would%20like%20to%20book%20a%20premium%20cab%20with%20Rajwadi%20Cab." },
    { icon: "ti-mail", text: "support@rajwadicab.com", href: "mailto:support@rajwadicab.com" },
    { icon: "ti-map-pin", text: "Kuber Building, opposite Joggers Park Road, Park Colony, Jamnagar, Gujarat 361002", href: "/contact" },
  ];


  return (
    <footer className="bg-bg border-t border-gold-line/20 pt-16 pb-8 px-5 md:px-10 relative overflow-hidden bg-gradient-to-b from-bg-1 via-bg to-[#030406]">
      {/* Ambient background bottom lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-navy/15 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[200px] bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-[1160px] mx-auto relative z-10">
        {/* Footer CTA Banner */}
        <div className="glass-panel p-8 md:p-10 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8 border border-gold-line/30 relative overflow-hidden group">
          <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-navy/25 rounded-full filter blur-[80px] pointer-events-none group-hover:bg-navy/35 transition-all duration-750" />
          
          <div className="space-y-2 lg:max-w-xl text-center lg:text-left">
            <span className="eyebrow !mb-1">Instant Chauffeur Booking</span>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-text leading-tight">
              Ready to ride premium? Book in seconds.
            </h3>
            <p className="font-sans text-[11px] md:text-xs text-text-2 font-light max-w-lg leading-relaxed">
              Experience the standard of Gujarat's most reliable travel team. Chauffeur credentials are sent instantly. 24/7 client dispatch.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto shrink-0 z-10">
            <a
              href="tel:+917874567111"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-gold/30 bg-bg-2/80 text-gold hover:text-white hover:border-gold hover:bg-navy/40 transition-all duration-300 font-sans text-xs font-semibold uppercase tracking-wider shadow-md active:scale-97"
            >
              <i className="ti ti-phone text-sm"></i>
              <span>Call Dispatch</span>
            </a>
            
            <a
              href="https://wa.me/917874567111?text=Hello%2C%20I%20would%20like%20to%20book%20a%20premium%20cab%20with%20Rajwadi%20Cab."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-gold hover:bg-gold-light text-bg-1 font-sans text-xs font-bold uppercase tracking-wider shadow-lg shadow-gold/15 transition-all duration-300 active:scale-97 shine-button"
            >
              <i className="ti ti-brand-whatsapp text-base"></i>
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex flex-col select-none group w-fit">
              <span className="font-serif text-2xl font-semibold tracking-tight text-gold group-hover:text-gold-light transition-colors leading-none">
                Rajwadi Cab
              </span>
              <span className="font-sans text-[9px] font-semibold tracking-[2px] uppercase text-text-3 group-hover:text-text-2 transition-colors mt-1">
                Premium Travel · Gujarat
              </span>
            </Link>
            <p className="text-text-3 text-[12px] leading-relaxed font-sans font-light max-w-sm">
              Rajwadi Cab is Jamnagar's ultimate high-end travel service. We curate premier inter-city outstation commutes, airport protocols, and heritage tours with professional chauffeurs and an immaculate fleet.
            </p>
            
            {/* Quick trust tag */}
            <div className="flex items-center space-x-2 pt-2 text-[10px] uppercase font-bold tracking-widest text-text-2">
              <span className="pulsing-dot" />
              <span>Chauffeurs Active Across Gujarat</span>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] font-bold tracking-[2px] text-text-2 uppercase">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-text-3 hover:text-gold hover:translate-x-1 transition-all duration-300 text-[12px] font-sans font-light inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] font-bold tracking-[2px] text-text-2 uppercase">
              Our Services
            </h4>
            <ul className="space-y-3">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-text-3 hover:text-gold hover:translate-x-1 transition-all duration-300 text-[12px] font-sans font-light inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] font-bold tracking-[2px] text-text-2 uppercase">
              Contact Desk
            </h4>
            <ul className="space-y-3">
              {contactInfo.map((info, idx) => (
                <li key={idx} className="flex items-start space-x-2.5">
                  <i className={`ti ${info.icon} text-gold text-sm mt-0.5 shrink-0`} />
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-text-3 hover:text-gold transition-colors text-[12px] font-sans font-light leading-snug break-all"
                    >
                      {info.text}
                    </a>
                  ) : (
                    <span className="text-text-3 text-[12px] font-sans font-light leading-snug">
                      {info.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gold-line/20 pt-8 mt-12 grid grid-cols-1 md:grid-cols-3 items-center gap-6 text-xs text-text-2 font-sans">
          {/* Left Column: Copyright */}
          <div className="text-center md:text-left opacity-80">
            <span>© {currentYear} Rajwadi Cab Services Pvt. Ltd. All rights reserved.</span>
          </div>

          {/* Middle Column: Developer Signature */}
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-[10px] uppercase tracking-wider text-text-3 font-semibold">Designed & Developed By</span>
            <a
              href="https://nawabsahil.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors font-semibold"
            >
              Nawab Sahil
            </a>
          </div>

          {/* Right Column: Social Icons */}
          <div className="flex justify-center md:justify-end space-x-3 shrink-0">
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
                className="w-9 h-9 rounded-full border border-gold-line/45 flex items-center justify-center text-text-2 hover:text-gold hover:border-gold hover:bg-gold-dim transition-all duration-300 hover:-translate-y-1 hover:rotate-[360deg] shadow-sm"
                aria-label="Social Link"
              >
                <i className={`ti ${icon} text-sm`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
