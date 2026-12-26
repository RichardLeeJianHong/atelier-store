import Link from "next/link";

import { AccountIcon, BagIcon, HeartIcon, SearchIcon } from "@/components/icons";
import { navigation } from "@/lib/catalog";

import { MobileMenu } from "./mobile-menu";

export function AnnouncementBar() {
  return (
    <div className="flex h-announcement items-center justify-center bg-ink px-gutter text-center text-ink-inverse">
      <p className="type-label truncate">
        Complimentary express shipping and returns on every order
      </p>
    </div>
  );
}

/*
 * Three-column header: menu (mobile) or primary nav (desktop) on the left,
 * centered wordmark, utility icons on the right. Sticky with a hairline.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-canvas/95 backdrop-blur-sm">
      <div className="container-page grid h-header grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="flex items-center">
          <MobileMenu items={navigation} />
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nav-link type-label">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link
          href="/"
          className="font-serif text-[1.375rem] leading-none tracking-[0.32em] uppercase lg:text-[1.75rem]"
        >
          Atelier
        </Link>

        <div className="-mr-2.5 flex items-center justify-end">
          <Link href="/search" className="btn btn-icon" aria-label="Search">
            <SearchIcon />
          </Link>
          <Link
            href="/account"
            className="btn btn-icon hidden sm:inline-flex"
            aria-label="Account"
          >
            <AccountIcon />
          </Link>
          <Link
            href="/wishlist"
            className="btn btn-icon hidden sm:inline-flex"
            aria-label="Wishlist"
          >
            <HeartIcon />
          </Link>
          <Link href="/bag" className="btn btn-icon" aria-label="Shopping bag, 0 items">
            <BagIcon />
          </Link>
        </div>
      </div>
    </header>
  );
}
