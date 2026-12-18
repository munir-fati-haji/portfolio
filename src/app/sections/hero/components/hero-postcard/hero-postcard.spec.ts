import { NgOptimizedImage } from '@angular/common';
import { signal } from '@angular/core';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { ThemeService } from '@core/services/theme/theme.service';
import { HERO_PHOTO_GROUPS } from '../../data/hero-postcard-photos';
import { PHOTO_RANDOM } from '../../tokens/photo-random.token';
import { arrangePhotos } from '../../utils/arrange-photos';
import { HeroLivePhoto } from '../hero-live-photo/hero-live-photo';
import { HeroPostcard } from './hero-postcard';

/** The test DOM has no matchMedia; report no reduced-motion preference. */
const stubMatchMedia = (): void => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (query: string) => ({ matches: false, media: query }) as unknown as MediaQueryList,
  });
};

/** A fixed random source, so the shuffled order is the same every run. */
const fixedRandom = (): number => 0.5;
const PHOTOS = arrangePhotos(HERO_PHOTO_GROUPS, fixedRandom);
const COUNT = PHOTOS.length;
const START = PHOTOS.findIndex((photo) => !photo.evening);

describe('HeroPostcard', () => {
  const isDark = signal(false);
  const topCardImage = (fixture: ReturnType<typeof MockRender>): HTMLImageElement =>
    ngMocks.find(fixture, '.hero-postcard__card--depth-0 .hero-live-photo__image').nativeElement as HTMLImageElement;

  beforeEach(() => {
    stubMatchMedia();
    isDark.set(false);

    return MockBuilder(HeroPostcard)
      .keep(HeroLivePhoto)
      .keep(NgOptimizedImage)
      .provide({ provide: PHOTO_RANDOM, useValue: fixedRandom })
      .mock(ThemeService, { isDark: isDark.asReadonly() });
  });

  it('renders every photo as a card but only loads the top three', () => {
    MockRender(HeroPostcard);

    expect(ngMocks.findAll('.hero-postcard__card')).toHaveLength(COUNT);
    expect(ngMocks.findAll('.hero-postcard__card .hero-live-photo__image')).toHaveLength(3);
  });

  it('opens on a daytime photo in light and an evening photo in dark', () => {
    const fixture = MockRender(HeroPostcard);
    const firstEvening = PHOTOS.find((photo) => photo.evening);

    expect(topCardImage(fixture).getAttribute('src')).toBe(PHOTOS[START].src);

    isDark.set(true);
    fixture.detectChanges();

    expect(topCardImage(fixture).getAttribute('src')).toBe(firstEvening?.src);
  });

  it('flips to the next photo and updates the caption and counter', () => {
    const fixture = MockRender(HeroPostcard);

    ngMocks.click('.hero-postcard__card--depth-0');
    fixture.detectChanges();

    const next = (START + 1) % COUNT;

    expect(topCardImage(fixture).getAttribute('src')).toBe(PHOTOS[next].src);
    expect(ngMocks.formatText(ngMocks.find('.hero-postcard__caption'))).toBe(PHOTOS[next].caption);
    expect(ngMocks.formatText(ngMocks.find('.hero-postcard__count'))).toBe(`${String(next + 1)} / ${String(COUNT)}`);
  });

  it('goes back with the previous control', () => {
    const fixture = MockRender(HeroPostcard);

    ngMocks.click('[aria-label="Previous photo"]');
    fixture.detectChanges();

    expect(topCardImage(fixture).getAttribute('src')).toBe(PHOTOS[(START - 1 + COUNT) % COUNT].src);
  });

  it('stops hinting once the visitor has flipped a photo', () => {
    const fixture = MockRender(HeroPostcard);

    expect(ngMocks.findAll('.hero-postcard__hint')).toHaveLength(1);

    ngMocks.click('[aria-label="Next photo"]');
    fixture.detectChanges();

    expect(ngMocks.findAll('.hero-postcard__hint')).toHaveLength(0);
  });
});
