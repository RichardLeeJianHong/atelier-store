import Link from "next/link";

import { footerLinks } from "@/lib/catalog";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-ink-inverse">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:gap-8 lg:py-24">
        <div className="md:col-span-5 lg:col-span-4">
          <p className="type-label">Newsletter</p>
          <p className="type-headline mt-4">Letters from the atelier</p>
          <p className="mt-4 max-w-sm text-white/70">
            New collections, private events and stories from the studio, a few times a season.
          </p>
          {/* Visual only: no submission handler until a mailing provider is chosen. */}
          <form className="mt-8 flex max-w-sm items-end gap-4 border-b border-white/40 focus-within:border-white">
            <label className="flex-1">
              <span className="visually-hidden">Email address</span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Email address"
                className="h-control w-full bg-transparent outline-none placeholder:text-white/50"
              />
            </label>
            <button type="submit" className="btn btn-text h-control">
              Subscribe
            </button>
          </form>
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7 lg:col-span-6 lg:col-start-7"
        >
          {footerLinks.map((group) => (
            <div key={group.title}>
              <p className="type-label text-white/60">{group.title}</p>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="type-caption hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="container-page flex flex-col gap-3 border-t border-white/15 py-6 text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p className="type-caption">© 2026 Atelier. Sample storefront.</p>
        <p className="type-caption">United States · English · USD</p>
      </div>
    </footer>
  );
}
