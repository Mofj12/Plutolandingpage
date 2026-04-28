# Pluto × Tamara Landing Page

## Project Overview
A full-stack landing page for Pluto's partnership with Tamara Merchants. Pluto is a spend management platform offering corporate cards, bill payments, reimbursements, AI-powered ERP sync, and real-time spend tracking — provided free to Tamara Merchants.

## Tech Stack
- **Frontend**: React 18 + TypeScript, Wouter (routing), TanStack Query, Tailwind CSS, shadcn/ui
- **Backend**: Express.js + Drizzle ORM + PostgreSQL
- **Build**: Vite (frontend) + tsx (backend)
- **Fonts**: Inter Tight, Libre Caslon Condensed

## Architecture
- `client/src/pages/About.tsx` — Full landing page (single page)
- `client/src/App.tsx` — App routing
- `server/routes.ts` — API routes
- `server/storage.ts` — Data access layer
- `shared/schema.ts` — Drizzle schema + Zod types
- `client/public/figmaAssets/` — Logos, icons, and SVG assets

## Landing Page Sections
1. **Navbar** — Sticky nav with Pluto + Tamara logos, nav links, CTA
2. **Hero** — "Chaos Out. Control in." + dashboard mockup UI
3. **Features Strip** — Corporate Cards, Bill Payments, Reimbursements, AI Sync, Tracking
4. **About Pluto** — Product overview + card management mockup
5. **Free for Tamara** — Without/With Pluto comparison + pricing mockup
6. **Chaos Before Pluto** — Problem section with phone mockups
7. **Extending Tamara with Pluto** — Co-branded section with feature cards
8. **Our Platform** — Interactive tab section with 4 platform features
9. **Trusted Companies** — UAE company logos + stats (10,000+, AED 2B+, 98%)
10. **Testimonial** — Customer quote
11. **Get Free Access** — Sign-up form with success state
12. **Footer** — Logos + links

## Design System
- **Background**: `#052f31` (dark teal), `#021314` (near-black)
- **Card**: `#1d4143`, `#0a1e1f`, `#0d2b2d`
- **Green accent**: `#36dd76` (primary), `#4be586` (light)
- **Text**: `#f1ebe2` (warm white/cream)
- **Font**: Inter Tight (primary), Libre Caslon Condensed (italic headings)

## Colors (CSS Variables)
See `client/src/index.css` for full variable definitions.

## Running
- Development: `npm run dev` (starts both Express + Vite on port 5000)
- Database: `npm run db:push` to sync schema
