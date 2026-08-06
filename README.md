# Raja Residency

A presentation-ready, high-fidelity prototype for a premium India-first accommodation booking platform — hotels, resorts, villas, homestays, hostels, apartments, guest houses, farm stays and heritage properties, all under one generic **Property** model built to scale into a marketplace.

This is a **client-approval prototype**: fully clickable, built on realistic mock data, with no backend. Every screen, flow, and dashboard is real UI you can navigate — nothing is a static image.

**Status: Release Candidate 1 (RC1).** Feature development is complete across all five phases. See [`CHANGELOG.md`](CHANGELOG.md) for a full history and [`PRESENTATION_GUIDE.md`](PRESENTATION_GUIDE.md) for how to demo it.

## Project overview

Raja Residency was built in five phases, each a complete, navigable product surface, followed by a product-wide QA pass:

| Phase | Status | Scope |
|---|---|---|
| 1 — Public Website | ✅ Complete | Landing, search, property detail, booking flow, wishlist, trips, profile, support, legal pages |
| 2 — Owner Portal | ✅ Complete | Dashboard, property & room management, availability, pricing, bookings, revenue, reports, staff, support, settings |
| 3 — Employee Portal | ✅ Complete | Front-desk dashboard, check-in/check-out, room status, housekeeping, guest requests, maintenance, lost & found, shift handover, inventory |
| 4 — Super Admin Portal | ✅ Complete | Platform-wide dashboard, property approvals, property/owner/employee management, bookings, payments, marketplace promotion, CMS, SEO, user management, support, analytics, audit logs, system settings |
| 5 — Marketplace Expansion & Presentation Tooling | ✅ Complete | Partner onboarding, multi-property owner support, 14 marketplace collections, property comparison, smart search, Raja Rewards loyalty, referrals, gift cards, travel content, floating Demo Mode / Presentation Mode, prototype-completeness states |
| RC1 — Product-Wide QA | ✅ Complete | UI/UX/functional/responsive/accessibility/performance/SEO/code-quality/deployment review across all phases — see `CHANGELOG.md` |

## Features

**Public website** — destination search with map view, filterable results, a full property detail experience (gallery, room comparison, reviews, policies, FAQs), an end-to-end booking flow (guest details → payment → confirmation) with edge cases for sold-out rooms and failed payments, wishlist, booking history, and a complete set of legal/support/content pages.

**Owner Portal** (`/owner`) — an executive dashboard with revenue/occupancy charts and today's arrivals & departures, property and room management, an availability calendar backed by real bookings, seasonal/coupon pricing, a bookings table with an invoice-level detail drawer, a revenue and reports suite (ADR, RevPAR, GST), staff management with role-based permissions, and a ticket-based support centre.

**Employee Portal** (`/employee`) — a front-desk operations console: today's arrivals/departures, a live room-status grid (vacant/occupied/reserved/cleaning/inspection/maintenance/blocked/out-of-service), a guided multi-step check-in flow (verify → assign room → confirm), a check-out flow with an itemised invoice and late-checkout handling, a housekeeping Kanban board, guest request tracking, a maintenance queue, a lost & found register, shift handover notes with a daily checklist, and inventory stock alerts.

**Super Admin Portal** (`/admin`) — platform-wide command centre: an executive dashboard (properties, owners, revenue, occupancy, refunds, support load, top owners by revenue); a document-based property approval workflow (approve / reject / request changes, with history); property management (search, suspend/reactivate, feature toggle, delete); owner management (verification, revenue, commission, payout history, suspend); employee management with property reassignment; platform-wide booking, refund and cancellation management; a payments suite (transactions, payouts with release action, commission & GST breakdown, gateway/settlement placeholders); marketplace promotion (featured properties/cities, coupons, campaigns); a CMS for blog/guide/banner/page content; SEO metadata management per page; unified user management across guests/owners/employees/support/admins; a platform support queue with escalations; executive analytics (revenue by city, top properties, growth); a searchable audit log; and system settings (business info, tax/commission rules, email/SMS/notification templates, feature flags, maintenance mode).

**Marketplace expansion** — a full "Become a partner" landing page (`/become-a-partner`) leading into a multi-step partner onboarding wizard (`/partner/onboarding`: business info → property info → documents → review → submitted, with a progress tracker and a bank/GST/KYC placeholder section); multi-property support in the Owner Portal via a property switcher and portfolio-vs-single-property scoped dashboard with cross-property performance charts; a marketplace hub (`/collections`) built from 14 curated collections (Recommended, Featured, Trending, New Listings, Recently Added, Luxury, Budget, Family, Business Hotels, Pet Friendly, Beach Resorts, Hill Stations, Heritage, Best Value, Seasonal) plus a recently-viewed shelf; a property comparison flow (compare bar + `/compare` side-by-side table covering price, ratings, reviews, room types, policies and amenities); smart-search enhancements (popular searches, a seasonal smart suggestion) layered onto the existing recent/trending search UI; a Raja Rewards loyalty page (`/rewards`) with tiers, points balance and member offers; a referral program (`/referrals`) with a shareable code and referral history; gift cards (`/gift-cards`) with a buy/redeem flow and live preview; travel content (`/guides`) covering destination guides, weekend trips, festival and seasonal travel, and local experiences; and a maintenance page + offline banner for prototype completeness.

**Client demo & presentation tooling** — a floating, global **Demo Mode** panel (bottom-right, on every public page) for instant role switching between Guest / Property Owner / Employee / Super Admin with no login flow, one-click jump links to key screens (featured hotel, booking flow, each portal dashboard, admin analytics, partner onboarding), and a **Presentation Mode** toggle that shrinks the panel to a discreet icon and a "reset demo data" action that clears wishlist/search-history/recently-viewed local state for a clean walkthrough.

## Tech stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** with a hand-built design system (no component library dependency — primitives are built on [Radix UI](https://www.radix-ui.com/) + [class-variance-authority](https://cva.style/))
- **React Router v7** for client-side routing
- **Framer Motion** for animation
- **Recharts** for dashboard charts
- **Lucide React** for icons
- **Sonner** for toasts
- Mock data only — no backend, no database. All state is local component state or `localStorage` (wishlist, recent searches).

## Installation

```bash
npm install
```

## Local development

```bash
npm run dev
```

Starts the Vite dev server (default: `http://localhost:5173`) with hot module reload.

## Build

```bash
npm run build
```

Type-checks with `tsc -b` and produces a static production build in `dist/`.

## Preview a production build locally

```bash
npm run preview
```

## Deployment

The app is a client-side-routed SPA — any static host works, as long as unknown paths fall back to `index.html`. Config for the two most common hosts is already included:

- **Vercel**: `vercel.json` rewrites all paths to `index.html`. Push to GitHub and import the repo in Vercel, or run `vercel` from this directory.
- **Netlify**: `netlify.toml` (and a `public/_redirects` fallback) do the same. Push to GitHub and import the repo in Netlify, or run `netlify deploy`.

Both configs point at `npm run build` and the `dist/` output directory — no further setup should be required.

## Folder structure

```
src/
  components/
    ui/            # Design-system primitives (button, card, dialog, table, ...)
    common/         # Cross-portal shared components (empty states, legal page template, offline banner)
    layout/         # Top-level layout shells (PublicLayout, OwnerLayout, EmployeeLayout, AdminLayout)
    search/         # Destination/date/guest search components (public site)
    property/       # Gallery, room cards, reviews, booking panel (public site)
    home/           # Landing-page-only components
    booking/        # Booking-flow stepper and order summary
    owner/          # Owner Portal sidebar/topbar/KPI cards/charts (also reused by Employee & Admin portals)
    employee/       # Employee Portal sidebar/topbar/room-status badge
    admin/          # Super Admin Portal sidebar/topbar/page wrapper
    marketplace/    # Property shelf, compare bar (Phase 5)
    onboarding/     # Partner onboarding stepper (Phase 5)
    demo/           # Global Demo Mode / Presentation Mode panel (Phase 5)
  data/             # Mock data + generators (properties, bookings, staff, tasks, admin/finance/content/logs/users, collections, ...)
  lib/              # Formatting, utilities, wishlist/compare/owner-scope/recently-viewed stores, search-param helpers
  pages/            # Route components
    booking/
    owner/
    employee/
    admin/
    partner/        # Partner onboarding wizard (Phase 5)
  types/            # Shared TypeScript interfaces
```

**Design system reuse**: the Owner, Employee and Admin portals share the same visual language, typography (Fraunces + Inter), color tokens, spacing, and UI primitives as the public site — and reuse each other's building blocks directly rather than duplicating them. `KpiCard` and the chart wrappers (`RevenueAreaChart`, `BookingsBarChart`, `OccupancyLineChart`, `RevenuePieChart`), all defined once in `components/owner/`, are imported as-is by the Employee and Admin dashboards. Property detail reuses the public site's `RoomCard`. Each portal has its own sidebar/topbar/page-wrapper (they navigate to different routes and represent different personas), built to an identical pattern rather than a shared abstraction, to avoid coupling three independently-evolving portals to one shared layout component. New portals should extend this system rather than introduce a new one.

## Future roadmap

- Real backend integration (auth, persistence, payments, uploads, transactional email — currently 100% mock data)
- Server-rendered or statically-generated property pages for full search-engine indexing
- Automated test coverage (unit + end-to-end) ahead of a real production launch
- Further bundle-size reduction (routes are now code-split; the Recharts-heavy chunk is the largest remaining opportunity)

See [`CHANGELOG.md`](CHANGELOG.md) for what shipped in each phase and the RC1 QA pass.

## Screenshots

_Placeholder — add screenshots or a Loom walkthrough here before sharing with stakeholders._
