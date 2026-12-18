import { InjectionToken } from '@angular/core';

/** The random source for the photo order; tests swap in a fixed one. */
export const PHOTO_RANDOM = new InjectionToken<() => number>('PHOTO_RANDOM', {
  factory: (): (() => number) => Math.random,
});
