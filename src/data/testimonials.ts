export interface Testimonial {
  id: string;
  rating: number;
  quote: string;
  author: string;
  role: string;
  platform: 'Google' | 'Trustpilot' | 'App Store' | 'Google Play';
}

export const testimonialsData: Testimonial[] = [
  {
    id: "testimonial-1",
    rating: 5,
    quote: "Booked Rajwadi for my parents' temple trip. Driver was polite, car was spotless, pricing was honest. Perfect experience!",
    author: "Priya Sharma",
    role: "Tourist (Ahmedabad)",
    platform: "Google"
  },
  {
    id: "testimonial-2",
    rating: 5,
    quote: "Corporate team used them for a 4-day Statue of Unity trip. Impeccable service, on-time every time. Highly recommended!",
    author: "Amit Kumar",
    role: "Corporate Travel Manager",
    platform: "Trustpilot"
  },
  {
    id: "testimonial-3",
    rating: 5,
    quote: "Airport transfer was seamless. Driver was waiting with name board, navigation was perfect, car was premium. Worth every rupee.",
    author: "Sarah Desai",
    role: "Business Traveler",
    platform: "App Store"
  },
  {
    id: "testimonial-4",
    rating: 5,
    quote: "Local expertise showed! Driver recommended amazing Gir spots we wouldn't have found. Felt like having a guide + driver.",
    author: "James Wilson",
    role: "International Tourist",
    platform: "Google"
  },
  {
    id: "testimonial-5",
    rating: 5,
    quote: "No surge pricing tricks, no negotiations, just fair rate and excellent service. This is how taxis should work.",
    author: "Dr. Vikram Patel",
    role: "Regular Customer",
    platform: "Trustpilot"
  },
  {
    id: "testimonial-6",
    rating: 5,
    quote: "Somnath trip with family. Driver was professional, kids felt safe, WiFi in car was bonus! Best choice for Gujarat travel.",
    author: "Neha Joshi",
    role: "Family Traveler",
    platform: "Google Play"
  }
];
