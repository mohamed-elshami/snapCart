import { describe, it, expect } from "@jest/globals";
import { landingKeys } from "@/features/landing/keys";

describe("landing keys", () => {
  it("builds stable query keys", () => {
    expect(landingKeys.root).toEqual(["landing"]);
    expect(landingKeys.all()).toEqual(["landing"]);
    expect(landingKeys.lists()).toEqual(["landing", "list"]);
    expect(landingKeys.detail("1")).toEqual([
      "landing",
      "detail",
      "1",
    ]);
  });
});

