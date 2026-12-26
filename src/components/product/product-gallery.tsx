import Image from "next/image";

import type { SampleImage } from "@/lib/images";

/*
 * Large imagery, two layouts from one list:
 * - mobile/tablet: full-width swipe rail with snap points
 * - desktop: images stacked vertically in the left column while the
 *   product info stays sticky on the right
 */
export function ProductGallery({ images, name }: { images: SampleImage[]; name: string }) {
  return (
    <ul
      aria-label={`${name} images`}
      className="pdp-gallery"
    >
      {images.map((image, index) => (
        <li key={`${image.src}-${index}`} className="media-frame">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            // First image is the LCP element on every viewport.
            preload={index === 0}
            fetchPriority={index === 0 ? "high" : undefined}
            sizes="(min-width: 64rem) 58vw, 100vw"
            style={{
              objectPosition: image.focus,
              transformOrigin: image.focus,
              scale: image.zoom,
            }}
          />
          <span className="visually-hidden">
            Image {index + 1} of {images.length}
          </span>
        </li>
      ))}
    </ul>
  );
}
