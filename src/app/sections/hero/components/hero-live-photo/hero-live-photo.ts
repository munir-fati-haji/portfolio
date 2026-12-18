import { NgOptimizedImage } from '@angular/common';
import { Component, ElementRef, input, signal, viewChild } from '@angular/core';
import { HeroPostcardPhoto } from '../../models/hero-postcard-photo.model';

/**
 * One photo, shown as taken. A Live Photo plays its clip once when it comes
 * to the top of the stack, and again on hover, like on an iPhone.
 */
@Component({
  selector: 'app-hero-live-photo',
  imports: [NgOptimizedImage],
  templateUrl: './hero-live-photo.html',
  styleUrl: './hero-live-photo.scss',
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
  protected readonly autoplay = !matchMedia('(prefers-reduced-motion: reduce)').matches;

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
