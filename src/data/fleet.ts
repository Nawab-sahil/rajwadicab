export interface Vehicle {
  id: string;
  name: string;
  type: string;
  tagline: string;
  image: string;
  passengers: number;
  useCase: string;
  hourlyRate: number;
  journeyRate: number;
  isCustomQuote?: boolean;
  features: string[];
}

export const fleetData: Vehicle[] = [
  {
    id: "sedan-premium",
    name: "Sedan Premium",
    type: "Mercedes C-Class or equivalent",
    tagline: "Perfect for business travel, airport transfers, and comfortable short trips.",
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800",
    passengers: 4,
    useCase: "Business & Airport transfers",
    hourlyRate: 899,
    journeyRate: 2499,
    features: [
      "Climate Control AC",
      "Complimentary High-speed WiFi",
      "Mobile Charging Ports",
      "Professional Uniformed Driver",
      "4 Passenger Capacity"
    ]
  },
  {
    id: "suv-comfort",
    name: "SUV Comfort",
    type: "Mahindra XUV / Toyota Fortuner",
    tagline: "Ideal for family outings, group travel, and scenic outstation routes.",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    passengers: 6,
    useCase: "Family travel & Scenic routes",
    hourlyRate: 1299,
    journeyRate: 3299,
    features: [
      "Dual Climate Control AC",
      "Generous Luggage Space",
      "Complimentary High-speed WiFi",
      "Mobile Charging Ports",
      "Professional Uniformed Driver",
      "6 Passenger Capacity"
    ]
  },
  {
    id: "luxury-executive",
    name: "Luxury Executive",
    type: "BMW 7-Series / Mercedes S-Class",
    tagline: "VIP treatment with ultimate comfort and premium on-board amenities.",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800",
    passengers: 4,
    useCase: "VIP Travel & Executive Comfort",
    hourlyRate: 1799,
    journeyRate: 4999,
    features: [
      "Executive Leather Seating",
      "Premium Sound & Media system",
      "Bottled Water & Refreshments",
      "Complimentary High-speed WiFi",
      "Elite Multi-lingual Driver",
      "4 Passenger Capacity"
    ]
  },
  {
    id: "group-coach",
    name: "Group Coach",
    type: "12-15 Passenger Luxury Minibus",
    tagline: "Spacious luxury transport for corporate teams and tour groups.",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800",
    passengers: 15,
    useCase: "Corporate & Group Excursions",
    hourlyRate: 2499,
    journeyRate: 8999,
    isCustomQuote: true,
    features: [
      "Spacious Standing Height Layout",
      "Individual Reclining Seats",
      "Group Entertainment system",
      "Massive Luggage Compartment",
      "Expert Tourist Guide Driver",
      "12-15 Passenger Capacity"
    ]
  }
];
