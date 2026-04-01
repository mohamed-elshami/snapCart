import { describe, it, expect } from "@jest/globals";
import * as productsApi from "@/features/products/api/productsApi";

describe("productsApi (smoke)", () => {
  it("exports expected functions", () => {
    expect(typeof productsApi.listProductss).toBe("function");
    expect(typeof productsApi.getProducts).toBe("function");
    expect(typeof productsApi.createProducts).toBe("function");
    expect(typeof productsApi.updateProducts).toBe("function");
    expect(typeof productsApi.deleteProducts).toBe("function");
  });
});

