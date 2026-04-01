import catalog from "@/features/products/api/products.json";
import type { Product, ProductCategory, ProductsCatalog } from "@/features/products/types/products.types";

const data = catalog as ProductsCatalog;

export function getCategories(): ProductCategory[] {
  return data.categories;
}

export function getAllProducts(): Product[] {
  return data.products;
}

export function getProductById(id: string): Product | undefined {
  return data.products.find((p) => p.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return data.products.filter((p) => p.categoryId === categoryId);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return data.products.filter((p) => p.featured).slice(0, limit);
}
