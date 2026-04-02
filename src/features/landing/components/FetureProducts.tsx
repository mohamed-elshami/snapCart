import React from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/lib/i18n/navigation";
import { DynamicIcon } from "lucide-react/dynamic";
import { ProductCard } from "@/features/products/components/ProductCard";
import { getFeaturedProducts } from "@/features/products/lib/products.data";

export default async function fetureProducts() {
  const t = await getTranslations("FetureProducts");
  const tProducts = await getTranslations("Products");
  const locale = (await getLocale()) as "en" | "ar";
  const featured = getFeaturedProducts(4, locale);

  return (
    <section
      className=" w-full py-24 lg:py-[96px] px-5 md:px-0 bg-white/50 dark:bg-black"
      id="fetureProducts"
    >
      <article className="container mx-auto flex flex-col gap-8 text-start">
        <div className="flex flex-col gap-4">
          <h2 className="font-manrope text-3xl font-bold lg:text-4xl">
            {t("title")}
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="max-w-xl text-sm font-medium font-sans text-secondary/70 dark:text-muted-foreground">
              {t("subtitle")}
            </p>
            <Link
              href="/products"
              className="flex items-center gap-2 text-sm font-bold font-sans text-accent transition-all duration-300 hover:text-accent/80 dark:text-white dark:hover:text-white/80 lg:text-base"
            >
              {t("viewAll")}
              <DynamicIcon name="arrow-right" className="rtl:rotate-180" size={20} />
            </Link>
          </div>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                orderLabel={tProducts("orderWhatsApp")}
              />
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}