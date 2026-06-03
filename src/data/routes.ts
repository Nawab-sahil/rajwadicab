export interface Route {
  id: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  price: number;
  isCustomQuote?: boolean;
}

export const routesData: Route[] = [
  {
    id: "dwarka-somnath",
    from: "Dwarka",
    to: "Somnath",
    distance: "187 km",
    duration: "3h 30m",
    price: 2499
  },
  {
    id: "ahmedabad-sou",
    from: "Ahmedabad",
    to: "Statue of Unity",
    distance: "220 km",
    duration: "4h 00m",
    price: 2799
  },
  {
    id: "jamnagar-gir",
    from: "Jamnagar",
    to: "Gir Forest",
    distance: "180 km",
    duration: "3h 15m",
    price: 2349
  },
  {
    id: "rajkot-ahmedabad",
    from: "Rajkot",
    to: "Ahmedabad",
    distance: "220 km",
    duration: "4h 00m",
    price: 2699
  },
  {
    id: "ahmedabad-airport",
    from: "Ahmedabad",
    to: "Airport VIP Transfer",
    distance: "30 km",
    duration: "0h 45m",
    price: 1499
  },
  {
    id: "corporate-outstation",
    from: "Corporate Outstation",
    to: "Custom Routing",
    distance: "Flexible",
    duration: "Custom Time",
    price: 0,
    isCustomQuote: true
  }
];
