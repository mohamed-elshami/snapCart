import { describe, it, expect } from "@jest/globals";

describe("products feature (barrel exports)", () => {
  it("exports public API", async () => {
    const feature = await import("@/features/products");

    expect(feature).toHaveProperty("ProductsFeature");
    expect(typeof feature.ProductsFeature).toBe("function");

    expect(feature).toHaveProperty("productsKeys");
    expect(feature.productsKeys).toBeTruthy();
  });
});

