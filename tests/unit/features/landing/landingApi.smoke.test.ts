import { describe, it, expect } from "@jest/globals";
import * as landingApi from "@/features/landing/api/landingApi";

describe("landingApi (smoke)", () => {
  it("exports expected functions", () => {
    expect(typeof landingApi.listLandings).toBe("function");
    expect(typeof landingApi.getLanding).toBe("function");
    expect(typeof landingApi.createLanding).toBe("function");
    expect(typeof landingApi.updateLanding).toBe("function");
    expect(typeof landingApi.deleteLanding).toBe("function");
  });
});

