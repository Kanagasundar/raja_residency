# Raja Residency

A presentation-ready, high-fidelity prototype for a premium India-first accommodation booking platform — hotels, resorts, villas, homestays, hostels, apartments, guest houses, farm stays and heritage properties, all under one generic **Property** model built to scale into a marketplace.

This is a **client-approval prototype**: fully clickable, built on realistic mock data, with no backend. Every screen, flow, and dashboard is real UI you can navigate — nothing is a static image.

## Project overview

Raja Residency is being built in phases, each one a complete, navigable product surface:

| Phase | Status | Scope |
|---|---|---|
| 1 — Public Website | ✅ Complete | Landing, search, property detail, booking flow, wishlist, trips, profile, support, legal pages |
| 2 — Owner Portal | ✅ Complete | Dashboard, property & room management, availability, pricing, bookings, revenue, reports, staff, support, settings |
| 3 — Employee Portal | ✅ Complete | Front-desk dashboard, check-in/check-out, room status, housekeeping, guest requests, maintenance, lost & found, shift handover, inventory |
| 4 — Super Admin Portal | ⬜ Planned | Platform-wide user/property/booking management, approvals, CMS, analytics |
| 5 — Support Portal | ⬜ Planned | Ticketing and knowledge base for the support team |

## Features

**Public website** — destination search with map view, filterable results, a full property detail experience (gallery, room comparison, reviews, policies, FAQs), an end-to-end booking flow (guest details → payment → confirmation) with edge cases for sold-out rooms and failed payments, wishlist, booking history, and a complete set of legal/support/content pages.

**Owner Portal** (`/owner`) — an executive dashboard with revenue/occupancy charts and today's arrivals & departures, property and room management, an availability calendar backed by real bookings, seasonal/coupon pricing, a bookings table with an invoice-level detail drawer, a revenue and reports suite (ADR, RevPAR, GST), staff management with role-based permissions, and a ticket-based support centre.

**Employee Portal** (`/employee`) — a front-desk operations console: today's arrivals/departures, a live room-status grid (vacant/occupied/reserved/cleaning/inspection/maintenance/blocked/out-of-service), a guided multi-step check-in flow (verify → assign room → confirm), a check-out flow with an itemised invoice and late-checkout handling, a housekeeping Kanban board, guest request tracking, a maintenance queue, a lost & found register, shift handover notes with a daily checklist, and inventory stock alerts.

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
    common/         # Cross-portal shared components (empty states, legal page template)
    layout/         # Top-level layout shells (PublicLayout, OwnerLayout, EmployeeLayout)
    search/         # Destination/date/guest search components (public site)
    property/       # Gallery, room cards, reviews, booking panel (public site)
    home/           # Landing-page-only components
    booking/        # Booking-flow stepper and order summary
    owner/          # Owner Portal sidebar/topbar/KPI cards/charts
    employee/       # Employee Portal sidebar/topbar/room-status badge
  data/             # Mock data + generators (properties, bookings, staff, tasks, ...)
  lib/              # Formatting, utilities, wishlist store, search-param helpers
  pages/            # Route components
    booking/
    owner/
    employee/
  types/            # Shared TypeScript interfaces
```

**Design system reuse**: the Owner and Employee portals share the same visual language, typography (Fraunces + Inter), color tokens, spacing, and UI primitives as the public site — and reuse each other's building blocks directly (e.g. Employee dashboard reuses the Owner Portal's `KpiCard` and chart components; property detail reuses the public site's `RoomCard`). New portals should extend this system rather than introduce a new one.

## Future roadmap

- Phase 4: Super Admin Portal (platform-wide moderation, analytics, CMS)
- Phase 5: Support Portal
- One comprehensive product-wide QA pass (UI/UX/functional/responsive/accessibility/performance/code review) after all phases are complete
- Real backend integration (currently 100% mock data)
- Code-splitting / lazy-loading routes to reduce initial bundle size

## Screenshots

_Placeholder — add screenshots or a Loom walkthrough here before sharing with stakeholders._
