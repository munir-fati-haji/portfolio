import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { HeroPostcardPhoto } from '../../models/hero-postcard-photo.model';
import { HeroLivePhoto } from './hero-live-photo';

const livePhoto: HeroPostcardPhoto = {
  src: '/images/photos/test.webp',
  video: '/images/photos/test.mp4',
  width: 1200,
  height: 1600,
  alt: 'A test photo',
  caption: 'Test.',
  evening: false,
};

/** The test DOM has no matchMedia; report no reduced-motion preference. */
const stubMatchMedia = (): void => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (query: string) => ({ matches: false, media: query }) as unknown as MediaQueryList,
  });
};

describe('HeroLivePhoto', () => {
  beforeEach(() => {
    stubMatchMedia();

    return MockBuilder(HeroLivePhoto).keep(NgOptimizedImage).keep(IMAGE_LOADER);
  });

  it('shows the photo at its own size', () => {
    MockRender(HeroLivePhoto, { photo: livePhoto, active: false });
    const image = ngMocks.find('.hero-live-photo__image').nativeElement as HTMLImageElement;

    expect(image.getAttribute('src')).toBe(livePhoto.src);
    expect(image.getAttribute('srcset')).toContain('/images/photos/test-480.webp 480w');
    expect(image.getAttribute('width')).toBe('1200');
    expect(image.getAttribute('height')).toBe('1600');
  });

  it('loads the clip on the top card once its photo is on screen', () => {
    const fixture = MockRender(HeroLivePhoto, { photo: livePhoto, active: false });

    expect(ngMocks.findAll('video')).toHaveLength(0);

    fixture.componentInstance.active = true;
    fixture.detectChanges();

    expect(ngMocks.findAll('video')).toHaveLength(0);

    ngMocks.trigger(ngMocks.find('.hero-live-photo__image'), 'load');
    fixture.detectChanges();

    const video = ngMocks.find('video').nativeElement as HTMLVideoElement;

    expect(video.getAttribute('src')).toBe(livePhoto.video);
    expect(video.muted).toBe(true);
    expect(ngMocks.formatText(ngMocks.find('.hero-live-photo__badge'))).toBe('Live');
  });

  it('has no clip or badge for a still photo', () => {
    MockRender(HeroLivePhoto, { photo: { ...livePhoto, video: undefined }, active: true });

    expect(ngMocks.findAll('video')).toHaveLength(0);
    expect(ngMocks.findAll('.hero-live-photo__badge')).toHaveLength(0);
  });
});
