/*
 * Sample imagery helpers. Images are Unsplash photos
 * (https://unsplash.com/license), chosen to show no visible third-party
 * logos or brand marks.
 */

export type SampleImage = {
  src: string;
  alt: string;
  /** CSS object-position, so crops keep the subject in frame. */
  focus?: string;
  /** Scale factor for close-up views cropped from the same photo. */
  zoom?: number;
};

/**
 * One fixed source URL per photo; Next.js resizes it via its own `w` param.
 * The query must match `images.remotePatterns` in next.config.ts exactly.
 */
export function unsplash(photoId: string) {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=max&w=2400&q=80`;
}

export const img = (id: string, alt: string, focus?: string): SampleImage => ({
  src: unsplash(id),
  alt,
  focus,
});
