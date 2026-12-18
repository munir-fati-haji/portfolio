import { HeroPostcardPhoto } from '../models/hero-postcard-photo.model';
import { HERO_PHOTOS_SEASIDE } from './photos/hero-photos-seaside';
import { HERO_PHOTOS_TOWNS } from './photos/hero-photos-towns';
import { HERO_PHOTOS_NATURE } from './photos/hero-photos-nature';
import { HERO_PHOTOS_EVENING } from './photos/hero-photos-evening';

/**
 * The photos by kind. The stack shuffles them on every visit and mixes the
 * kinds, so similar photos don't follow each other. Photos with a video are
 * Live Photos.
 */
export const HERO_PHOTO_GROUPS: readonly (readonly HeroPostcardPhoto[])[] = [
  HERO_PHOTOS_SEASIDE,
  HERO_PHOTOS_TOWNS,
  HERO_PHOTOS_NATURE,
  HERO_PHOTOS_EVENING,
];
