# Changelog

All notable changes to the Raja Residency prototype, grouped by phase. This project does not follow semantic versioning (it's a client-approval prototype, not a released package) — entries are grouped by development phase instead.

## Release Candidate 1 (RC1) — Product-Wide QA Pass

Feature development is complete as of Phase 5. This pass covers UI, UX, functional, responsive, accessibility, performance, SEO, code-quality, and deployment review across all five phases — no new features or pages were added.

**Improvements**
- Route-level code splitting via `React.lazy` + `Suspense` across all ~60 page components — the initial JS bundle dropped from a single ~1.51 MB chunk to a ~370 KB entry chunk plus on-demand per-route chunks (charts split into their own ~408 KB chunk, loaded only on chart-heavy pages)
- Added a lightweight, dependency-free `Seo` component (`src/components/common/seo.tsx`) setting per-route `<title>`, meta description, canonical URL, and Open Graph/Twitter tags; applied to the 13 highest-traffic public/marketplace pages plus dynamic per-property tags on property detail pages
- Added `robots.txt`, `sitemap.xml`, and `site.webmanifest` to `public/`; added base Open Graph/Twitter meta and an Organization JSON-LD block to `index.html`
- Promoted `CardTitle` from a bare `<div>` to a semantic `<h3>` (Tailwind Preflight already zeroes default heading styles, so this is a visually-invisible, purely-semantic fix applied everywhere `CardTitle` is used)
- Added `aria-label`s to ~20 previously-unlabeled icon-only interactive elements (gallery lightbox controls, mobile nav toggles, notification bells, calendar month steppers, guest-count steppers, pagination controls, the Demo Mode close button)
- Added proper `htmlFor`/`id` association between `<Label>` and `<Input>`/`<Textarea>` across the partner onboarding wizard and gift card forms; added `aria-label` to the payment promo-code field and the referral-code field
- Added a visible `focus-visible` ring to the dialog and sheet close buttons (previously `focus:outline-none` with no replacement — a keyboard-navigation gap)
- Fixed a real accessibility gap in the property gallery lightbox: the main lightbox image had `alt=""`, dropping its accessible name entirely; now describes the property and photo index
- Cleaned up all fixable oxlint warnings: 15 unused imports removed, 6 ternary-as-statement expressions rewritten as explicit `if`/`else`, one intentional `useMemo` dependency documented with an inline explanation instead of silently suppressed

**Bug Fixes**
- None found that affect functionality — every one of the app's 68 routes (public, owner, employee, admin, plus `/robots.txt`, `/sitemap.xml`, `/site.webmanifest`) was verified to resolve correctly via both the dev server and a production preview build, including SPA deep-link fallback

**Known Limitations** (carried forward, not regressions — see `PRESENTATION_GUIDE.md` §6 for the client-facing version)
- No backend: all data is mock data in `src/data/*.ts`, persisted only via `localStorage` where noted (wishlist, recent searches, recently-viewed)
- No real payment gateway, file upload, or email delivery
- No authentication — role access is via Demo Mode, by design
- Browser/visual QA in this pass was performed via build verification, module-transform checks, and full route sweeps (curl-based), not live browser interaction — no headless-browser tooling was available in this environment. Recommend a manual click-through pass in a real browser before a live client presentation.

**Future Enhancements**
- Real backend integration (auth, persistence, payments, uploads, transactional email)
- Server-rendered or statically-generated property pages for full search-engine indexing
- Automated test coverage (unit + end-to-end) ahead of production launch
- Further bundle-size reduction (the Recharts-heavy chunk is the largest remaining opportunity)

---

## Phase 5 — Marketplace Expansion & Presentation Tooling

Transformed the platform from four portals into a full accommodation marketplace prototype.

- Added partner onboarding: a "Become a Partner" landing page and a 5-step onboarding wizard (business info → property info → documents → review → submitted) with a progress tracker
- Added multi-property support to the Owner Portal: a property switcher, a portfolio-vs-single-property scoped dashboard, and cross-property performance charts
- Added a marketplace hub (`/collections`) built from 14 curated collections (Recommended, Featured, Trending, New Listings, Recently Added, Luxury, Budget, Family, Business Hotels, Pet Friendly, Beach Resorts, Hill Stations, Heritage, Best Value, Seasonal)
- Added property comparison: an opt-in compare toggle on property cards, a floating compare bar, and a full side-by-side comparison table
- Enhanced search with popular-destination chips and a seasonal smart suggestion
- Added Raja Rewards (loyalty tiers and points), a referral program, gift cards (buy/redeem), and travel content (destination guides, weekend trips, festival/seasonal travel)
- Added a global, floating **Demo Mode** panel — instant role switching (Guest/Owner/Employee/Admin) with no login flow, one-click jump links to key screens, a **Presentation Mode** toggle, and a demo-data reset action
- Added a maintenance page and an offline-connectivity banner for prototype completeness
- Fixed the homepage header not actually overlaying the hero image on scroll (the header used `sticky` positioning, which reserves layout space — the hero was pulled up beneath it with a negative margin so the intended transparent-header effect renders correctly)

## Phase 4 — Super Admin Portal

- Added the platform-wide Super Admin Portal: executive dashboard, document-based property approval workflow, property/owner/employee management, platform-wide bookings/refunds/cancellations, a payments suite (transactions, payouts, commission & GST breakdown), marketplace promotion tools, a CMS for blog/guide/banner/page content, per-page SEO metadata management, unified user management, a platform support queue, executive analytics, a searchable audit log, and system settings

## Phase 3 — Employee Portal

- Added the front-desk operations console: today's arrivals/departures, a live room-status grid, a guided multi-step check-in flow, a check-out flow with itemised invoicing, a housekeeping Kanban board, guest request tracking, a maintenance queue, a lost & found register, shift handover notes, and inventory stock alerts

## Phase 2 — Property Owner Portal

- Added the Owner Portal: executive dashboard, property and room management, an availability calendar, seasonal/coupon pricing, a bookings table with an invoice-level detail drawer, a revenue and reports suite (ADR, RevPAR, GST), staff management with role-based permissions, and a ticket-based support centre

## Phase 1 — Public Website

- Initial release: destination search with map view, filterable results, a full property detail experience (gallery, room comparison, reviews, policies, FAQs), an end-to-end booking flow (guest details → payment → confirmation) with sold-out-room and failed-payment edge cases, wishlist, booking history, and legal/support/content pages
