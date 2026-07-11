# Digital Fraud Pattern & Awareness Hub

> An interactive web app that educates users about digital fraud patterns common in Myanmar through games, simulations, and an admin dashboard.

![ci](../../actions/workflows/ci.yml/badge.svg) ![security](../../actions/workflows/security.yml/badge.svg)

<!-- Add a screenshot or GIF of the app here -->

---

## Quickstart

```bash
git clone https://github.com/kingquiet-bot/Fraud_Awareness_Hub.git
cd Fraud_Awareness_Hub
cp .env.example .env        # fill in your Supabase values LOCALLY
npm install
npm run dev                  # open http://localhost:3000
```

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, shadcn/ui, Tailwind CSS 4 |
| Language | TypeScript |
| Database | Supabase (PostgreSQL) |
| Linting | ESLint (core-web-vitals + TypeScript) |
| Testing | Vitest (coming soon) |

## Project structure

| Path | What |
|---|---|
| `app/` | Next.js pages — `(public)/` routes + `(admin)/` dashboard |
| `components/` | Reusable components — `features/` (games) + `ui/` (shadcn) |
| `lib/` | Utilities, mock data, CRUD service layer |
| `docs/` | Architecture overview + decision records |
| `.github/` | CI, security scanning, PR/issue templates |

## Team

| Name | Role (this week) |
|---|---|
| <!-- your name --> | Anchor |
| <!-- your name --> | Reviewer |

---

## What's already set up

| File | Gives you |
|---|---|
| `.github/workflows/ci.yml` | Lint + typecheck + test + build on every PR |
| `.github/workflows/security.yml` | Gitleaks (leaked keys) + Semgrep (SAST) — advisory |
| `.github/dependabot.yml` | Weekly PRs for vulnerable / outdated dependencies |
| `.env.example` | Secret hygiene — copy to `.env`, never commit real keys |
| `.github/pull_request_template.md` | Standardized PR format |
| `.github/ISSUE_TEMPLATE/` | Bug report + feature request templates |
| `.github/CODEOWNERS` | Code review ownership rules |
| `docs/ARCHITECTURE.md` | One-page system overview + diagram |
| `docs/decisions/` | Architecture Decision Records |
| `working-agreement.md` | Team workflow (GitHub Flow + rotating roles) |

---

## Games & Features

- **Phishing or Not?** — Quiz game with 8 real-world scam scenarios
- **Scammer Chat Simulator** — Interactive chat to learn red flags
- **Spot the Fake Slip** — Detect anomalies in payment slips
- **Admin Dashboard** — CRUD management for fraud alerts (Supabase-ready)

---

**Git rule:** branch → PR → 1 teammate review → merge. No push to `main`, no self-merge.

> A green pipeline ≠ secure. Scanners catch leaked keys, known-CVE deps, and injection
> patterns. They do **not** catch prompt-injection, over-scoped tokens, or hallucinated
> packages — a human still reviews for those.
