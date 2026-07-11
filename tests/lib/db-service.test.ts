import { describe, it, expect, beforeEach } from "vitest";
import { getAlerts, addAlert, deleteAlert, updateAlert } from "@/lib/db-service";

describe("db-service (mock CRUD)", () => {
  let testId: string;

  beforeEach(async () => {
    // Add a test alert for each test
    const alert = await addAlert({
      title: "Test Alert",
      description: "A test scam alert",
      category: "Phishing Link",
    });
    testId = alert.id;
  });

  it("returns alerts from getAlerts", async () => {
    const alerts = await getAlerts();
    expect(alerts.length).toBeGreaterThan(0);
  });

  it("can add an alert and it has an id", async () => {
    expect(testId).toBeDefined();
    expect(typeof testId).toBe("string");
  });

  it("can retrieve the added alert", async () => {
    const alerts = await getAlerts();
    const found = alerts.find((a) => a.id === testId);
    expect(found).toBeDefined();
    expect(found?.title).toBe("Test Alert");
  });

  it("can update an alert", async () => {
    await updateAlert(testId, { title: "After Update" });
    const alerts = await getAlerts();
    const found = alerts.find((a) => a.id === testId);
    expect(found?.title).toBe("After Update");
  });

  it("can delete an alert", async () => {
    const result = await deleteAlert(testId);
    expect(result).toBe(true);
    const alerts = await getAlerts();
    expect(alerts.find((a) => a.id === testId)).toBeUndefined();
  });
});
