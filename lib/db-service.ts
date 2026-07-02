/**
 * Database service layer for ScamAlert CRUD operations.
 *
 * Currently uses a mock in-memory array. When Supabase is integrated,
 * replace the mock implementations with real Supabase queries.
 *
 * This abstraction ensures the admin dashboard components don't need
 * to change when the database backend is swapped in.
 */

// ─── TypeScript Interface ───────────────────────────────────────

export interface ScamAlert {
  id: string;
  title: string;
  category: ScamCategory;
  description: string;
  date: string; // ISO date string
}

export type ScamCategory = "Fake APK" | "Phishing Link" | "Social Engineering";

// ─── Mock Data ──────────────────────────────────────────────────

let mockAlerts: ScamAlert[] = [
  {
    id: "alert-001",
    title: "Fake KPay APK Spreading via Viber",
    category: "Fake APK",
    description:
      "A malicious APK disguised as a KPay update is being shared in Viber groups across Yangon. The app steals login credentials and OTP codes.",
    date: "2026-07-01",
  },
  {
    id: "alert-002",
    title: "KBZ Bank OTP Phishing SMS",
    category: "Phishing Link",
    description:
      "Mass SMS campaign targeting KBZ customers with fake 'account locked' messages containing phishing links to kbz-verify.net.",
    date: "2026-06-28",
  },
  {
    id: "alert-003",
    title: "Wave Money Refund Phone Scam",
    category: "Social Engineering",
    description:
      "Scammers calling Wave Money users claiming they have a pending refund, then asking for PIN codes to 'process' the refund.",
    date: "2026-06-25",
  },
  {
    id: "alert-004",
    title: "Fake Government Relief Website",
    category: "Phishing Link",
    description:
      "A website at gov-mm-relief.com is collecting personal and bank account details by impersonating a government subsidy program.",
    date: "2026-06-20",
  },
];

// ─── CRUD Functions ─────────────────────────────────────────────

/**
 * Fetch all scam alerts, sorted by date (newest first).
 * TODO: Replace with Supabase query when DB is connected.
 */
export async function getAlerts(): Promise<ScamAlert[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  return [...mockAlerts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/**
 * Add a new scam alert.
 * Generates a unique ID and uses today's date if not provided.
 * TODO: Replace with Supabase insert when DB is connected.
 */
export async function addAlert(
  alert: Omit<ScamAlert, "id" | "date"> & { date?: string }
): Promise<ScamAlert> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const newAlert: ScamAlert = {
    id: `alert-${Date.now()}`,
    title: alert.title,
    category: alert.category,
    description: alert.description,
    date: alert.date || new Date().toISOString().split("T")[0],
  };
  mockAlerts.push(newAlert);
  return newAlert;
}

/**
 * Delete a scam alert by ID.
 * Returns true if the alert was found and deleted, false otherwise.
 * TODO: Replace with Supabase delete when DB is connected.
 */
export async function deleteAlert(id: string): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const index = mockAlerts.findIndex((a) => a.id === id);
  if (index === -1) return false;
  mockAlerts.splice(index, 1);
  return true;
}

/**
 * Update an existing scam alert by ID.
 * TODO: Replace with Supabase update when DB is connected.
 */
export async function updateAlert(
  id: string,
  updates: Partial<Omit<ScamAlert, "id">>
): Promise<ScamAlert | null> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const alert = mockAlerts.find((a) => a.id === id);
  if (!alert) return null;
  Object.assign(alert, updates);
  return alert;
}
