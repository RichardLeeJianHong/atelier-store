import Image from "next/image";
import Link from "next/link";

import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  accessorySlugs,
  categories,
  editorials,
  feature,
  hero,
  newArrivalSlugs,
  services,
} from "@/lib/catalog";
import { getProductsBySlugs } from "@/lib/products";

/* ---------- Hero: full-bleed campaign image, copy anchored bottom-left ---------- */

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-var(--spacing-header)-var(--spacing-announcement))] items-end overflow-hidden bg-surface text-ink-inverse"
    >
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        style={{ objectPosition: hero.image.focus }}
        className="-z-10"
      />
      {/* Legibility scrim, strongest behind the text. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/60 via-black/15 to-transparent"
      />

      <div className="container-page pt-32 pb-12 lg:pb-20">
        <p className="type-label">{hero.eyebrow}</p>
        <h1 id="hero-title" className="type-display mt-4 max-w-3xl">
          {hero.title}
        </h1>
        <p className="mt-5 max-w-md text-white/85">{hero.description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Link href={hero.primary.href} className="btn btn-inverse">
            {hero.primary.label}
          </Link>
          <Link
            href={hero.secondary.href}
            className="btn btn-secondary border-white text-ink-inverse hover:bg-white hover:text-ink"
          >
            {hero.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Category tiles: 2-up on mobile, 4-up on desktop ---------- */

export function CategoryGrid() {
  return (
    <section aria-labelledby="categories-title" className="container-page section-y">
      <SectionHeading id="categories-title" eyebrow="Explore" title="Shop by Category" />
      <ul className="grid grid-cols-2 gap-x-grid-x gap-y-8 lg:grid-cols-4">
        {categories.map((c) => (
          <li key={c.id} className="group relative">
            <div className="media-frame">
              <Image
                src={c.image.src}
                alt=""
                fill
                sizes="(min-width: 64rem) 25vw, 50vw"
                style={{ objectPosition: c.image.focus }}
                className="transition-transform duration-700 ease-standard group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="type-title mt-4">
              <Link href={c.href} className="after:absolute after:inset-0">
                {c.name}
              </Link>
            </h3>
            <p className="type-caption text-ink-muted">{c.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Product focus: 2 / 3 / 4 column grid ---------- */

const gridSizes = "(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw";

export async function NewArrivals() {
  const newArrivals = await getProductsBySlugs(newArrivalSlugs);
  return (
    <section aria-labelledby="new-arrivals-title" className="container-page section-y pt-0">
      <SectionHeading
        id="new-arrivals-title"
        eyebrow="Just in"
        title="New Arrivals"
        link={{ label: "View all", href: "/new" }}
      />
      <ul className="grid-products">
        {newArrivals.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} sizes={gridSizes} />
          </li>
        ))}
      </ul>
      <div className="mt-12 flex justify-center sm:hidden">
        <Link href="/new" className="btn btn-secondary w-full">
          View all new arrivals
        </Link>
      </div>
    </section>
  );
}

/* ---------- Editorial diptych: two tall images, edge to edge ---------- */

export function EditorialDiptych() {
  return (
    <section aria-label="Collections" className="grid gap-px bg-line md:grid-cols-2">
      {editorials.map((e) => (
        <article
          key={e.id}
          className="group relative isolate aspect-editorial overflow-hidden bg-surface text-ink-inverse md:aspect-auto md:min-h-[min(56rem,90svh)]"
        >
          <Image
            src={e.image.src}
            alt={e.image.alt}
            fill
            sizes="(min-width: 48rem) 50vw, 100vw"
            style={{ objectPosition: e.image.focus }}
            className="-z-10 transition-transform duration-1000 ease-standard group-hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-t from-black/55 via-transparent to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-gutter pb-10 lg:pb-14">
            <p className="type-label">Collection</p>
            <h2 className="type-headline mt-3">{e.name}</h2>
            <p className="mt-3 max-w-sm text-white/85">{e.description}</p>
            <Link
              href={e.href}
              className="btn btn-text mt-6 after:absolute after:inset-0"
            >
              Discover
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}

/* ---------- Feature: split image + copy on a tinted panel ---------- */

export function FeatureSplit() {
  return (
    <section aria-labelledby="feature-title" className="bg-surface">
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-square md:aspect-auto md:min-h-[40rem]">
          <Image
            src={feature.image.src}
            alt={feature.image.alt}
            fill
            sizes="(min-width: 48rem) 50vw, 100vw"
            style={{ objectPosition: feature.image.focus }}
          />
        </div>
        <div className="flex items-center px-gutter py-16 md:px-[max(var(--spacing-gutter),6vw)]">
          <div className="max-w-md">
            <p className="type-label text-ink-muted">{feature.eyebrow}</p>
            <h2 id="feature-title" className="type-display mt-4">
              {feature.title}
            </h2>
            <p className="mt-6 text-ink-muted">{feature.description}</p>
            <Link href={feature.cta.href} className="btn btn-primary mt-10">
              {feature.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Accessories rail: horizontal snap scroller ---------- */

export async function AccessoriesRail() {
  const accessories = await getProductsBySlugs(accessorySlugs);
  return (
    <section aria-labelledby="accessories-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="accessories-title"
          eyebrow="Finishing touches"
          title="Accessories"
          link={{ label: "Shop accessories", href: "/accessories" }}
        />
      </div>
      {/* Rail bleeds to the right edge; scroll padding keeps cards aligned to the gutter. */}
      <ul
        className="scroll-rail scroll-px-gutter px-gutter"
        aria-label="Accessories, scroll horizontally"
      >
        {accessories.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 40vw, 70vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Services strip ---------- */

export function ServicesStrip() {
  return (
    <section aria-labelledby="services-title" className="border-t">
      <h2 id="services-title" className="visually-hidden">
        Services
      </h2>
      <ul className="container-page grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {services.map((s) => (
          <li key={s.title} className="text-center">
            <p className="type-label">{s.title}</p>
            <p className="type-caption mx-auto mt-3 max-w-60 text-ink-muted">{s.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
