import catalog from "@/features/products/api/products.json";
import catalogAr from "@/features/products/api/products.ar.json";
import type { Product, ProductCategory, ProductsCatalog } from "@/features/products/types/products.types";
import { Locale } from "next-intl";

type CatalogLocale = Locale;

const dataEn = catalog as ProductsCatalog;
const dataAr = catalogAr as ProductsCatalog;

function getCatalog(locale: CatalogLocale = "en"): ProductsCatalog {
  return locale === "ar" ? dataAr : dataEn;
}

export function getCategories(locale: CatalogLocale = "en"): ProductCategory[] {
  return getCatalog(locale).categories;
}

export function getAllProducts(locale: CatalogLocale = "en"): Product[] {
  return getCatalog(locale).products;
}

export function getProductById(id: string, locale: CatalogLocale = "en"): Product | undefined {
  return getCatalog(locale).products.find((p) => p.id === id);
}

export function getProductsByCategory(
  categoryId: string,
  locale: CatalogLocale = "en"
): Product[] {
  return getCatalog(locale).products.filter((p) => p.categoryId === categoryId);
}

export function getFeaturedProducts(
  limit = 4,
  locale: CatalogLocale = "en"
): Product[] {
  return getCatalog(locale).products.filter((p) => p.featured).slice(0, limit);
}
