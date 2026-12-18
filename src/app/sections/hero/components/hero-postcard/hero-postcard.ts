import { Component, computed, DestroyRef, effect, inject, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, switchMap, timer } from 'rxjs';
import { ThemeService } from '@core/services/theme/theme.service';
import { HeroLivePhoto } from '../hero-live-photo/hero-live-photo';
import { HERO_PHOTO_GROUPS } from '../../data/hero-postcard-photos';
import { PHOTO_RANDOM } from '../../tokens/photo-random.token';
import { arrangePhotos } from '../../utils/arrange-photos';

const SWIPE_DISTANCE = 40;
const TOSS_DURATION = 650;

/**
 * A stack of my photos, in a fresh mixed order on every visit. Click, tap,
 * swipe or use the arrow keys to flip to the next one; the top card gently
 * nudges until the visitor has tried it once.
 */
@Component({
  selector: 'app-hero-postcard',
  imports: [HeroLivePhoto],
  templateUrl: './hero-postcard.html',
  styleUrl: './hero-postcard.scss',
})
export class HeroPostcard {
  protected readonly photos = arrangePhotos(HERO_PHOTO_GROUPS, inject(PHOTO_RANDOM));
  protected readonly current = signal(0);
  protected readonly tossing = signal<number | null>(null);
  protected readonly touched = signal(false);
  protected readonly currentPhoto = computed(() => this.photos[this.current()]);

  private readonly themeService = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly tosses = new Subject<number>();
  private pointerStartX: number | null = null;
  private swiped = false;

  public constructor() {
    // The stack opens on a daytime photo in light, an evening one in dark.
    effect(() => {
      const isDark = this.themeService.isDark();

      untracked(() => {
        this.current.set(
          Math.max(
            this.photos.findIndex((photo) => photo.evening === isDark),
            0,
          ),
        );
      });
    });

    this.tosses
      .pipe(
        switchMap((index) => {
          this.tossing.set(index);

          return timer(TOSS_DURATION);
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.tossing.set(null);
      });
  }

  /** 0 is the top card, 1 the one under it, and so on. */
  protected depth(index: number): number {
    return (index - this.current() + this.photos.length) % this.photos.length;
  }

  protected cardClass(index: number): string {
    const tossing = this.tossing() === index ? ' hero-postcard__card--tossing' : '';

    return `hero-postcard__card hero-postcard__card--depth-${String(this.depth(index))}${tossing}`;
  }

  protected cardLabel(index: number): string {
    return `Photo ${String(index + 1)} of ${String(this.photos.length)}. Show the next photo`;
  }

  protected next(): void {
    this.touched.set(true);
    this.tosses.next(this.current());
    this.current.update((index) => (index + 1) % this.photos.length);
  }

  protected previous(): void {
    this.touched.set(true);
    this.current.update((index) => (index - 1 + this.photos.length) % this.photos.length);
  }

  /** A tap, click, Enter or Space shows the next photo (unless it was a swipe). */
  protected onCardClick(): void {
    if (this.swiped) {
      this.swiped = false;

      return;
    }

    this.next();
  }

  protected onPointerDown(event: PointerEvent): void {
    this.pointerStartX = event.clientX;
  }

  protected onPointerUp(event: PointerEvent): void {
    if (this.pointerStartX === null) {
      return;
    }

    const distance = event.clientX - this.pointerStartX;

    this.pointerStartX = null;

    if (Math.abs(distance) < SWIPE_DISTANCE) {
      return;
    }

    this.swiped = true;

    if (distance > 0) {
      this.previous();
    } else {
      this.next();
    }
  }
}
