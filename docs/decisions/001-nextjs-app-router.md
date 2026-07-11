# ADR 001: Next.js with App Router

**Status:** Accepted
**Date:** 2026-07-11
**Decision makers:** Team 18

## Context

We need a modern React framework for a fraud awareness web app that supports:
- Server-side rendering for SEO (public education pages)
- Interactive client-side games and simulations
- An admin dashboard with CRUD operations
- Easy deployment with preview URLs

## Decision

Use **Next.js 16** with the **App Router** (`app/` directory), React 19, and TypeScript.

## Consequences

### Positive
- App Router gives us file-based routing with route groups for public vs. admin sections
- React Server Components reduce client-side JavaScript for content pages
- Built-in API routes if we need backend endpoints later
- Excellent Vercel/Netlify integration with zero-config deploys
- Strong TypeScript support out of the box

### Negative
- Next.js 16 has breaking changes from earlier versions — team must check docs before coding
- Slightly more complex mental model (server vs. client components)
- Overkill for a pure SPA, but justified by the admin dashboard and SEO needs
