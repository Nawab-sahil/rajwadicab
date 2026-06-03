# RAJWADI CAB — MULTIPAGE GENERATION PROMPTS
## Complete prompt set for all 6 pages · Design System v2

---

> **HOW TO USE THIS FILE**
> Each section below is a standalone, copy-paste-ready prompt.
> Paste the prompt (including the pasted design tokens block at top) into Claude or your AI.
> Each prompt is self-contained — no prior context needed.
> Always include the DESIGN TOKENS BLOCK below in every prompt.

---

## ── DESIGN TOKENS BLOCK (include in every prompt) ──────────────

```
FONTS: Cormorant Garamond (serif headings), Outfit (sans body/UI), JetBrains Mono (prices/stats)
Google Fonts link: https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap

ICONS: Tabler Icons webfont — https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css
Use <i class="ti ti-[icon-name]"> — never use emoji in UI components.

CSS VARIABLES:
:root {
  --gold: #C9A96E; --gold-light: #DFC08C;
  --gold-dim: rgba(201,169,110,0.12); --gold-line: rgba(201,169,110,0.20);
  --bg: #07080D; --bg-1: #0C0D14; --bg-2: #10121A;
  --bg-3: #141620; --surface: #181A24;
  --text: #EDE8DF; --text-2: #9B9488; --text-3: #4E4A43;
  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-sans: 'Outfit', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --radius: 10px; --radius-lg: 16px;
  --trans: all 0.28s cubic-bezier(0.4,0,0.2,1);
}

DESIGN RULES:
- Dark luxury theme: bg #07080D base, layered with bg-1/bg-2/bg-3 for depth
- Gold (#C9A96E) is the ONLY accent color — used for CTAs, icons, borders, highlights
- All headings: Cormorant Garamond, font-weight 600, letter-spacing -0.3px
- All body/UI: Outfit weight 300–400
- All prices, stats, IDs: JetBrains Mono
- Eyebrows: Outfit 10px, ALL CAPS, letter-spacing 2.5px, color var(--gold)
- Section pattern: eyebrow → h2 (Cormorant) → p (Outfit 300, var(--text-2))
- Card hover: translateY(-4px) + border-color: var(--gold-line) + box-shadow increase
- Button hover: translateY(-2px) + shadow increase
- No emoji in UI. Use Tabler Icons only.
- Noise texture on body::before (subtle grain, opacity 0.45)
- Radial gold glow on hero section (top-right, rgba(201,169,110,0.07))
- Max content width: 1160px, horizontal padding: 40px desktop / 20px mobile
- Section padding: 80px top/bottom desktop, 60px mobile
- Gold dividers between sections: gradient left→center→right
- Sticky nav: height 64px, backdrop-filter blur(20px), rgba(7,8,13,0.82)
- WhatsApp floating button: bottom-right, #25D366 background
- Fully responsive (3-col desktop → 2-col tablet → 1-col mobile)
```

---

## ═══════════════════════════════════════
## PAGE 1 — HOME PAGE
## ═══════════════════════════════════════

```
[PASTE DESIGN TOKENS BLOCK ABOVE THIS LINE]

Build a complete, production-ready single-file HTML homepage for "Rajwadi Cab" — a premium taxi service in Gujarat, India.

BRAND:
Name: Rajwadi Cab
Tagline: Premium Travel · Gujarat
Meaning: "Rajwadi" = Royal in Gujarati
Target: Tourists, pilgrims, corporate travelers across Gujarat
USP: Verified drivers, zero hidden charges, 24/7 support, local expertise

NAV (sticky, fixed):
- Logo: "Rajwadi Cab" in Cormorant Garamond gold, with sub-label "Premium Travel · Gujarat" in Outfit 9px uppercase
- Links: Routes, Fleet, Destinations, Contact (Outfit 13px, --text-3 color)
- CTA button: "Book a Ride" (primary gold button, 9px 22px padding)
- On mobile: hide links, show hamburger icon (ti-menu-2)

HERO SECTION (100vh, split layout):
Left side content:
  - Badge pill: pulsing green dot + "Gujarat's No.1 Premium Cab" text (gold, uppercase, 11px)
  - H1 (Cormorant 76px desktop): "Travel Gujarat" + line break + "in [italic gold]Royal[/italic] Comfort"
  - Body paragraph (Outfit 300 16px, --text-2): "Handpicked vehicles, police-verified drivers, and transparent pricing. From Dwarka to Somnath, Gir to Statue of Unity — we know every road."
  - Two buttons: Primary "Book Your Ride" (ti-map-pin icon) + Outline "Explore Fleet" (ti-car icon)
  - Stats bar (border-top separator): 4 stats in JetBrains Mono — "10K+" Happy Riders, "500+" Verified Cabs, "4.9★" Avg Rating, "24/7" Support
Right side — Booking Card:
  - Title row: icon + "Quick Booking" + sub "Instant confirmation · No hidden charges"
  - Trip type toggle: One Way / Round Trip / Hourly (3 buttons, active = gold tint)
  - Fields: Pickup Location (ti-current-location), Drop Location (ti-map-pin), Date (ti-calendar) + Time (ti-clock) in 2-col grid, Vehicle Type (ti-car)
  - Full-width gradient gold CTA: "Get Instant Quote" (ti-arrow-right)
  - Trust row below button: 3 small items — Secure booking (ti-shield-check), No hidden fees (ti-receipt), WhatsApp confirm (ti-brand-whatsapp)

TRUST MARQUEE BAR:
Infinite scroll marquee with: Police-Verified Drivers, Zero Hidden Charges, 24/7 Live Support, 4.9 Rating · 2,800+ Reviews, Pan-Gujarat Coverage, WhatsApp Booking, Advance Scheduling, Corporate Packages Available
Each item: Tabler icon + text, --text-3 color, 12px Outfit

ROUTES SECTION (--bg-1 background):
Grid 3 columns × 2 rows = 6 route cards
Each route card: icon wrap (gold bg-dim, ti-map-pin) + route name (bold) + distance/time meta + price (JetBrains Mono, gold, right-aligned)
Routes to include:
  Jamnagar → Dwarka (117 km, 2h 15m, ₹1,299)
  Jamnagar → Gir (180 km, 3h 15m, ₹1,799)
  Jamnagar → Somnath (187 km, 3h 30m, ₹1,899)
  Ahmedabad → Statue of Unity (200 km, 3h 45m, ₹2,099)
  Ahmedabad → Rann of Kutch (340 km, 5h 30m, ₹3,299)
  Rajkot → Vadodara (232 km, 4h, ₹2,499)

FLEET SECTION (--bg base):
3 fleet cards — Standard Sedan, Premium SUV, Luxury Executive
Each card:
  - Visual area (150px height): dark gradient bg, inline SVG car silhouette (stroke gold), badge top-right
  - Body: category label (uppercase, --text-3), car name (Cormorant 20px), description (Outfit 12px), feature tags with Tabler icons, price per km (JetBrains Mono) + "Book Now" button
Vehicles:
  Sedan: Swift Dzire/Amaze, Economy, ₹12/km, AC+Charging+4 Seats
  SUV: Ertiga/XL6, Premium, ₹16/km, AC+Charging+6 Seats, "Best Value" badge
  Executive: Innova Crysta/Hycross, Executive, ₹22/km, AC+WiFi+VIP, "Luxury" badge

DESTINATIONS SECTION (--bg-1):
Asymmetric CSS grid: large card spanning 2 rows on left + 4 smaller cards
Cards: dark gradient bg, emoji as decorative icon (low opacity, centered), destination name (Cormorant), distance/time, optional category pill
Destinations: Dwarka Temple (spiritual), Gir National Park (wildlife), Statue of Unity, Somnath Temple, Rann of Kutch

WHY US SECTION (--bg):
6-item grid (3×2) joined with borders (no gaps — borders between cells)
Each item: numbered (JetBrains Mono, gold dim), icon in rounded square, title, description
Top border reveals gold on hover (height 2px, background gold)
Items: Verified Drivers, Zero Hidden Charges, 24/7 Support, Local Expertise, Advance Scheduling, Corporate Packages

TESTIMONIALS SECTION (--bg-1):
Rating row: big "4.9" (Cormorant 64px) + stars + "2,847 verified reviews" text
3 testimonial cards: stars, quote in Cormorant italic, author row (avatar initials circle, name, role, source badge)
Reviews: Priya Sharma (Ahmedabad, Google), Amit Kumar (Mumbai Corporate, Trustpilot), James Wilson (UK Tourist, App Review)

FAQ SECTION (--bg, centered layout max-width 680px):
5 accordion items — click to open, chevron rotates, border turns gold when open
Questions: booking process, toll charges, cancellation policy, 24/7 operations, driver verification

CONTACT SECTION (--bg-1, 2-col grid):
Left: 4 contact method cards (phone, WhatsApp, email, address) with icon + label + value
Right: contact form — Name, Phone, Message (textarea), Submit button (gold full-width)

FOOTER:
4-col grid: brand column (logo + tagline), Company links, Services links, Legal links
Bottom bar: copyright + social icons (Instagram, Facebook, Twitter)

FLOATING ELEMENT:
WhatsApp button bottom-right (52px circle, #25D366, ti-brand-whatsapp icon white)

Deliver as a single complete .html file with all CSS in <style> tag and JS in <script> tag at bottom. Fully responsive. No external dependencies except Google Fonts and Tabler Icons CDN.
```

---

## ═══════════════════════════════════════
## PAGE 2 — ABOUT PAGE
## ═══════════════════════════════════════

```
[PASTE DESIGN TOKENS BLOCK ABOVE THIS LINE]

Build a complete, production-ready single-file HTML About page for "Rajwadi Cab" — a premium taxi service in Gujarat, India. Same nav and footer as the homepage.

PAGE GOAL: Build deep trust. Tell the brand story with emotion, showcase the team, and make visitors feel confident choosing Rajwadi.

HERO SECTION (60vh, centered text):
- Eyebrow: "Our Story"
- H1 (Cormorant, large): "Born in Gujarat." + line break + "[italic gold]Built for Travelers.[/italic]"
- Body: 2 sentences about founding story — started in Jamnagar 2018, built by a local who knew every road but no one served travelers with genuine care
- NO booking card on this page — just centered hero content
- Subtle decorative: horizontal gold line below hero text

OUR MISSION (2-col layout: large text left, stats right):
Left: mission statement in Cormorant 28px — "We don't just drive you places. We make sure you arrive feeling like you were taken care of." + 2–3 paragraphs of story in Outfit 300
Right: 4 large stat blocks in JetBrains Mono — Founded: 2018, Cities: 12+, Rides Completed: 50,000+, Driver Partners: 500+

OUR VALUES (3-card grid, --bg-1 section):
Cards with top gold border accent:
1. Safety First — icon ti-shield-check — Police-verified, GPS-tracked, zero-compromise on passenger safety
2. Honest Pricing — icon ti-receipt — What you see is what you pay. No tricks, no hidden charges
3. Local Heart — icon ti-map — Every driver is from Gujarat. They know the roads, the culture, and the best chai stops

TIMELINE / JOURNEY SECTION (--bg, alternating layout):
Title: "Our Journey"
Alternating left-right milestones with year badge (JetBrains Mono, gold) and description:
2018 — Founded in Jamnagar with 5 cabs
2019 — Expanded to Rajkot and Ahmedabad
2020 — Launched WhatsApp booking during COVID, helped stranded travelers
2021 — Reached 10,000 rides milestone
2022 — Corporate clients: 50+ companies across Gujarat
2023 — Launched premium Luxury Executive fleet
2024 — 500+ verified driver partners across 12 cities
2026 — Gujarat's most trusted premium cab service

MEET THE FOUNDERS (2-col layout, --bg-1):
2 founder cards: avatar circle (initials, gold), name (Cormorant 20px), title, 2-3 sentence bio
Founder 1: Rajesh Mehta — CEO & Co-Founder — Ex-logistics professional, grew up watching tourists struggle to find reliable rides in Dwarka
Founder 2: Kavita Shah — COO & Co-Founder — Hospitality background, obsessed with customer experience, built the driver training program

WHY DRIVERS LOVE US (--bg, 3-col feature grid):
Title: "Drivers Are Our Partners, Not Just Resources"
3 cards: Fair earnings, Flexible schedule, Training & support

MEDIA / PRESS MENTIONS (--bg-1, simple logo row):
Title: "As Seen In"
Row of 6 text-style "logos" (styled text, not actual images) for: Gujarat Samachar, Times of India (Gujarat), YourStory, Startup Gujarat, Economic Times, Outlook Traveller

FINAL CTA BANNER (dark gold-tinted bg):
"Experience the difference yourself."
Primary button: "Book Your First Ride" + secondary outline: "Explore Our Fleet"

FOOTER: Same as homepage.
FLOATING: WhatsApp button.

Deliver as a single complete .html file. Fully responsive. Same design system.
```

---

## ═══════════════════════════════════════
## PAGE 3 — SERVICES PAGE
## ═══════════════════════════════════════

```
[PASTE DESIGN TOKENS BLOCK ABOVE THIS LINE]

Build a complete, production-ready single-file HTML Services page for "Rajwadi Cab." Same nav and footer as homepage.

PAGE GOAL: Show all service types clearly, help users find the right one for their need, and drive bookings.

HERO (compact, 45vh):
- Eyebrow: "What We Offer"
- H1: "Every Journey. [italic gold]Every Need.[/italic]"
- Body: "From a quick city run to a 5-day Gujarat tour — we have the right ride, at the right price."

SERVICE CATEGORIES (--bg, large cards with icon, 3-col then 2-col):
6 service cards — each with: large Tabler icon (48px, gold), service name (Cormorant 22px), 2-line description, feature list (3 bullet-style items), and "Learn More →" link + "Book Now" button

Services:
1. Outstation Cab (ti-road) — One-way and round trips to destinations across Gujarat. All tolls included. Flexible pick-up times.
   Features: Pre-defined routes with upfront fares · Driver stays with you overnight if needed · Book 30 days in advance
   
2. Airport Transfers (ti-plane) — Stress-free airport pickups and drops. Flight tracking ensures on-time arrivals.
   Features: Flight tracking included · Meet & greet option · Available 24/7 including midnight flights
   
3. City Local (ti-building) — 4-hour or 8-hour packages within any city. Perfect for meetings, shopping, sightseeing.
   Features: Flexible hourly or half-day packages · Multiple stops allowed · AC vehicle, driver waits
   
4. Corporate Travel (ti-briefcase) — Dedicated fleet for businesses. Monthly billing, priority support, named account manager.
   Features: Monthly billing & invoicing · Dedicated fleet with priority booking · GST-compliant invoices
   
5. Tour Packages (ti-map-2) — Curated Gujarat tours with experienced driver-guides. Cultural and religious circuits.
   Features: Pre-planned itineraries · Driver knows the best stops · Accommodation suggestions available
   
6. Wedding & Events (ti-heart) — Premium vehicles for weddings, baraat, and special occasions.
   Features: Luxury fleet for special occasions · Decoration available on request · Bulk booking discounts

HOW IT WORKS (--bg-1, 4-step horizontal flow):
Title: "Booking Takes Under 2 Minutes"
Step 1 (ti-device-mobile): Enter your route and travel details
Step 2 (ti-car): Choose your vehicle and see the upfront price
Step 3 (ti-credit-card): Confirm booking — pay online or cash
Step 4 (ti-check): Driver arrives. You travel in comfort.
Connected with dotted gold line between steps.

PRICING TABLE (--bg, clean comparison table):
Title: "Transparent Pricing"
Table columns: Service Type, Base Fare, Per KM Rate, Includes
Rows:
  Standard Sedan | ₹299 base | ₹12/km | AC, 4 Seats, Tolls
  Premium SUV | ₹399 base | ₹16/km | AC, 6 Seats, Tolls
  Luxury Executive | ₹599 base | ₹22/km | AC, WiFi, Charging, Tolls
  Airport Transfer | Flat ₹799+ | — | Flight tracking, Meet & Greet
  Corporate (monthly) | Custom | ₹10/km | GST invoice, Priority
Table style: dark rows alternating bg / bg-1, gold header row, monospace prices

ADD-ONS SECTION (--bg-1, small tag/chip style):
Title: "Optional Add-ons"
Grid of add-on cards: Child Seat (+₹99), Multi-stop (+₹149), Driver Guide (+₹299/day), Early Morning (4–6am, +₹149), Late Night (11pm–4am, +₹149)

FAQ (3 accordion items specific to services):
- What's included in the per-km rate?
- Can I change my vehicle after booking?
- Is GST invoice available for corporate clients?

BOTTOM CTA BANNER:
"Not sure which service fits your trip?"
Buttons: "Talk to Us on WhatsApp" (green) + "Get a Custom Quote" (gold outline)

FOOTER + WHATSAPP FLOAT.
```

---

## ═══════════════════════════════════════
## PAGE 4 — TOUR PACKAGES PAGE
## ═══════════════════════════════════════

```
[PASTE DESIGN TOKENS BLOCK ABOVE THIS LINE]

Build a complete, production-ready single-file HTML Tour Packages page for "Rajwadi Cab." Same nav and footer.

PAGE GOAL: Inspire travelers with curated Gujarat tours, show itineraries, drive bookings for multi-day packages.

HERO (55vh, immersive):
- Eyebrow: "Guided Tours"
- H1: "Discover Gujarat" + line break + "[italic gold]The Right Way.[/italic]"
- Body: "Curated journeys with experienced local drivers who are part guide, part friend. Every route hand-picked, every stop worth your time."
- Two CTAs: "Browse Packages" (primary) + "Build Custom Tour" (outline)

FEATURED PACKAGES (--bg, 3-col card grid):
6 tour package cards — each with:
  - Visual area (180px): rich dark gradient background, large emoji icon (centered, low opacity 0.3), duration badge top-right (JetBrains Mono, gold)
  - Package name (Cormorant 20px)
  - Short description (Outfit 12px, --text-2)
  - Route chips (small pills showing stop names)
  - Key info row: duration, passengers, vehicle type (3 icon+text items)
  - Price (JetBrains Mono, gold, "Starting ₹X,XXX")
  - "View Itinerary" + "Book Package" buttons

Packages:
1. "Dwarka Divine" — 2 Days/1 Night — Jamnagar → Dwarka → Bet Dwarka → Nageshwar → Jamnagar — Spiritual pilgrimage — ₹3,499 (Sedan)
2. "Gir Wildlife Escape" — 2 Days/1 Night — Jamnagar → Gir Safari → Somnath Temple → Jamnagar — Wildlife + Spiritual — ₹4,299 (SUV)
3. "Saurashtra Circuit" — 4 Days/3 Nights — Jamnagar → Dwarka → Somnath → Gir → Rajkot → Jamnagar — Full Saurashtra coverage — ₹8,999 (SUV)
4. "Rann of Kutch Explorer" — 3 Days/2 Nights — Ahmedabad → Bhuj → Mandvi → White Rann → Ahmedabad — Desert + Culture — ₹6,499 (SUV)
5. "Statue of Unity Day Trip" — 1 Day — Ahmedabad → Kevadia → Statue of Unity → Ahmedabad — Landmark visit — ₹2,299 (Sedan)
6. "Complete Gujarat Grand Tour" — 7 Days/6 Nights — Ahmedabad → Vadodara → Somnath → Gir → Dwarka → Kutch → Ahmedabad — Best of Gujarat — ₹17,999 (Luxury SUV)

SAMPLE ITINERARY (--bg-1, accordion/expandable):
Title: "Sample: Saurashtra Circuit (4 Days)"
Day-by-day expandable cards:
Day 1: Jamnagar departure at 7am → Dwarka Temple (arrive 9:30am) → Bet Dwarka beach → Nageshwar Temple → Dwarka stay
Day 2: Dwarka → Somnath Temple (2.5h) → Somnath beach → Veraval fish market → Somnath stay
Day 3: Somnath → Gir National Park Safari (book in advance) → Lion sighting trails → Gir stay
Day 4: Gir → Rajkot city tour (Watson Museum, Rotary Dolls Museum) → Jamnagar return

WHAT'S INCLUDED (--bg, 2-col grid):
Left: "What's Included" — 8 green checkmark items
Right: "Not Included" — 5 red cross items
Included: Vehicle & fuel, Driver charges, Tolls & parking, All taxes, 24/7 support, Basic route planning, Entry fee guidance, WhatsApp updates
Not included: Hotel accommodation, Entry fees, Meals, Personal expenses, Flight/train tickets

DESTINATION HIGHLIGHTS (--bg-1, horizontal scroll cards):
Mini destination cards showing all stops across packages:
Dwarka, Somnath, Gir, Statue of Unity, Rann of Kutch, Bhuj, Vadodara, Rajkot, Mandvi Beach, Gondal Palace

CUSTOM TOUR BUILDER (--bg, prominent section):
Title: "Can't Find Your Perfect Tour?"
Subtitle: "Tell us where you want to go — we'll build a custom itinerary and quote within 2 hours."
Form: Departure city (dropdown), Destinations in mind (text), Number of days, No. of passengers, Budget range, Preferred dates → "Request Custom Package" button (full-width gold)

FOOTER + WHATSAPP FLOAT.
```

---

## ═══════════════════════════════════════
## PAGE 5 — BOOKING PAGE
## ═══════════════════════════════════════

```
[PASTE DESIGN TOKENS BLOCK ABOVE THIS LINE]

Build a complete, production-ready single-file HTML Booking page for "Rajwadi Cab." Same nav and footer. This is the highest-conversion page — design every element for clarity and trust.

PAGE GOAL: Guide the user step-by-step through a complete booking. Show live fare estimate. Build maximum trust at point of payment.

LAYOUT: 2-column — booking form left (wider), fare summary sidebar right (sticky).

HERO (compact, 30vh, no booking card):
- Eyebrow: "Book Your Ride"
- H1: "Fast. [italic gold]Transparent.[/italic] Reliable."
- Body: "Fill in your details below. See the exact price before you confirm — no surprises."

MULTI-STEP BOOKING FORM (left column, --bg-2 card):
Progress indicator at top: 3 steps — Journey Details → Choose Vehicle → Confirm Booking
Step indicators: numbered circles (active = gold filled, completed = gold check, upcoming = dim)

STEP 1 — JOURNEY DETAILS:
Trip type toggle: One Way / Round Trip / Hourly (pill toggle, gold active state)
Fields (styled inputs, --bg-3 background):
  - Pickup Location (ti-current-location, placeholder "Enter city, area or hotel")
  - Drop Location (ti-map-pin, placeholder "Enter destination")
  - Pickup Date (ti-calendar, date input)
  - Pickup Time (ti-clock, time input)
  - Return Date (ti-calendar, shown only for Round Trip)
  - No. of Passengers (ti-users, number 1–7)
  - Special Requests (ti-notes, textarea optional)
"Check Availability →" button (primary, full-width)

STEP 2 — CHOOSE VEHICLE (shown after step 1):
3 vehicle option cards in vertical list, radio-select style:
  Each: large left area (vehicle SVG icon), name, description, feature tags, price (JetBrains Mono), right radio circle
  Active card: gold border, gold-dim background
  Sedan ₹12/km · SUV ₹16/km · Luxury ₹22/km
"Continue to Confirm →" button

STEP 3 — CONFIRM & PAY:
Passenger details: Name, Phone, Email (3 fields)
Coupon code field with "Apply" button
Payment method selection: Pay on Arrival (cash icon) / Pay Online (card icon) — two large toggle cards
Terms checkbox: "I agree to the cancellation policy and terms of service"
Large gold CTA: "Confirm Booking" button
Trust icons below: Lock icon "Secure", Shield "Verified", WhatsApp "Instant Confirmation"

RIGHT STICKY SIDEBAR — FARE SUMMARY:
Card titled "Your Fare Estimate"
Journey summary: From → To
Distance estimate (JetBrains Mono)
Breakdown table:
  Base fare: ₹299
  Distance fare: ₹XXX
  Toll & taxes: Included
  Driver allowance: Included
  ─────────────
  Total: ₹X,XXX (large, gold, JetBrains Mono)
"Price is final — no extras at destination" assurance line
4 trust badges in 2×2 grid: ti-shield-check Verified Drivers, ti-receipt No Hidden Charges, ti-clock On-Time Guarantee, ti-headset 24/7 Support

BELOW THE FORM — TRUST SECTION:
3-col feature strip: "Free Cancellation" / "Instant Confirmation" / "Cash or Online Payment"

FAQ (3 short items below):
- When will I receive confirmation?
- What if my driver is late?
- Can I book for someone else?

FOOTER + WHATSAPP FLOAT.
```

---

## ═══════════════════════════════════════
## PAGE 6 — CONTACT PAGE
## ═══════════════════════════════════════

```
[PASTE DESIGN TOKENS BLOCK ABOVE THIS LINE]

Build a complete, production-ready single-file HTML Contact page for "Rajwadi Cab." Same nav and footer.

PAGE GOAL: Provide multiple ways to reach Rajwadi. Feel welcoming and fast — "we're real people, we respond fast."

HERO (compact, 40vh, centered):
- Eyebrow: "Get in Touch"
- H1: "We're Here. [italic gold]Always.[/italic]"
- Body: "Call, WhatsApp, email, or fill the form. Our team typically responds within 15 minutes."
- Trust badge row: 4 small pills — "Avg. response: 15 min", "Available 24/7", "WhatsApp preferred", "Hindi & Gujarati spoken"

CONTACT CHANNELS (--bg-1, 4 large cards in 2×2 grid):
Each card: icon (large, 48px, in gold dim rounded box), channel name (Cormorant 20px), description, value/link, CTA button

Card 1 — Phone (ti-phone):
  "Call Us Anytime"
  Available 24/7, even during Navratri and festival seasons.
  +91 98765 43210
  Button: "Call Now" (outline)

Card 2 — WhatsApp (ti-brand-whatsapp, green tint):
  "WhatsApp Us"
  Fastest way to get a quote or book a ride. We respond within minutes.
  +91 98765 43210
  Button: "Open WhatsApp" (green background #25D366, white text)

Card 3 — Email (ti-mail):
  "Email Support"
  For detailed queries, corporate inquiries, and billing questions.
  support@rajwadicab.com
  Button: "Send Email" (outline)

Card 4 — Office (ti-building):
  "Visit Our Office"
  Walk in during office hours — Mon to Sat, 9am to 7pm.
  Plot 12, Industrial Estate, Jamnagar, Gujarat — 361001
  Button: "Get Directions" (outline)

CONTACT FORM (--bg, 2-col with form left, info right):
Left — Full contact form:
  Name, Phone, Email (row of 2), Subject (dropdown: General Inquiry / Booking Help / Corporate / Complaint / Partnership), Message (textarea 6 rows), Submit button gold full-width

Right — Additional info card:
  "Before you write, check these" heading
  Quick FAQ — 4 items in small accordion:
    What is your service area?
    Can I book for someone else?
    Do you provide GST invoices?
    What's the best way to reach you urgently?
  
  Below FAQ: Social media links (Instagram, Facebook, Twitter) in 3 horizontal cards with icon + handle

OFFICE INFO SECTION (--bg-1, 3-col):
Card 1 — Head Office:
  Address: Plot 12, GIDC Industrial Estate, Jamnagar – 361001
  Hours: Mon–Sat 9am–7pm
  
Card 2 — Operations Hub:
  Address: Near Rajkot Airport, Rajkot – 360004
  Hours: 24/7 Dispatch

Card 3 — Ahmedabad Desk:
  Address: Near Maninagar Station, Ahmedabad – 380008
  Hours: Mon–Sat 8am–8pm

FEEDBACK SECTION (--bg, centered max-width 500px):
"Share Your Experience"
5-star rating selector (clickable stars, gold on hover/select)
Textarea: "Tell us how your ride was..."
Submit button: "Submit Feedback"

BOTTOM TRUST BANNER (subtle dark gold tint bg):
5 trust icons in a row with text: Verified Business, GSTIN Registered, Insurance Covered, 5+ Years Experience, Gujarat-based Team

FOOTER + WHATSAPP FLOAT.
```

---

## ═══════════════════════════════════════
## SHARED COMPONENTS (reference for all pages)
## ═══════════════════════════════════════

### NAV (same across all pages)
```
Sticky fixed nav, height 64px, backdrop-filter blur(20px), bg rgba(7,8,13,0.82), border-bottom 1px solid var(--gold-line)
Logo: "Rajwadi Cab" Cormorant Garamond gold 22px, sub "Premium Travel · Gujarat" Outfit 9px uppercase --text-3
Links: Outfit 13px --text-3 → hover gold | active page link: gold color
CTA: "Book a Ride" primary button 9px 22px padding
Mobile: hamburger ti-menu-2, slide-in drawer from right
```

### FOOTER (same across all pages)
```
bg var(--bg), border-top 1px solid var(--gold-line), padding 48px 40px 24px
4-col grid: Brand | Company links | Services links | Legal links
Brand col: "Rajwadi Cab" Cormorant gold 22px + tagline Outfit 300 12px --text-3
Col headings: Outfit 10px ALL CAPS letter-spacing 2px --text-2
Links: Outfit 12px 300 --text-3 → hover gold, 8 lines each
Bottom bar: copyright left + social icons right (Instagram, Facebook, Twitter in 32px bordered rounded squares)
```

### WHATSAPP FLOAT (every page)
```
Position: fixed bottom-right 28px, z-index 300
52px circle, background #25D366, box-shadow 0 6px 24px rgba(37,211,102,0.4)
Icon: ti-brand-whatsapp white 24px
Hover: transform scale(1.08)
Title attribute: "Book via WhatsApp"
```

### GOLD SECTION DIVIDER (between sections)
```html
<div style="height:1px; background:linear-gradient(to right,transparent,rgba(201,169,110,0.20),transparent); max-width:1160px; margin:0 auto;"></div>
```

---

## ═══════════════════════════════════════
## QUICK GENERATION GUIDE
## ═══════════════════════════════════════

To generate any page:

1. Copy the **DESIGN TOKENS BLOCK** at the top of this file
2. Copy the specific **PAGE PROMPT** you want
3. Combine them: paste Tokens Block first, then Page Prompt, into Claude
4. Say: "Generate this as a single complete HTML file"

To generate all pages as a website:
- Generate each page individually
- Make sure nav links point to: index.html, about.html, services.html, tours.html, booking.html, contact.html
- Each page links back to the others via the sticky nav

Page file names:
  index.html       → Home Page
  about.html       → About Page
  services.html    → Services Page
  tours.html       → Tour Packages Page
  booking.html     → Booking Page
  contact.html     → Contact Page

---

*Rajwadi Cab Multipage Prompt File · v2 · June 2026*
*Design System: Cormorant Garamond + Outfit + JetBrains Mono · Gold #C9A96E on Dark #07080D*