import { afterNextRender, Component, ElementRef, inject, input, signal } from '@angular/core';
import { findSectionMoment } from '@core/utils/find-section-moment';
import { EmphasisPipe } from '@shared/pipes/emphasis/emphasis.pipe';

@Component({
  selector: 'app-section-header',
  imports: [EmphasisPipe],
  templateUrl: './section-header.html',
  styleUrl: './section-header.scss',
  host: { class: 'block' },
})
export class SectionHeader {
  public readonly eyebrow = input.required<string>();
  public readonly title = input.required<string>();
  public readonly description = input.required<string>();

  /** The section's time of day, from the page's day of moments. */
  protected readonly time = signal('');

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  public constructor() {
    afterNextRender(() => {
      this.time.set(findSectionMoment(this.element.nativeElement)?.time ?? '');
    });
  }
}
