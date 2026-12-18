import { NgOptimizedImage } from '@angular/common';
import { signal } from '@angular/core';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { ThemeService } from '@core/services/theme/theme.service';
import { HERO_POSTCARD_PHOTOS } from '../../data/hero-postcard-photos';
import { HeroLivePhoto } from '../hero-live-photo/hero-live-photo';
import { HeroPostcard } from './hero-postcard';

/** The test DOM has no matchMedia; report no reduced-motion preference. */
const stubMatchMedia = (): void => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (query: string) => ({ matches: false, media: query }) as unknown as MediaQueryList,
  });
};

describe('HeroPostcard', () => {
  const isDark = signal(false);
  const topCardImage = (fixture: ReturnType<typeof MockRender>): HTMLImageElement =>
    ngMocks.find(fixture, '.hero-postcard__card--depth-0 img').nativeElement as HTMLImageElement;

  beforeEach(() => {
    stubMatchMedia();
    isDark.set(false);

    return MockBuilder(HeroPostcard)
      .keep(HeroLivePhoto)
      .keep(NgOptimizedImage)
      .mock(ThemeService, { isDark: isDark.asReadonly() });
  });

  it('renders every photo as a card but only loads the top three', () => {
    MockRender(HeroPostcard);

    expect(ngMocks.findAll('.hero-postcard__card')).toHaveLength(HERO_POSTCARD_PHOTOS.length);
    expect(ngMocks.findAll('.hero-postcard__card img')).toHaveLength(3);
  });

  it('opens on a daytime photo in light and an evening photo in dark', () => {
    const fixture = MockRender(HeroPostcard);
    const firstEvening = HERO_POSTCARD_PHOTOS.find((photo) => photo.evening);

    expect(topCardImage(fixture).getAttribute('src')).toBe(HERO_POSTCARD_PHOTOS[0].src);

    isDark.set(true);
    fixture.detectChanges();

    expect(topCardImage(fixture).getAttribute('src')).toBe(firstEvening?.src);
  });

  it('flips to the next photo and updates the caption and counter', () => {
    const fixture = MockRender(HeroPostcard);

    ngMocks.click('.hero-postcard__card--depth-0');
    fixture.detectChanges();

    expect(topCardImage(fixture).getAttribute('src')).toBe(HERO_POSTCARD_PHOTOS[1].src);
    expect(ngMocks.formatText(ngMocks.find('.hero-postcard__caption'))).toBe(HERO_POSTCARD_PHOTOS[1].caption);
    expect(ngMocks.formatText(ngMocks.find('.hero-postcard__count'))).toBe(
      `2 / ${String(HERO_POSTCARD_PHOTOS.length)}`,
    );
  });

  it('goes back with the previous control and wraps around', () => {
    const fixture = MockRender(HeroPostcard);

    ngMocks.click('[aria-label="Previous photo"]');
    fixture.detectChanges();

    expect(topCardImage(fixture).getAttribute('src')).toBe(HERO_POSTCARD_PHOTOS[HERO_POSTCARD_PHOTOS.length - 1].src);
  });

  it('stops hinting once the visitor has flipped a photo', () => {
    const fixture = MockRender(HeroPostcard);

    expect(ngMocks.findAll('.hero-postcard__hint')).toHaveLength(1);

    ngMocks.click('[aria-label="Next photo"]');
    fixture.detectChanges();

    expect(ngMocks.findAll('.hero-postcard__hint')).toHaveLength(0);
  });
});
