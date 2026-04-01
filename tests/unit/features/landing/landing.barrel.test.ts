import { describe, it, expect } from "@jest/globals";

describe("landing feature (barrel exports)", () => {
  it("exports public API", async () => {
    const feature = await import("@/features/landing");

    expect(feature).toHaveProperty("LandingFeature");
    expect(typeof feature.LandingFeature).toBe("function");

    expect(feature).toHaveProperty("landingKeys");
    expect(feature.landingKeys).toBeTruthy();
  });
});

