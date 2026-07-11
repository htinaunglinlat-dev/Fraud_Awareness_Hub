import { describe, it, expect } from "vitest";
import { scamPatterns, gameScenarios, hubStats } from "@/lib/data";

describe("mock data", () => {
  it("has scam patterns", () => {
    expect(scamPatterns.length).toBeGreaterThan(0);
    scamPatterns.forEach((pattern) => {
      expect(pattern).toHaveProperty("id");
      expect(pattern).toHaveProperty("title");
      expect(pattern).toHaveProperty("category");
      expect(pattern).toHaveProperty("redFlags");
    });
  });

  it("has game scenarios", () => {
    expect(gameScenarios.length).toBeGreaterThan(0);
    gameScenarios.forEach((scenario) => {
      expect(scenario).toHaveProperty("id");
      expect(scenario).toHaveProperty("message");
      expect(scenario).toHaveProperty("isScam");
      expect(scenario).toHaveProperty("explanation");
    });
  });

  it("has hub stats as an array", () => {
    expect(Array.isArray(hubStats)).toBe(true);
    expect(hubStats.length).toBeGreaterThan(0);
    hubStats.forEach((stat) => {
      expect(stat).toHaveProperty("label");
      expect(stat).toHaveProperty("value");
    });
  });
});
