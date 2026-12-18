import { afterNextRender, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

const REVEAL_AT = 0.08;

/**
 * Lets a section rise into view every time it scrolls into the viewport. Once
 * it is fully out of view it resets, so the entrance plays again on the way
 * back. Its direct children follow one after another (see `.reveal` in
 * styles.css).
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[class.reveal--visible]': 'isVisible()',
  },
})
export class RevealDirective {
  protected readonly isVisible = signal(false);

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  public constructor() {
    afterNextRender(() => {
      this.observe();
    });
  }

  private observe(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.isVisible.set(true);

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= REVEAL_AT) {
            this.isVisible.set(true);
          } else if (!entry.isIntersecting) {
            this.isVisible.set(false);
          }
        }
      },
      { threshold: [0, REVEAL_AT], rootMargin: '0px 0px -6% 0px' },
    );

    observer.observe(this.element.nativeElement);
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
    });
  }
}
