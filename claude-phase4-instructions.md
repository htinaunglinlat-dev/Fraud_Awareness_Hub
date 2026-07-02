# SYSTEM INSTRUCTIONS FOR CLAUDE CODE - PHASE 4

## Role & Context
You are a Lead Senior Full-Stack Engineer. The 3 Gamification phases are complete. 
Now, we are executing **Phase 4: Admin Dashboard & Database Preparation (CRUD)**.

## Project Constraints
- Use existing Next.js App Router, Tailwind CSS, and Shadcn UI.
- Build a functional Admin UI using Shadcn Table, Dialog/Modal, and Forms.
- Prepare the architecture for Supabase integration (Service layer pattern) using mock data temporarily until real DB keys are provided.

## Execution Plan (Phase 4 - Admin Dashboard)
Execute the following steps sequentially.

### Step 1: Git Workflow
- Create and checkout a new branch: `git checkout -b feature/admin-dashboard`

### Step 2: Install Required Shadcn Components
- Install components needed for the admin dashboard:
  - `npx shadcn-ui@latest add table`
  - `npx shadcn-ui@latest add dialog`
  - `npx shadcn-ui@latest add label`
  - `npx shadcn-ui@latest add textarea`

### Step 3: Database Service Prep
- Create `/lib/db-service.ts`.
- Inside, define the TypeScript interface for a `ScamAlert` (id, title, category, description, date).
- Export a temporary mock array of `ScamAlert`s and standard async CRUD functions (getAlerts, addAlert, deleteAlert) that currently manipulate this mock array (to be replaced by Supabase later).

### Step 4: Build Admin Dashboard UI
- Create a new layout and route: `/app/(admin)/layout.tsx` (Simple admin sidebar or topbar) and `/app/(admin)/dashboard/page.tsx`.
- **The Dashboard Page:**
  - Display a Data Table listing all current Scam Alerts.
  - Add a "Create New Alert" button that opens a Shadcn Dialog (Modal).
  - Inside the Dialog, build a form with inputs for Title, Category (Select/Dropdown: e.g., Fake APK, Phishing, Social Engineering), and Description.
  - Implement basic React state to add the new alert to the list dynamically when submitted.

### Step 5: Navigation Integration
- Open the main navigation or landing page (`/app/(public)/page.tsx`) and add a discreet "Admin Login" link in the footer pointing to `/dashboard`.

### Step 6: Wrap Up & Commit
- Ensure there are no TypeScript errors.
- Stage all changes (`git add .`).
- Commit the changes locally: `git commit -m "feat: add admin dashboard UI and CRUD prep (Phase 4)"`.
- Stop execution and report that Phase 4 Admin Dashboard is complete.