import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const cormorant = Cormorant_Garamond({
  variable: "--font-family-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-family-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-family-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Rajwadi Cab | Premium Taxi & Tour Booking Service in Gujarat",
  description: "Experience Gujarat like royalty. Book premium taxis, outstation outlays, local tours, and airport transfers across Dwarka, Somnath, Gir Forest, and Statue of Unity with 24/7 support and transparent pricing.",
  keywords: "Rajwadi Cab, Premium taxi booking Gujarat, Outstation cab Dwarka Somnath, Taxi service Ahmedabad, Luxury cab service Gujarat, Tourist taxi Gujarat, Somnath tour cab",
  authors: [{ name: "Rajwadi Cab Services" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${outfit.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text font-sans selection:bg-gold-line selection:text-gold">
        <Header />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
