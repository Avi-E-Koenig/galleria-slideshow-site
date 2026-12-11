import path from 'node:path';
import { imageSizeFromFile } from 'image-size/fromFile';
import data from '@/data.json';

type RawPainting = (typeof data)[number];

export type Painting = RawPainting & {
  /** URL segment, taken from the painting's asset folder (e.g. `starry-night`). */
  slug: string;
};

/** `./assets/starry-night/thumbnail.jpg` → `/assets/starry-night/thumbnail.jpg` (served from public/). */
export const assetUrl = (starterPath: string) => starterPath.replace(/^\.\//, '/');

const slugOf = (p: RawPainting) => {
  const parts = p.images.thumbnail.split('/');
  return parts[parts.length - 2];
};

export const paintings: Painting[] = data.map((p) => ({ ...p, slug: slugOf(p) }));

export function getPainting(slug: string) {
  const index = paintings.findIndex((p) => p.slug === slug);
  return index === -1 ? undefined : { painting: paintings[index], index };
}

/** Thumbnail height in px. The design shows each card at its thumbnail's natural height. */
export async function thumbnailHeight(p: Painting) {
  const file = path.join(process.cwd(), 'public', assetUrl(p.images.thumbnail));
  const { height } = await imageSizeFromFile(file);
  return height;
}
