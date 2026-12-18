import { ImageLoaderConfig } from '@angular/common';

/** Widths each photo is saved at, next to the full 1600px file. */
export const PHOTO_WIDTHS = [48, 480, 960] as const;

/**
 * Picks the saved copy of a photo for the width the browser asks for:
 * `/images/photos/1234.webp` at 480 is `/images/photos/1234-480.webp`.
 * Anything else gets the full-size file.
 */
export function photoLoader(config: ImageLoaderConfig): string {
  const width = config.width;

  if (width !== undefined && (PHOTO_WIDTHS as readonly number[]).includes(width)) {
    return config.src.replace(/\.webp$/, `-${String(width)}.webp`);
  }

  return config.src;
}
