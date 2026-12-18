import { afterNextRender, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

/**
 * Lets a section rise into view the first time it scrolls into the viewport.
 * Its direct children follow one after another (see `.reveal` in styles.css).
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
        if (entries.some((entry) => entry.isIntersecting)) {
          this.isVisible.set(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );

    observer.observe(this.element.nativeElement);
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
    });
  }
}
