import React from "react";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getProducts,
  getReviewsForProduct,
} from "@/lib/queries";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const product = await getProductBySlug(decoded);

  if (!product) {
    notFound();
  }

  const [reviews, sameCategory, allFeatured] = await Promise.all([
    getReviewsForProduct(product.id),
    getProducts({ categorySlug: product.categorySlug, limit: 6 }),
    getProducts({ featured: true, limit: 6 }),
  ]);

  const related = [
    ...sameCategory.filter((p) => p.id !== product.id),
    ...allFeatured.filter(
      (p) =>
        p.id !== product.id &&
        !sameCategory.some((sc) => sc.id === p.id)
    ),
  ].slice(0, 4);

  return (
    <ProductDetailClient
      product={product}
      initialReviews={reviews}
      relatedProducts={related}
    />
  );
}
