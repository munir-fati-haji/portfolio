import { DAY_MOMENTS } from '../data/day-moments';
import { DayMoment } from '../models/day-moment.model';

/** Finds the moment of the day for the page section that contains an element. */
export function findSectionMoment(element: HTMLElement): DayMoment | undefined {
  const sectionId = element.closest<HTMLElement>('[data-section-id]')?.dataset['sectionId'];

  return sectionId ? DAY_MOMENTS[sectionId] : undefined;
}
