import { photoLoader } from './photo-loader';

describe('photoLoader', () => {
  it('points to the saved copy for a known width', () => {
    expect(photoLoader({ src: '/images/photos/1234.webp', width: 480 })).toBe('/images/photos/1234-480.webp');
    expect(photoLoader({ src: '/images/photos/1234.webp', width: 48 })).toBe('/images/photos/1234-48.webp');
  });

  it('falls back to the full-size file', () => {
    expect(photoLoader({ src: '/images/photos/1234.webp' })).toBe('/images/photos/1234.webp');
    expect(photoLoader({ src: '/images/photos/1234.webp', width: 1600 })).toBe('/images/photos/1234.webp');
  });
});
