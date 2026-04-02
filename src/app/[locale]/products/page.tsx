import { createMetadata } from "@/lib/seo/seo";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import React from "react";
import { ProductCard } from "@/features/products/components/ProductCard";
import {
  getCategories,
  getProductsByCategory,
} from "@/features/products/lib/products.data";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("seo.products");
  const rawKeywords = t.raw("keywords");
  const keywords = Array.isArray(rawKeywords)
    ? (rawKeywords as string[])
    : [];
  return createMetadata({
    title: t("title"),
    description: t("description"),
    keywords,
    locale,
    type: "website",
    siteName: "SnapCart",
    urlPath: "/products",
    publishedTime: new Date().toISOString(),
    modifiedTime: new Date().toISOString(),
    noIndex: false,
  });
}

export default async function ProductsPage({ params }: Props) {
  const t = await getTranslations("Products");
  const { locale } = await params;
  const categories = getCategories(locale);

  return (
    <main className="container mx-auto px-4 py-32 md:px-6 ">
      <h1 className="mb-10 font-manrope text-3xl font-bold tracking-tight md:text-4xl">
        {t("title")}
      </h1>
      <div className="flex flex-col gap-16">
        {categories.map((category) => {
          const items = getProductsByCategory(category.id, locale);
          if (items.length === 0) return null;
          return (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-24"
            >
              <div className="mb-6">
                <h2 className="font-manrope text-2xl font-bold">
                  {category.name}
                </h2>
                {category.description ? (
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                    {category.description}
                  </p>
                ) : null}
              </div>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((product) => (
                  <li key={product.id}>
                    <ProductCard
                      product={product}
                      orderLabel={t("orderWhatsApp")}
                    />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
