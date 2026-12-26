"use client";

import Link from "next/link";
import { useId, useLayoutEffect, useRef } from "react";

import { CloseIcon, MenuIcon } from "@/components/icons";

type NavItem = { label: string; href: string };

/*
 * Native popover drawer: works without JS for open/close/Escape/light-dismiss.
 * The client side only closes it on navigation and when Activity hides the
 * route (Cache Components keeps hidden routes in the DOM).
 */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = panel.current;
    return () => {
      if (el?.matches(":popover-open")) el.hidePopover();
    };
  }, []);

  const close = () => panel.current?.hidePopover();

  return (
    <>
      <button
        type="button"
        className="btn btn-icon -ml-2.5 lg:hidden"
        popoverTarget={id}
        aria-label="Open menu"
      >
        <MenuIcon />
      </button>

      <div
        id={id}
        ref={panel}
        popover="auto"
        aria-label="Menu"
        className="drawer"
      >
        <div className="flex h-header items-center justify-between px-gutter">
          <span className="type-label">Menu</span>
          <button
            type="button"
            className="btn btn-icon -mr-2.5"
            popoverTarget={id}
            popoverTargetAction="hide"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile" className="border-t px-gutter">
          <ul>
            {items.map((item) => (
              <li key={item.href} className="border-b">
                <Link
                  href={item.href}
                  onNavigate={close}
                  className="type-headline block py-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4 px-gutter py-8">
          <Link href="/account" onNavigate={close} className="type-label">
            Sign in
          </Link>
          <Link href="/contact" onNavigate={close} className="type-label">
            Client services
          </Link>
        </div>
      </div>
    </>
  );
}
