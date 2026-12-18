import { provideRouter } from '@angular/router';
import { MockBuilder, MockRender } from 'ng-mocks';

import { DAY_MOMENTS } from '@core/data/day-moments';
import { ActiveSectionService } from '@core/services/active-section/active-section.service';
import { DayRail } from './day-rail';

describe('DayRail', () => {
  beforeEach(() => MockBuilder(DayRail).keep(ActiveSectionService).provide(provideRouter([])));

  it('renders a tick for every moment of the day', () => {
    const fixture = MockRender(DayRail);
    const ticks = (fixture.nativeElement as HTMLElement).querySelectorAll('.day-rail__tick');

    expect(ticks).toHaveLength(Object.keys(DAY_MOMENTS).length);
  });

  it('shows the time of the active section', () => {
    const fixture = MockRender(DayRail);
    const activeSection = fixture.point.injector.get(ActiveSectionService);

    activeSection.setSectionId('contact');
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent;

    expect(text).toContain(DAY_MOMENTS['contact'].time);
    expect(text).toContain(DAY_MOMENTS['contact'].label);
  });
});
