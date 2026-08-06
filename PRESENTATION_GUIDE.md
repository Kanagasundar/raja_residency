# Raja Residency — Presentation Guide

**For anyone presenting this prototype to a client, investor, or stakeholder.** No prior familiarity with the app is assumed — follow this guide top to bottom and you'll be able to run a confident, complete demo.

---

## 1. Project Overview

Raja Residency is a high-fidelity, fully clickable prototype of a premium India-first accommodation booking platform — hotels, resorts, villas, homestays, hostels, apartments, guest houses, farm stays and heritage properties, all under one marketplace.

It is **not a mockup and not a slide deck** — every screen is real, interactive UI built in React, running on realistic Indian mock data (real city names, real INR pricing, real Indian guest/owner/staff names). There is no backend: all data lives in the browser (component state and `localStorage`), so the prototype is fully self-contained and safe to demo anywhere, including offline after the first load.

The product spans **five complete surfaces**:

1. **Public website** — search, property detail, booking flow, wishlist, trips
2. **Property Owner Portal** — the tools a hotel/resort owner uses to manage their listing
3. **Employee Portal** — front-desk operations (check-in/out, housekeeping, room status)
4. **Super Admin Portal** — the platform operator's command centre
5. **Marketplace layer** — partner onboarding, collections, comparison, loyalty, referrals, gift cards, travel content

## 2. Target Audience

This guide — and the demo itself — is built for:

- **Investors** evaluating product vision, market breadth, and execution speed
- **Prospective hotel/resort partners** evaluating what listing on the platform would feel like
- **Internal stakeholders / new team members** getting oriented on the product surface area
- **Design or engineering partners** assessing UI/UX quality and technical maturity

## 3. Core Selling Points

Lead with these — they're what makes this prototype presentation-ready rather than "just a demo":

- **One coherent design system across five personas.** The guest-facing site, all three internal portals, and the marketplace layer share the same typography (Fraunces + Inter), color tokens (deep emerald `#0F6E51` + warm gold `#C99A44`), spacing, and component library — nothing feels bolted on.
- **Real operational depth, not just a landing page.** The Owner Portal has real ADR/RevPAR reporting; the Employee Portal has a genuine multi-step check-in flow and a housekeeping Kanban board; the Admin Portal has a full property-approval workflow with document review.
- **A complete marketplace layer**, not just a booking form: 14 curated collections, side-by-side property comparison, a loyalty program, referrals, gift cards, and a partner-onboarding funnel — the pieces that turn a booking site into a two-sided marketplace.
- **Demo Mode**, built specifically for moments like this — switch between Guest/Owner/Employee/Admin instantly, with no login screens slowing down the room.
- **Indian market fluency** — real city names (Goa, Udaipur, Munnar, Coorg...), real INR pricing and GST-aware reporting, real regional property types (heritage havelis, farm stays, homestays), not a generic template with placeholder text.

## 4. Recommended Demo Flow (10–15 minutes)

Use the floating **Demo Mode** panel (bottom-right corner, sparkle icon, on every public page) to move between personas instantly — no login screens, no waiting. Click a role tile to jump straight into that portal's dashboard.

### Opening (30 sec)
Start on the homepage (`/`). Point out the hero search, the destination breadth (city cards), and the featured/trending property rails. This is the guest's first impression — premium, uncluttered, real photography.

### A. Guest Demo (~3 min)
1. Run a search (destination + dates + guests) → land on **Search Results** — call out map view, filters, sort.
2. Open a property → **Property Detail** — gallery, room comparison, reviews with a rating breakdown, policies/FAQ accordion.
3. Add two properties to compare (the "compare" toggle on any card) → show the floating **Compare Bar** → open **Compare** for the side-by-side table (price, amenities, policies).
4. Start a booking → **Guest Details → Payment → Confirmation**. Narrate the sold-out-room and failed-payment edge cases briefly rather than triggering them live, to keep pace.

### B. Marketplace Demo (~2–3 min)
1. Open **Collections** (`/collections`) — scroll through 2–3 of the 14 shelves (Luxury, Beach Resorts, Hill Stations) to show curation depth.
2. Open **Raja Rewards** (`/rewards`) — tiers and points balance.
3. Quickly show **Referrals** and **Gift Cards** — enough to establish they exist and are fully built, not just link to a "coming soon" page.
4. Open **Become a Partner** (`/become-a-partner`) → into the **Partner Onboarding** wizard — walk through one or two steps and jump to the success screen via Demo Mode's "Open marketplace onboarding" shortcut if time is short.

### C. Owner Demo (~2–3 min)
Switch via Demo Mode → **Property Owner**.
1. **Dashboard** — revenue/occupancy charts, today's arrivals & departures. If the demo owner has multiple properties, show the **property switcher** in the topbar and the portfolio-vs-single-property view toggle.
2. **Bookings** — open one booking's detail drawer.
3. **Revenue/Reports** — ADR, RevPAR, GST breakdown (this is the line that lands well with investors — it signals the product understands hotel-industry economics, not just consumer booking UX).

### D. Employee Demo (~2 min)
Switch via Demo Mode → **Employee**.
1. **Dashboard** — today's arrivals/departures, room-status grid.
2. **Check-In** — walk through the guided verify → assign room → confirm flow.
3. **Housekeeping** — the Kanban board (fast, visual, easy to narrate).

### E. Admin Demo (~2–3 min)
Switch via Demo Mode → **Super Admin**.
1. **Dashboard** — platform-wide KPIs (properties, owners, revenue, refunds, support load).
2. **Approvals** — open a pending property submission, show the document-based approval workflow.
3. **Analytics** — revenue by city, top properties (this is the "boardroom" screen — spend a beat here if presenting to investors).

### Close (30 sec)
Return to Guest via Demo Mode, land back on the homepage. Mention: "Everything you just saw is real UI, real data, zero backend required for this stage — the next step is wiring it to production services."

**Pacing note:** the flow above is written for 10–15 minutes at a brisk walk-through pace. To go longer, add the full booking-flow edge cases and a deeper pass through Admin (CMS, SEO tools, audit logs). To go shorter, cut section D (Employee) and compress C (Owner) to the dashboard only.

## 5. Estimated Demo Time

**10–15 minutes** for the full flow above. Budget **20 minutes** if the audience asks questions mid-demo (expected and encouraged for investor audiences).

## 6. Known Prototype Limitations

Be upfront about these if asked — they're deliberate, scoped choices, not oversights:

- **No backend / no persistence beyond the browser.** All data is realistic mock data; nothing survives a hard refresh except wishlist, recent searches and recently-viewed (stored in `localStorage`). Use **Demo Mode → Reset demo data** to return to a clean slate between demo runs.
- **No real payments, uploads, or emails.** The payment step simulates success/failure without hitting a real gateway; document/KYC "uploads" in partner onboarding are placeholder tiles; gift cards and rewards wallets are UI-complete but not wired to real balances.
- **No authentication.** Role-switching is instant and intentional (see Demo Mode) — there is no login system to demo, by design, at this stage.
- **Single JS bundle is code-split but not exhaustively optimized.** Initial load is fast; a few heavier routes (search results, property detail, charts) pull in additional chunks on first visit to that route.
- **Property detail pages aren't in the static sitemap.** They're generated from mock data client-side; a real backend would generate `/property/:slug` sitemap entries dynamically.

## 7. Future Roadmap

- Real backend integration (auth, persistence, payments, file uploads, transactional email)
- Server-rendered or statically-generated property pages for full SEO indexing
- Live payment gateway integration (Razorpay/Stripe-class)
- Production observability (error tracking, analytics, uptime monitoring)
- Expanded automated test coverage ahead of a real production launch

## 8. Frequently Asked Questions

**"Is this connected to a real database?"**
No — by design, at this stage. Every number, booking, and property you see is realistic mock data generated to demonstrate the full product experience without backend risk. Wiring to a real backend is the next phase of work, not a technical blocker.

**"How do I switch between the different user roles?"**
Click the **Demo Mode** panel (bottom-right, sparkle icon) on any page. Pick Guest, Property Owner, Employee, or Super Admin — you're taken straight into that portal's dashboard, no login required.

**"What if I want to present without the demo controls showing?"**
Toggle **Presentation Mode** inside the Demo Mode panel — it shrinks the panel to a small, unobtrusive icon so it doesn't distract during screen-share or projection, while staying one click away if you need it.

**"Can I reset the data if I mess something up mid-demo?"**
Yes — **Demo Mode → Reset demo data** clears wishlist, recent searches, and recently-viewed history, then reloads to a clean state. Nothing else needs resetting since bookings/properties/dashboards are generated fresh each load.

**"Is this mobile-friendly?"**
Yes — every screen, including all three internal portals, is responsive down to mobile widths, with touch-friendly navigation (sheets/drawers replace desktop sidebars and dropdowns on small screens).

**"How long did this take to build?"**
Five phases, built as one continuous product with a single design system — not five disconnected prototypes stitched together.

**"What happens after this demo?"**
The next milestone is a real backend integration phase — the UI and UX you're seeing today are the target experience; the work ahead is making the data underneath it real.
