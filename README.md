# Panchi.club (पंछी) - Travel Club & AI Travel Studio

A modern travel platform built for **Panchi.club** featuring two seamless user experiences (UIs) in a single unified web application:

1. **🧭 Traditional Travel Club UI**: A conventional travel experience where users explore offbeat destinations, browse curated small-group travel packages (8-14 explorers), view detailed day-by-day itineraries, check batch dates & remaining seats, and make instant bookings/enquiries.
2. **✨ AI-Powered Travel Studio**: An intelligent travel-planning co-pilot where users interact with AI via a step-by-step journey wizard or natural conversational prompts to receive bespoke, hyper-personalized day-by-day itineraries with real budget breakdowns, weather advisories, packing checklists, and local insider secrets.

Both user experiences are part of the same website, with an interactive mode switcher in the global header, floating pill, and contextual bridges connecting both worlds.

---

## 🚀 Key Features

### 1. Traditional Travel Club UI
- **Hero & Curated Search**: Filter expeditions by search keywords, geographical regions (*Himalayas, Coastal & Islands, Northeast & Forests, Heritage & Deserts, International Escapes*), duration (*Weekend, Weeklong, Extended*), and travel style (*Stargazing, Waterfalls, Road Trip, Beach Trek, Heritage*).
- **Curated Packages Grid**:
  - Spiti Valley High-Altitude Circuit (7D/6N)
  - Meghalaya Living Roots & Cloud Canyons (6D/5N)
  - Kerala Backwaters & Varkala Cliff Sensory Retreat (5D/4N)
  - Rajasthan Royal Caravans & Desert Campfire Nights (6D/5N)
  - Bali Secret Waterfalls & Spiritual Ubud (7D/6N)
  - Gokarna 5-Beach Cliff Trek & Netrani Scuba (4D/3N)
- **Comprehensive Trip Detail Modal**:
  - Full-screen gallery photography
  - Day-by-Day expandable accordion with morning, afternoon, and evening breakdowns
  - Inclusions & Exclusions
  - Live upcoming batch calendar with "Spots Left" indicator
  - *"✨ Customize with AI"* quick bridge on every package
- **Destination Explorer**: Overview of prime destinations, best travel months, and signature experiences.
- **Club Nest Perks & Community**: Why travel with Panchi (vetted small groups, heritage havelis/camps, storyteller captains).
- **Verified Member Testimonials & FAQ**: Solves doubts for solo travelers, refunds, and group vibes.

### 2. AI-Powered Travel Studio
- **Dual Input Modes**:
  - **Step-by-Step Wizard**: Destination, duration slider (3-10 days), squad type (*Solo, Couple, Squad, Family*), budget tier (*Backpacker, Comfort, Luxury*), and travel vibe chips.
  - **Natural Conversational AI Prompt Bar**: Type natural requests like *"Plan a 5-day budget backpacking trip to Meghalaya for 2 friends under ₹25k each"* or click ready-made prompt chips.
- **Dynamic AI Itinerary Generator Engine (`/api/ai-plan`)**:
  - Travel Vibe Match Score (e.g. 98% Match)
  - Estimated Budget Allocation (Stays, Transit, Food & Drinks, Activities & Permits, Contingency Cushion)
  - Day-by-Day morning, afternoon, evening breakdown with highlight spots, recommended stays, food recommendations, and secret captain tips
  - Seasonality & weather advisories
  - Essential packing checklist
- **Action Toolbar**:
  - *Save Itinerary* (persisted in browser storage)
  - *Print / Export PDF*
  - *Refine Plan* (Quick chips: +1 Day, Lower Budget, More Adventure, Add Cafes)
  - *Bridge to Traditional Package*: Highlights when a matching verified Panchi Club departure exists!
  - *Convert to Booking*: Instant enquiry with reference code.

### 3. Unified Cross-Experience Tools
- **Global Mode Switcher**: Header segmented control and floating interactive pill to toggle between Classic UI and AI Studio at any moment.
- **Saved Trips Slide-out Drawer**: View bookmarked club departures and AI custom plans in one place.
- **Interactive Booking & Enquiry Modal**:
  - Dynamic traveler count and price calculation
  - Instant reference code generation (`PANCHI-XXXX-EXP` / `PANCHI-XXXX-AI`)
  - Direct WhatsApp chat link dispatch with trip details pre-filled
  - Confetti celebration on completion

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI & Styling**: React 19, Tailwind CSS 4, Lucide Icons
- **Effects**: Canvas Confetti
- **Language**: TypeScript

---

## 💻 Getting Started

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Start the production server:
```bash
npm start
```
