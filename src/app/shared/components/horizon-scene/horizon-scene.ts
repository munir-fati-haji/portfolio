import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';
import { HorizonVariant } from './models/horizon-variant.model';

const STREAK_COUNT = 16;
const PLAY_AT = 0.3;

/**
 * A realistic sky and sea: a glowing sun on the horizon and broken streaks
 * of light on the water. The sunrise plays each time the scene comes into
 * view; the sunset waits until the visitor scrolls to it, then the sun goes
 * down and the sky dims. Once the scene is fully out of view it resets, so
 * coming back plays it again.
 *
 * The parent places it: it fills its positioned container, bleeds to the
 * viewport edges, and reads --horizon-sea-height, --horizon-sun-size and
 * --horizon-sun-x.
 */
@Component({
  selector: 'app-horizon-scene',
  templateUrl: './horizon-scene.html',
  styleUrl: './horizon-scene.scss',
  host: {
    'aria-hidden': 'true',
    '[class.horizon-scene--sunrise]': "variant() === 'sunrise'",
    '[class.horizon-scene--sunset]': "variant() === 'sunset'",
    '[class.horizon-scene--rising]': "variant() === 'sunrise' && visible()",
    '[class.horizon-scene--setting]': "variant() === 'sunset' && visible()",
  },
})
export class HorizonScene {
  public readonly variant = input.required<HorizonVariant>();

  protected readonly visible = signal(false);
  protected readonly streaks = Array.from({ length: STREAK_COUNT }, (_, index) => index);
  protected readonly waves = [0, 1, 2, 3, 4, 5];

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  public constructor() {
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.intersectionRatio >= PLAY_AT) {
              this.visible.set(true);
            } else if (!entry.isIntersecting) {
              this.visible.set(false);
            }
          }
        },
        { threshold: [0, PLAY_AT] },
      );

      observer.observe(this.element.nativeElement);
      this.destroyRef.onDestroy(() => {
        observer.disconnect();
      });
    });
  }
}
