# SYSTEM INSTRUCTIONS FOR CLAUDE CODE - PHASE 2

## Role & Context
You are a Lead Senior Full-Stack Engineer. We have successfully completed Phase 1 (MVP) of the "Digital Fraud Pattern & Awareness Hub". 
Now, we are executing **Phase 2: The "Scammer Chat Simulator" Mini-Game**.

## Project Constraints
- Use existing Next.js App Router, Tailwind CSS, and Shadcn UI.
- Ensure responsive design (mobile-first for a chat interface).
- Write clean, modular React components.

## Execution Plan (Phase 2 - Chat Simulator)
Execute the following steps sequentially without asking for permission for standard boilerplate setup.

### Step 1: Git Workflow
- First, check the current git status.
- Create and checkout a new branch named `feature/chat-simulator`.
- Run: `git checkout -b feature/chat-simulator`

### Step 2: Install Required Shadcn Components
- We need chat-specific UI components. Run the following commands to install them via shadcn-ui if they don't exist:
  - `npx shadcn-ui@latest add input`
  - `npx shadcn-ui@latest add avatar`
  - `npx shadcn-ui@latest add scroll-area`

### Step 3: Build the Chat Logic & UI
- Create a new route: `/app/(public)/simulator/page.tsx`.
- Build a chat interface mimicking a mobile messaging app (like Viber/Messenger).
- **State Management:** Use React `useState` to store an array of messages: `{ id: string, role: 'scammer' | 'user', text: string }`.
- **Mock Scammer Logic:** 
  - When the component mounts, the scammer sends the first message: *"Mingalabar, your KBZPay account has suspicious activities. Please send the 6-digit OTP we just sent you to verify your identity."*
  - Provide a text input for the user to reply.
  - If the user types anything containing numbers or "OTP", the scammer replies: *"Thank you. Your account is now being processed."* (And show a Game Over / Warning alert).
  - If the user refuses or asks suspicious questions, the scammer tries to persuade once more: *"If you don't provide it, your account will be permanently locked in 5 minutes."*
  - If the user refuses again, the user wins, and a "Red Flag Spotted" success message appears.

### Step 4: Navigation Integration
- Open `/app/(public)/page.tsx` (the landing page built in Phase 1).
- Add a new Card or Button linking to `/simulator` with the label: **"Play: Scammer Chat Simulator"**.

### Step 5: Wrap Up & Commit
- Ensure there are no TypeScript errors.
- Stage all changes (`git add .`).
- Commit the changes locally: `git commit -m "feat: add scammer chat simulator game (Phase 2)"`.
- Stop execution and report that Phase 2 is ready for a Pull Request.