import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component, computed, ElementRef, input, signal, viewChild } from '@angular/core';
import { HeroPostcardPhoto } from '../../models/hero-postcard-photo.model';
import { photoLoader } from '../../utils/photo-loader';

/** On a slow or data-saving connection, Live Photos stay still. */
const allowsClips = (): boolean => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
    .connection;

  return !connection?.saveData && !['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '');
};

/**
 * One photo, shown as taken. A Live Photo plays its clip once when it comes
 * to the top of the stack, and again on hover, like on an iPhone.
 *
 * Phones get a 480 or 960px copy instead of the 1600px file, a 48px copy
 * draws the coloured glow and shows while the photo loads, and the clip
 * only starts downloading once the photo itself is on screen.
 */
@Component({
  selector: 'app-hero-live-photo',
  imports: [NgOptimizedImage],
  templateUrl: './hero-live-photo.html',
  styleUrl: './hero-live-photo.scss',
  providers: [{ provide: IMAGE_LOADER, useValue: photoLoader }],
  host: {
    '[class.hero-live-photo--playing]': 'playing()',
    '[class.hero-live-photo--active]': 'active()',
    '(mouseenter)': 'replay()',
  },
})
export class HeroLivePhoto {
  public readonly photo = input.required<HeroPostcardPhoto>();
  /** Only the top card plays and loads its clip. */
  public readonly active = input(false);
  public readonly priority = input(false);

  protected readonly playing = signal(false);
  protected readonly loaded = signal(false);
  /** Cards behind the top one load straight away too: they have no size until they do. */
  protected readonly loading = computed(() => (this.priority() ? undefined : 'eager'));
  /** The top card is a Live Photo and the connection can take its clip. */
  protected readonly isLive = computed(() => this.photo().video !== undefined && this.active() && this.clipsAllowed);
  protected readonly showClip = computed(() => this.isLive() && this.loaded());
  protected readonly autoplay = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  private readonly clipsAllowed = allowsClips();
  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('video');

  protected replay(): void {
    const video = this.video()?.nativeElement;

    if (!video) {
      return;
    }

    video.currentTime = 0;
    video.play().catch(() => {
      this.playing.set(false);
    });
  }
}
