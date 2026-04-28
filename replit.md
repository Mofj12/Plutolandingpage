# Pluto × Tamara Landing Page

## Project Overview
A full-stack landing page for Pluto's partnership with Tamara Merchants. Pluto is a spend management platform offering corporate cards, bill payments, reimbursements, AI-powered ERP sync, and real-time spend tracking — provided free to Tamara Merchants.

## Tech Stack
- **Frontend**: React 18 + TypeScript, Wouter (routing), TanStack Query, Tailwind CSS, shadcn/ui
- **Backend**: Express.js + Drizzle ORM + PostgreSQL
- **Build**: Vite (frontend) + tsx (backend)
- **Fonts**: Inter Tight (all weights 400–800, italic), Libre Caslon Condensed (400/700, italic)

## Architecture
- `client/src/pages/About.tsx` — Full landing page with all 10 sections (single component file)
- `client/src/App.tsx` — App routing (maps "/" to About component)
- `server/routes.ts` — API routes
- `server/storage.ts` — Data access layer
- `shared/schema.ts` — Drizzle schema + Zod types
- `client/public/figmaAssets/sections/` — All 57 Figma assets (screenshots, logos, icons, photos)
- `client/public/figmaAssets/` — Additional SVG/PNG assets

## Landing Page Sections (in order)
1. **Nav** — Sticky nav with Pluto + Tamara logos, nav links, "Book a Demo" + yellow CTA
2. **HeroSection** — "Chaos Out. / Control In." + MacBook+iPhone+card composite
3. **FeaturesStrip** — 5 feature cards as Figma screenshot
4. **AboutPluto** — Product description + tag pills + G2 reviews image
5. **Pricing** — Two plan cards: Enterprise FREE vs AED 3,500+ Standard
6. **ChaosSection** — Before/After comparison with phone screenshots
7. **ExtendingSection** — 4 feature cards: Suite / Tracking / Cashback / Support
8. **PlatformSection** — Programmable cards feature list + platform dashboard image
9. **TrustedSection** — Company logos + stats (10,000+ / AED 2B+ / 98%) + testimonial
10. **FormSection** — "Get Free Access" form (6 fields + yellow submit button)
11. **Footer** — Logos + nav links + ISO/PCI/SOC badges + copyright

## Design Tokens
- **Main dark bg**: `#052f31`
- **Card bg**: `#1d4143`
- **Light bg**: `#f8f6f1`
- **Beige card**: `#f1ebe2`
- **Form bg**: `#1e4446`
- **Primary green**: `#36dd76`
- **Light green text**: `#4ce586`
- **Warm white text**: `#f1ebe2`
- **Yellow CTA**: `#fbd258`
- **Muted text**: `#9a9793`
- **Coral negative**: `#ff8887`

## Figma Source
Design file: https://www.figma.com/design/NXaA9mgumPgaOoIShDBJXg/Tamara-x-Pluto
All assets downloaded from Figma MCP to `client/public/figmaAssets/sections/`

## Running
- Development: `npm run dev` (starts both Express + Vite on port 5000)
- Database: `npm run db:push` to sync schema
