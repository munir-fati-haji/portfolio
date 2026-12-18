import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DAY_MOMENTS } from '@core/data/day-moments';
import { ActiveSectionService } from '@core/services/active-section/active-section.service';

/**
 * A small timeline on the right edge: the sun travels down it as the visitor
 * moves through the day, and each tick jumps to that moment.
 */
@Component({
  selector: 'app-day-rail',
  imports: [RouterLink, MatTooltipModule],
  templateUrl: './day-rail.html',
  styleUrl: './day-rail.scss',
  host: { '[style.--day-progress]': 'progress()' },
})
export class DayRail {
  protected readonly moments = Object.entries(DAY_MOMENTS).map(([sectionId, moment]) => ({
    ...moment,
    sectionId,
    route: sectionId === 'hero' ? '/' : `/${sectionId}`,
  }));

  private readonly activeSectionService = inject(ActiveSectionService);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  protected readonly activeIndex = computed(() =>
    Math.max(
      this.moments.findIndex((moment) => moment.sectionId === this.activeSectionService.sectionId()),
      0,
    ),
  );

  // eslint-disable-next-line @typescript-eslint/member-ordering
  protected readonly active = computed(() => this.moments[this.activeIndex()]);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  protected readonly progress = computed(() => this.activeIndex() / (this.moments.length - 1));
}
