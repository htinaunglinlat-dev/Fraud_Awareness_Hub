# SYSTEM INSTRUCTIONS FOR CLAUDE CODE - PHASE 3

## Role & Context
You are a Lead Senior Full-Stack Engineer. We have successfully completed Phase 1 & 2 of the "Digital Fraud Pattern & Awareness Hub". 
Now, we are executing **Phase 3: The "Spot the Fake" Mini-Game**.

## Project Constraints
- Use existing Next.js App Router, Tailwind CSS, and Shadcn UI.
- No external image assets. Build a realistic-looking "Payment Slip" using purely Tailwind CSS (Cards, flexbox, typography).
- Ensure responsive design.

## Execution Plan (Phase 3 - Spot the Fake Game)
Execute the following steps sequentially.

### Step 1: Git Workflow
- Create and checkout a new branch from `main` (or current working branch).
- Run: `git checkout -b feature/spot-the-fake`

### Step 2: Build the Game Logic & UI
- Create a new route: `/app/(public)/spot-fake/page.tsx`.
- **The Mock Slip UI:** Build a UI that looks like a standard digital wallet transaction slip (e.g., KPay or Wave Pay). Include fields like: Date, Time, Sender Name, Receiver Name, Amount, and Transaction ID.
- **The Anomalies (Red Flags):** Introduce 3 deliberate errors in this UI:
  1. The "Transaction ID" is unusually short (e.g., 5 digits instead of 10+).
  2. The "Amount" font size/weight is completely inconsistent with the rest of the slip.
  3. The "Date" is in the future.
- **Interactivity:** 
  - Make these specific fields clickable (like hotspots).
  - Use `useState` to track which anomalies the user has found (e.g., 0/3 found).
  - When the user clicks an anomaly, highlight it in red and show a small tooltip or text explaining the red flag.
  - Add a "Submit" or "Check Slip" button. If they haven't found all 3, encourage them to keep looking. If they find all 3, show a Success Alert: "You successfully spotted the fake slip!"

### Step 3: Navigation Integration
- Open `/app/(public)/page.tsx`.
- Add a new Card or Button linking to `/spot-fake` with the label: **"Play: Spot the Fake Slip"**.

### Step 4: Wrap Up & Commit
- Ensure there are no TypeScript errors.
- Stage all changes (`git add .`).
- To avoid placeholder email issues, use the local git config if not set, then commit.
- Run: `git commit -m "feat: add spot the fake slip game (Phase 3)"`
- Stop execution and report that Phase 3 is complete.