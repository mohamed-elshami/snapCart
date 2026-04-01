import { describe, it, expect } from "@jest/globals";
import { productsKeys } from "@/features/products/keys";

describe("products keys", () => {
  it("builds stable query keys", () => {
    expect(productsKeys.root).toEqual(["products"]);
    expect(productsKeys.all()).toEqual(["products"]);
    expect(productsKeys.lists()).toEqual(["products", "list"]);
    expect(productsKeys.detail("1")).toEqual([
      "products",
      "detail",
      "1",
    ]);
  });
});

