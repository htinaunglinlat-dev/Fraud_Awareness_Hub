# Architecture — Digital Fraud Pattern & Awareness Hub

> One-page overview. Last updated: 2026-07-11.

## What it is

An interactive web application that educates users about digital fraud patterns common in
Myanmar — phishing, scam messages, and suspicious payment slips — through games and
simulations. Includes an admin dashboard for managing fraud alerts.

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) | SSR, file-based routing, React Server Components |
| UI | React 19 + shadcn/ui + Tailwind CSS 4 | Component library, utility-first CSS |
| Language | TypeScript | Type safety, better DX |
| Database | Supabase (PostgreSQL) | Auth + DB in one, generous free tier |
| Hosting | Vercel / Netlify | Zero-config deploys, PR previews |

## System diagram

```
┌─────────────────────────────────────────┐
│              Browser (Client)           │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ │
│  │ Public  │ │ Games &  │ │  Admin   │ │
│  │ Pages   │ │ Simulate │ │Dashboard │ │
│  └────┬────┘ └────┬─────┘ └────┬─────┘ │
│       └───────────┼────────────┘        │
└───────────────────┼─────────────────────┘
                    │
            Next.js App Router
            (Server Components)
                    │
        ┌───────────┴───────────┐
        │                       │
   ┌────▼────┐           ┌──────▼──────┐
   │  Mock   │           │  Supabase   │
   │  Data   │           │  (future)   │
   │  (dev)  │           │  PostgreSQL │
   └─────────┘           └─────────────┘
```

## Project structure

```
app/
├── (public)/          # Public pages: landing, games
│   ├── page.tsx       # Landing / home
│   ├── game/          # Phishing or Not? quiz
│   ├── simulator/     # Scammer chat simulator
│   └── spot-fake/     # Spot the Fake Slip game
├── (admin)/           # Admin section
│   └── dashboard/     # CRUD dashboard for fraud alerts
├── layout.tsx         # Root layout
└── globals.css        # Tailwind theme + global styles

components/
├── features/          # Business logic components
│   ├── hero-section.tsx
│   ├── phishing-game.tsx
│   ├── scam-card.tsx
│   ├── scam-patterns-grid.tsx
│   ├── scammer-chat-simulator.tsx
│   └── spot-the-fake-game.tsx
└── ui/                # shadcn/ui primitives (button, card, etc.)

lib/
├── data.ts            # Mock data + TypeScript types
├── db-service.ts      # CRUD service layer (mock → Supabase later)
└── utils.ts           # cn() helper

docs/
├── ARCHITECTURE.md    # This file
└── decisions/         # Architecture Decision Records
```

## Key design decisions

1. **Route groups** — `(public)` and `(admin)` share the root layout but have separate
   sub-layouts (header/footer vs. sidebar).
2. **Client vs. Server components** — Landing page and layout are server components.
   Interactive games are client components (`"use client"`).
3. **Mock data first** — `lib/data.ts` holds all mock data. `lib/db-service.ts` is a
   thin async CRUD layer ready to swap to Supabase.
4. **No PII collection** — The app intentionally collects no personal data (no phone
   numbers, bank accounts, or national IDs) to avoid enabling fraud.

## Future work

- Swap `db-service.ts` to real Supabase client
- Add authentication for admin dashboard
- Add more game scenarios
- Add multi-language support (Myanmar / English)
