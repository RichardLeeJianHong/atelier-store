import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons";

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  link?: { label: string; href: string };
};

/* Eyebrow + serif title on the left, optional "view all" link on the right. */
export function SectionHeading({ id, eyebrow, title, link }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 lg:mb-12">
      <div>
        {eyebrow && <p className="type-label text-ink-muted">{eyebrow}</p>}
        <h2 id={id} className="type-headline mt-3">
          {title}
        </h2>
      </div>
      {link && (
        <Link
          href={link.href}
          className="type-label group hidden shrink-0 items-center gap-2 sm:inline-flex"
        >
          {link.label}
          <ArrowRightIcon className="size-4 transition-transform duration-300 ease-standard group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
