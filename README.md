# ✨ Aura Elegance - Luxury Beauty Parlour Management & E-Commerce Platform

A production-style, end-to-end luxury salon & spa management web application. Built with **React 19, TypeScript, Vite, and Tailwind CSS**, tailored with a bespoke beauty palette (Warm Ivory, Champagne, Burgundy/Wine, Antique Gold, Deep Charcoal).

---

## 🚀 Quick Start (Working Localhost)

```bash
# 1. Install dependencies (if not already installed)
npm install

# 2. Run the development server
npm run dev

# 3. Open your browser at:
http://localhost:5180/
```

To build for production:
```bash
npm run build
npm run preview
```

---

## 👑 The 6 Role-Based Portals & Quick Simulator

The application includes a **Top Simulator Bar** in the header allowing 1-click instantaneous switching between all 6 roles with persistent state and real-time targeted notification routing:

1. **🌸 Customer Portal (`user-c1` - Ananya Deshmukh)**
   - Browse full categorized service catalog (Laser, Waxing, Threading, Haircuts, Hair Spa, Facials, Mani/Pedi, Bridal).
   - 8-Step Interactive Booking Wizard with real-time beautician qualification and double-booking prevention.
   - My Appointments tracker with live status updates.
   - 5-Star Feedback & Complaint reporting for completed services.
   - Boutique E-Commerce store with Cart, Checkout, and live Order Tracking timeline.
   - Digital Tax Invoices & Printable Luxury Receipts with GST breakup.

2. **⚡ Beautician Portal (`user-b1` - Priya Sharma, Laser Specialist & `user-b2` - Kavita Nair, Hair Specialist)**
   - Specialist view with domain badges, shift timings, and commission rates.
   - Real Shift Punching: **Check In** and **Check Out** with automated timestamps.
   - Receive targeted booking requests with **Accept** or **Reject** (with reason) actions.
   - Complete Service Workflow:
     - Booking Confirmed ➔ **Mark Customer Arrived** (Lobby) ➔ **Start Service** (status becomes *In Progress*, draft bill generated) ➔ **Complete Service** (final bill generated, client feedback prompted).
   - Treatment Consultation Notes logger.
   - **Leave Management**: Apply for leave (enforces rule: must normally be applied ≥ 1 day in advance).

3. **🛎️ Receptionist / Front Desk Portal (`user-rec1` - Kavita Mehta)**
   - **Front Desk Live Board**: Checked-in waiting lobby, expected today, in-session treatments, and completed visitors.
   - **Client Registration Desk**: Enroll new customers with contact information and skin/hair allergy preferences.
   - **Walk-in Booking**: Direct scheduling into the salon calendar.
   - **Billing & Cashiering**: Customer search by name/phone, itemized service & product bills, privilege discounts, 18% GST calculation, draft vs. final bill issuance, payment collection (UPI, Card, Cash), and instant printable tax receipts.
   - **Master Beautician Roster**: Live floor availability.

4. **📊 Salon Operations Manager Portal (`user-mgr1` - Rajesh Kumar)**
   - **Daily Operations Hub**: Total clients, staff attendance, gross paid revenue, pending collections, booking volume breakdown.
   - **Leave Approval Center**: Review leave applications submitted by beauticians and cleaning staff with **Approve** / **Reject** and automated employee notifications.
   - **Staff Scorecards & Performance**: Services completed, client satisfaction ratings, and revenue contributions.
   - **Staff Appraisals**: Issue Formal Appreciations (Star Performer), Performance Warnings, or submit **Salary Increment / Termination Recommendations** for CEO sign-off.
   - **Customer Feedback & Quality Control Desk**: Filter reviews, respond to clients, resolve formal complaints.
   - **Consumables & Inventory Monitor**: Track wax cans, threading spools, ultrasound laser gels, facial kits, with 1-click **Restock** and low-stock alerts.

5. **👑 Founder & CEO / Owner Portal (`user-ceo1` - Radhika Singhania)**
   - **Executive Intelligence Cockpit**: Read/monitoring access aggregated from daily manager operations.
   - **Financial Analytics**: Service vs. retail revenue, GST collection, average bill ticket size, net business margins.
   - **Treatment & Haircut Analytics**: Most booked services, most profitable treatments, returning customer retention.
   - **Executive Sign-Off Queue**: Review and **Approve** or **Decline** Salary Increment and Termination recommendations submitted by the Manager.
   - **Brand Reputation Monitor**: Net promoter score, sentiment analysis, resolved issues.

6. **🧹 Cleaning & Hygiene Staff Portal (`user-cln1` - Sunita Devi)**
   - Shift attendance **Check In** / **Check Out**.
   - Area Sanitization Checklist: Reception lounge, private laser suites, hair wash basins, facial rooms, UV sterilization of tools.
   - Interactive task lifecycle: *Assigned* ➔ *In Progress* ➔ *Mark Clean & Completed* with manager verification.
   - Leave application management.

---

## 🎨 Luxury Aesthetic & Design Guidelines

- **Zero Blue Dashboard Theme**: Styled in bespoke beauty industry warm tones:
  - Backgrounds: Warm Alabaster (`#FAF7F2`) and Champagne Beige (`#F3EDE2`)
  - Accents: Deep Wine / Rose Burgundy (`#8C2D4A`), Muted Antique Gold (`#D4AF37`)
  - Typography: Playfair Display (editorial serif headlines) + Plus Jakarta Sans (ultra-clean body)
- **Zero Dead Buttons**: Every single button performs active state mutations across persistent localStorage.

---

## 🧪 Testing, API Server & Docker

```bash
# Run automated Vitest suite (unit, data integrity, UI & luxury suites)
npm test

# Type-check application
npx tsc --noEmit -p tsconfig.app.json

# Start optional local Node.js REST API (port 8787)
npm run api

# Launch full Docker stack (Web on 5180, API on 8787)
docker compose up --build -d
```

Additional documentation:
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Layered system overview & module map.
- [docs/API_AND_SECURITY.md](docs/API_AND_SECURITY.md) — WebCrypto PIN auth, XSS/CSV hardening, REST API endpoints.
- [docs/TESTING_STRATEGY.md](docs/TESTING_STRATEGY.md) — Vitest pyramid & verification commands.
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Localhost 5180, Docker, Makefile & CI template.
- [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md) — WCAG utilities, focus trap, i18n (EN/KN/HI).
- [docs/DOMAIN_DATA_CATALOG.md](docs/DOMAIN_DATA_CATALOG.md) — Typed domain catalog reference.

---

## 📦 Project Deliverables

- `aura-elegance-salon.zip`: Complete downloadable archive of the codebase.
- Local development server running on `http://localhost:5180`.
