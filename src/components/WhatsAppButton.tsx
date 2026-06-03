"use client";

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/919876543210?text=Hello%2C%20I%20would%20like%20to%20book%20a%20premium%20cab%20with%20Rajwadi%20Cab.";

  return (
    <div className="fixed bottom-[28px] right-[28px] z-[300] flex items-center group">
      {/* Tooltip */}
      <div className="mr-3 opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 bg-bg-2 text-text text-xs px-3 py-2 rounded-lg font-medium shadow-[0_4px_12px_rgba(0,0,0,0.5)] whitespace-nowrap border border-gold-line">
        Book via WhatsApp
      </div>

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Book via WhatsApp"
        className="whatsapp-float flex items-center justify-center w-[52px] h-[52px] bg-[#25D366] hover:bg-[#20ba5a] rounded-full text-white shadow-[0_6px_24px_rgba(37,211,102,0.4)] transition-all duration-200 hover:scale-108 hover:shadow-[0_10px_32px_rgba(37,211,102,0.6)] active:scale-95 cursor-pointer"
        aria-label="Book ride on WhatsApp"
      >
        <i className="ti ti-brand-whatsapp text-2xl"></i>
      </a>
    </div>
  );
}
