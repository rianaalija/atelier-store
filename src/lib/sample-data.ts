/*
 * Editorial imagery for the home page (hero, campaign).
 * Products, categories and collections live in the database (see src/lib/catalog.ts).
 * Photos are Unsplash images served via next/image; every URL shares one
 * query string so next.config.ts can allow exactly that pattern
 * (see `images.remotePatterns`).
 */

import type { ImageAsset } from "./catalog";

export const UNSPLASH_QUERY = "?auto=format&fit=crop&w=2000&q=80";

export function unsplash(photoId: string, alt: string): ImageAsset {
  return { src: `https://images.unsplash.com/photo-${photoId}${UNSPLASH_QUERY}`, alt };
}

export const heroImage = unsplash(
  "1544957992-20514f595d6f",
  "A figure standing on a stone ledge, wrapped in billowing translucent white fabric against a clear blue sky",
);

export const campaignImage = unsplash(
  "1554412933-514a83d2f3c8",
  "Woman in a black ruffled coat and wide-brimmed hat against a white and red backdrop",
);
