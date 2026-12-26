import type { Metadata } from "next";
import { Suspense } from "react";

import { ProductDetail, ProductDetailSkeleton } from "@/components/product/product-detail";
import { getProduct, getProductSlugs } from "@/lib/products";

// Prerender every product in the database. With Cache Components this must
// return at least one param, so the build needs a seeded database; unknown
// slugs still render on demand and hit notFound().
export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [{ url: product.image.src, alt: product.image.alt }] },
  };
}

/*
 * `params` is URL data, so it's read inside <Suspense> (in ProductDetail),
 * never awaited here. That keeps this page in one App Shell shared by every
 * product link, so client navigations paint the skeleton instantly.
 */
export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <main id="main">
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetail params={params} />
      </Suspense>
    </main>
  );
}
