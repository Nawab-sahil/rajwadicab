export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  distance: string;
  duration: string;
  experience: string;
}

export const destinationsData: Destination[] = [
  {
    id: "dwarka",
    name: "Dwarka Temple",
    description: "Spiritual landmark, ancient architecture on the edge of the Arabian Sea.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&q=80&w=800",
    distance: "12 km from Jamnagar",
    duration: "20 mins",
    experience: "Spiritual & Architectural"
  },
  {
    id: "somnath",
    name: "Somnath Temple",
    description: "Sacred coastal temple pilgrimage site, standing resilient through the ages.",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    distance: "187 km away",
    duration: "3h 30m",
    experience: "Heritage & Coastal Pilgrimage"
  },
  {
    id: "statue-of-unity",
    name: "Statue of Unity",
    description: "The world's tallest statue, dedicated to visionary leader Sardar Patel.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800",
    distance: "220 km away",
    duration: "4h 00m",
    experience: "Modern Wonder & Scenic"
  },
  {
    id: "gir",
    name: "Gir National Park",
    description: "The sole home of the majestic Asiatic Lion in the wild.",
    image: "https://images.unsplash.com/photo-1614027121459-04dfd099d9b6?auto=format&fit=crop&q=80&w=800",
    distance: "180 km away",
    duration: "3h 15m",
    experience: "Wildlife & Safari Adventure"
  },
  {
    id: "kutch",
    name: "Kutch Desert",
    description: "The breathtaking Rann of Kutch white salt desert, a visual marvel.",
    image: "https://images.unsplash.com/photo-1599577180570-740336b2a8d5?auto=format&fit=crop&q=80&w=800",
    distance: "320 km away",
    duration: "5h 00m",
    experience: "Cultural Festival & Scenic Desert"
  },
  {
    id: "rajkot",
    name: "Rajkot City Tour",
    description: "Vibrant city culture, historic landmarks, and exquisite Gujarati cuisine.",
    image: "https://images.unsplash.com/photo-1588598126707-4299c2d1b068?auto=format&fit=crop&q=80&w=800",
    distance: "220 km away",
    duration: "4h 00m",
    experience: "Urban Heritage & Local Culture"
  }
];
