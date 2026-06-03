# RAJWADI CAB — Design System v2
## Premium Taxi Platform · Gujarat · 2026

---

## DESIGN PHILOSOPHY

Rajwadi Cab is **luxury-minimalist** — the royal heritage of Gujarat expressed through restraint, not ornamentation. Every decision removes noise to let the brand breathe. Inspired by Stripe, Linear, and Airbnb Luxe.

> "Premium is not about adding more. It's about adding only what matters."

---

## PART 1 — COLOR TOKENS

```css
:root {
  /* Core Brand */
  --gold:        #C9A96E;   /* Primary CTA, accents, highlights */
  --gold-light:  #DFC08C;   /* Hover state for gold elements */
  --gold-dim:    rgba(201,169,110,0.12);  /* Subtle backgrounds */
  --gold-line:   rgba(201,169,110,0.20);  /* Borders, dividers */

  /* Backgrounds (layered dark) */
  --bg:          #07080D;   /* Page base — deepest dark */
  --bg-1:        #0C0D14;   /* Alternate sections */
  --bg-2:        #10121A;   /* Cards, panels */
  --bg-3:        #141620;   /* Input fields, nested surfaces */
  --surface:     #181A24;   /* Elevated cards */

  /* Text */
  --text:        #EDE8DF;   /* Primary — warm off-white */
  --text-2:      #9B9488;   /* Secondary — muted warm grey */
  --text-3:      #4E4A43;   /* Tertiary — labels, captions */

  /* Accent */
  --navy:        #0F2847;   /* Trust/stability use cases */
  --success:     #4CAF7A;   /* Confirmations, success states */
  --danger:      #B85C3F;   /* Warnings, errors */
}
```

### Why This Palette
- **No generic taxi red/orange** — avoids commodity perception
- **Warm gold over bright yellow** — evokes Gujarat's Rajwadi heritage without being kitsch
- **Layered dark backgrounds** — creates visual depth without gradients
- **Off-white text** — softer on eyes, more premium than pure white

---

## PART 2 — TYPOGRAPHY

### Font Stack

| Role | Font | Weights | Source |
|------|------|---------|--------|
| **Display / Headings** | Cormorant Garamond | 400, 600, 700 | Google Fonts |
| **Body / UI** | Outfit | 300, 400, 500, 600 | Google Fonts |
| **Mono / Numbers** | JetBrains Mono | 400, 500 | Google Fonts |

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

```css
--font-serif: 'Cormorant Garamond', Georgia, serif;
--font-sans:  'Outfit', sans-serif;
--font-mono:  'JetBrains Mono', monospace;
```

### Type Scale

```
Hero / Display:
  Mobile:  48px / line-height 1.08 / weight 600
  Desktop: clamp(48px, 5.5vw, 76px)
  Font: Cormorant Garamond
  Letter-spacing: -0.5px

Section H2:
  Mobile:  32px / line-height 1.1
  Desktop: clamp(32px, 3.5vw, 46px)
  Font: Cormorant Garamond / weight 600

Card Title / H3:
  20px / line-height 1.3 / weight 600
  Font: Cormorant Garamond

Body Large:
  16px / line-height 1.75 / weight 300
  Font: Outfit
  Letter-spacing: 0.2px

Body Regular:
  15px / line-height 1.6 / weight 400
  Font: Outfit

Label / Eyebrow:
  10–11px / weight 500–600
  Letter-spacing: 1.5–2.5px
  Text-transform: UPPERCASE
  Font: Outfit

Caption:
  12px / line-height 1.6 / weight 300
  Color: --text-3

Monospace (prices, IDs, stats):
  Font: JetBrains Mono
  Weight: 400–500
```

### Typography Rules
- Use **Cormorant Garamond italic** for emotional/brand emphasis (`<em>Royal</em>`)
- Reserve **JetBrains Mono** for prices (₹), booking IDs, stats — creates data-precision feel
- Body text always **Outfit weight 300–400** — lightweight = premium perception
- Eyebrows in ALL CAPS with wide letter-spacing, gold color, 10–11px

---

## PART 3 — SPACING SYSTEM

Base unit: **8px**

```
4px   — micro gaps (icon + label)
8px   — tight element spacing
12px  — compact card padding
16px  — standard internal padding
20px  — card content padding
24px  — generous card padding
28px  — booking card, modals
32px  — section sub-gaps
40px  — horizontal page padding
48px  — footer padding
64px  — minor section padding
80px  — standard section padding
```

**Rule:** All values must be multiples of 4. No odd numbers.

---

## PART 4 — COMPONENTS

### 4.1 Buttons

**Primary**
```css
background: var(--gold);
color: var(--bg);
font: Outfit 600 14px;
padding: 14px 30px;
border-radius: 10px;
box-shadow: 0 8px 28px rgba(201,169,110,0.22);
transition: all 0.28s cubic-bezier(0.4,0,0.2,1);

hover:
  background: var(--gold-light);
  transform: translateY(-2px);
  box-shadow: 0 14px 36px rgba(201,169,110,0.32);
```

**Outline / Ghost**
```css
background: transparent;
border: 1px solid var(--gold-line);
color: var(--gold);
padding: 13px 26px;

hover:
  background: var(--gold-dim);
  border-color: var(--gold);
  transform: translateY(-2px);
```

**Booking CTA (Full Width)**
```css
background: linear-gradient(135deg, var(--gold) 0%, #B8874A 100%);
color: var(--bg);
width: 100%;
padding: 14px;
border-radius: 8px;
```

---

### 4.2 Cards

**Fleet Card**
```css
background: var(--surface);
border: 1px solid rgba(255,255,255,0.05);
border-radius: 16px;
overflow: hidden;
transition: all 0.28s;

hover:
  border-color: var(--gold-line);
  transform: translateY(-4px);
  box-shadow: 0 20px 48px rgba(0,0,0,0.4);
```

**Route Card**
```css
background: var(--surface);
border: 1px solid rgba(255,255,255,0.05);
border-radius: 10px;
padding: 18px;

hover:
  border-color: var(--gold-line);
  transform: translateY(-2px);
  background: var(--bg-3);
```

**Testimonial Card**
```css
background: var(--surface);
border: 1px solid rgba(255,255,255,0.05);
border-radius: 16px;
padding: 22px;

hover:
  border-color: var(--gold-line);
```

---

### 4.3 Form Inputs
```css
background: var(--bg-3);
border: 1px solid rgba(255,255,255,0.06);
border-radius: 8px;
padding: 11px 14px;
font: Outfit 13px;
color: var(--text);

focus:
  border-color: var(--gold-line);
  outline: none;

placeholder:
  color: var(--text-3);
```

---

### 4.4 Booking Card
```css
background: var(--bg-2);
border: 1px solid var(--gold-line);
border-radius: 16px;
padding: 28px;
position: relative;
overflow: hidden;

/* Decorative glow */
::before {
  position: absolute; top: -40px; right: -40px;
  width: 180px; height: 180px;
  background: radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%);
}
```

---

### 4.5 Navigation
```css
height: 64px;
background: rgba(7,8,13,0.82);
border-bottom: 1px solid var(--gold-line);
backdrop-filter: blur(20px);
position: fixed; top: 0;
z-index: 200;

Links: Outfit 13px weight 400, color var(--text-3)
Links hover: color var(--gold)
CTA button: Primary button style, reduced padding 9px 22px
```

---

### 4.6 Section Headers

```html
<!-- Pattern for every section -->
<div class="eyebrow">Short Label</div>     <!-- gold, ALL CAPS, 10px -->
<h2 class="sec-h2">Section Title</h2>     <!-- Cormorant, large -->
<p class="sec-p">Supporting body copy.</p>  <!-- Outfit 300, text-2 -->
```

---

### 4.7 Dividers
```css
/* Gold gradient divider between sections */
height: 1px;
background: linear-gradient(to right, transparent, var(--gold-line), transparent);
max-width: 1160px;
margin: 0 auto;
```

---

### 4.8 Trust Bar (Marquee)
```css
background: var(--bg-1);
border-top/bottom: 1px solid rgba(255,255,255,0.04);
padding: 12px 0;
overflow: hidden;
animation: marquee 22s linear infinite;
```

---

## PART 5 — LAYOUT & GRID

```
Max content width:  1160px
Horizontal padding: 40px (desktop), 20px (mobile)
Section padding:    80px top/bottom (desktop), 60px (mobile)

Grid systems used:
  Hero:         1fr + 420px fixed booking card
  Routes:       repeat(3, 1fr)
  Fleet:        repeat(3, 1fr)
  Destinations: 1.9fr 1fr 1fr with row spans
  Why Us:       repeat(3, 1fr) — border-joined grid
  Testimonials: repeat(3, 1fr)
  Contact:      1fr 1fr
  Footer:       1.6fr 1fr 1fr 1fr
```

---

## PART 6 — SPECIAL EFFECTS

### Noise Texture Overlay
Applies a subtle grain to the entire page — elevates the premium feel:
```css
body::before {
  content: '';
  position: fixed; inset: 0;
  background-image: url("data:image/svg+xml,<svg ...feTurbulence...>");
  pointer-events: none;
  opacity: 0.45;
  z-index: 0;
}
```

### Radial Hero Glow
```css
.hero::after {
  position: absolute; top: -10%; right: -5%;
  width: 700px; height: 700px;
  background: radial-gradient(ellipse, rgba(201,169,110,0.07) 0%, transparent 65%);
}
```

### Pulsing Active Dot
```css
@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(201,169,110,0.4); }
  50%       { box-shadow: 0 0 0 6px rgba(201,169,110,0); }
}
```

### Booking Card Decorative Glow
```css
.booking-card::before {
  position: absolute; top: -40px; right: -40px;
  width: 180px; height: 180px;
  background: radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%);
}
```

---

## PART 7 — MICRO-INTERACTIONS

```
All transitions: 0.28s cubic-bezier(0.4, 0, 0.2, 1)
  — smoother than ease-in-out, feels natural

Cards:
  hover → translateY(-4px) + box-shadow increase + border gold tint

Buttons:
  hover → translateY(-2px) + shadow increase
  active → translateY(0)

Nav links:
  hover → color var(--gold), 0.2s

Why grid items:
  hover → top border reveals gold (2px height:2px background:var(--gold))
  hover → background shifts to slightly lighter bg

FAQ chevron:
  open → rotate(180deg), 0.25s
```

---

## PART 8 — RESPONSIVE BREAKPOINTS

```
Desktop (> 1024px):
  Full 3-column grids
  Hero: 2-column split (content + booking card)
  Section padding: 80px
  Font sizes at max scale

Tablet (640px – 1024px):
  2-column grids
  Hero: single column
  Contact: single column
  Booking card: max-width 480px centered

Mobile (< 640px):
  Single column everything
  Horizontal padding: 20px
  Section padding: 60px
  Nav: hide links, show hamburger
  Stats: flex-wrap, remove vertical dividers
  Footer: 2-col then 1-col
```

---

## PART 9 — SVG CAR ILLUSTRATIONS

Use clean inline SVG car silhouettes instead of emoji for fleet section.
Each car uses `stroke: var(--gold)` — consistent brand feel.

```html
<!-- Sedan example -->
<svg viewBox="0 0 88 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 30h72M12 30l6-12h36l8 12" stroke="#C9A96E" stroke-width="2" stroke-linecap="round"/>
  <path d="M18 18h4l2-6h20l4 6h4" stroke="#C9A96E" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="22" cy="32" r="5" stroke="#C9A96E" stroke-width="2"/>
  <circle cx="66" cy="32" r="5" stroke="#C9A96E" stroke-width="2"/>
</svg>
```

---

## PART 10 — CONTENT RULES

### Voice & Tone
- Short, direct sentences — no jargon
- Serif italic for emotional emphasis ("*Royal* Comfort")
- Eyebrows tell what; headings tell why/how
- Stats always monospace — conveys precision

### Emoji / Icon Usage
- **Icons only** from Tabler Icons — no random emoji in UI components
- Emoji allowed in destination cards as location indicators (subtle, low opacity)
- Never in headings, buttons, or body copy

### Tabler Icons CDN
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
```

Key icons used:
`ti-map-pin`, `ti-car`, `ti-shield-check`, `ti-receipt`, `ti-headset`,
`ti-map`, `ti-calendar-check`, `ti-building`, `ti-brand-whatsapp`,
`ti-current-location`, `ti-snowflake`, `ti-wifi`, `ti-bolt`, `ti-crown`,
`ti-arrow-right`, `ti-chevron-down`, `ti-phone`, `ti-mail`

---

## PART 11 — PAGES OVERVIEW

| Page | Primary Goal | Key Sections |
|------|-------------|--------------|
| **Home** | Convert visitors → bookings | Hero + Booking Card, Routes, Fleet, Destinations, Why Us, Reviews, FAQ, Contact |
| **About** | Build trust, tell brand story | Mission, Team, History, Values, Stats |
| **Services** | Explain offerings in detail | Outstation, Airport, Corporate, Tours, Hourly |
| **Tour Packages** | Inspire + sell curated trips | Featured packages, Destinations, Inclusions, Booking |
| **Booking** | Complete a ride booking | Full booking form, Vehicle select, Fare estimator, Confirmation |
| **Contact** | Multiple contact channels | Form, Phone, WhatsApp, Map, Office address |

---

## QUICK REFERENCE CSS VARIABLES

```css
/* Paste at top of every page's <style> block */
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
```

---

*Rajwadi Cab Design System v2 — Updated June 2026*