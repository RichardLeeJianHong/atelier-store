import Link from "next/link";
import { notFound } from "next/navigation";

import { SectionHeading } from "@/components/ui/section-heading";
import { getProduct, getRelatedProducts, productGallery } from "@/lib/products";

import { Price } from "./price";
import { ProductCard } from "./product-card";
import { ProductGallery } from "./product-gallery";
import { PurchasePanel } from "./purchase-panel";

const gridSizes = "(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw";

/*
 * Layout shared by the real content and its loading skeleton, so the
 * fallback matches the final page and streaming causes no layout shift.
 */
export function ProductLayout({
  breadcrumb,
  gallery,
  info,
}: {
  breadcrumb: React.ReactNode;
  gallery: React.ReactNode;
  info: React.ReactNode;
}) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="container-page py-4">
        {breadcrumb}
      </nav>
      <div className="lg:container-page grid lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-7">{gallery}</div>
        <div className="container-page py-8 lg:col-span-5 lg:px-0 lg:py-0">
          {/* Sticky info column on desktop, offset below the sticky header. */}
          <div className="lg:sticky lg:top-[calc(var(--spacing-header)+2rem)] lg:pb-12">
            {info}
          </div>
        </div>
      </div>
    </>
  );
}

/*
 * Everything that depends on the slug. Reads `params` itself so the page
 * above it stays in the App Shell shared by every product link.
 */
export async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  // Slug-scoped: hidden routes stay mounted under Cache Components, so a
  // shared id could resolve to another product's section.
  const sizeGuideId = `size-guide-${product.slug}`;

  return (
    <>
      <ProductLayout
        breadcrumb={
          <ol className="type-caption flex flex-wrap items-center gap-2 text-ink-muted">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>{product.category}</li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {product.name}
            </li>
          </ol>
        }
        gallery={<ProductGallery images={productGallery(product)} name={product.name} />}
        info={
          <>
            <p className="type-label text-ink-muted">{product.category}</p>
            <h1 className="type-headline mt-3">{product.name}</h1>
            <Price
              price={product.price}
              compareAt={product.compareAt}
              className="type-body mt-4"
            />
            <p className="type-caption mt-1 text-ink-muted">
              Color: <span className="text-ink">{product.color}</span>
              {product.colors && product.colors > 1 && ` · ${product.colors} colors`}
            </p>

            <div className="mt-8">
              <PurchasePanel
                productName={product.name}
                sizes={product.sizes}
                sizeGuideId={sizeGuideId}
              />
            </div>

            <p className="mt-8 text-ink-muted">{product.description}</p>

            <div className="mt-8 border-t">
              <Disclosure title="Details" open>
                <ul className="list-disc space-y-1 pl-5">
                  {product.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Disclosure>
              <Disclosure title="Composition & care">
                <p>{product.composition}</p>
                <p className="mt-2">{product.care}</p>
              </Disclosure>
              <Disclosure title="Shipping & returns">
                <p>
                  Complimentary express delivery in 2–4 business days. Returns are free
                  within 30 days of delivery.
                </p>
              </Disclosure>
              <Disclosure title="Size guide" id={sizeGuideId}>
                <p>
                  Sizes follow the labels shown. For fit advice, book an appointment with
                  a client advisor.
                </p>
              </Disclosure>
            </div>
          </>
        }
      />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="container-page section-y">
          <SectionHeading
            id="related-title"
            eyebrow="More to discover"
            title="You May Also Like"
          />
          <ul className="grid-products">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} sizes={gridSizes} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

/* Placeholder blocks in the same layout as the real page. */
export function ProductDetailSkeleton() {
  const block = "animate-pulse bg-surface-strong";
  return (
    <div aria-busy="true" aria-label="Loading product">
      <ProductLayout
        breadcrumb={<div className={`${block} h-4 w-48`} />}
        gallery={
          <div className="pdp-gallery">
            <div className={`${block} aspect-product`} />
            <div className={`${block} aspect-product`} />
          </div>
        }
        info={
          <div className="flex flex-col gap-4">
            <div className={`${block} h-3 w-20`} />
            <div className={`${block} h-10 w-3/4`} />
            <div className={`${block} h-5 w-24`} />
            <div className={`${block} mt-6 h-12 w-full`} />
            <div className={`${block} h-14 w-full`} />
          </div>
        }
      />
    </div>
  );
}

/* Native disclosure: accessible and works without JS. */
function Disclosure({
  title,
  children,
  open,
  id,
}: {
  title: string;
  children: React.ReactNode;
  open?: boolean;
  id?: string;
}) {
  return (
    <details id={id} open={open} className="group border-b">
      <summary className="type-label flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
        {title}
        <span
          aria-hidden="true"
          className="text-base leading-none transition-transform duration-300 ease-standard group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="type-caption pb-6 text-ink-muted">{children}</div>
    </details>
  );
}
