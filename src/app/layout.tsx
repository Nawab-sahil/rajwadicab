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
  title: "Rajwadi Cab | Premium Cab Service in Jamnagar, Gujarat",
  description: "Jamnagar's leading luxury taxi and tour booking service. Experience Gujarat like royalty. Book premium outstation taxis, local chauffeur rides, and airport transfers from Jamnagar to Dwarka, Somnath, Gir, and Ahmedabad.",
  keywords: "Rajwadi Cab, Cab service in Jamnagar, Taxi in Jamnagar, Jamnagar outstation taxi, Jamnagar to Dwarka cab, Jamnagar to Somnath taxi, Premium taxi service Gujarat, Luxury taxi Jamnagar, Jamnagar car rental",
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
