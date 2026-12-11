import React from "react";
import { getCategoriesWithCounts, getProducts } from "@/lib/queries";
import { HomeStorefront } from "@/components/HomeStorefront";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, allProducts] = await Promise.all([
    getCategoriesWithCounts(),
    getProducts(),
  ]);

  const heroProducts = allProducts.filter((p) => p.isHero);
  const effectiveHero =
    heroProducts.length > 0 ? heroProducts : allProducts.slice(0, 3);

  return (
    <HomeStorefront
      categories={categories}
      initialProducts={allProducts}
      heroProducts={effectiveHero}
    />
  );
}
