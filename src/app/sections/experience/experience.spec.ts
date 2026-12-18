import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionHeader } from '@shared/components/section-header/section-header';
import { ExperienceEntry } from './components/experience-entry/experience-entry';
import { EXPERIENCE_DESCRIPTION, EXPERIENCE_EYEBROW, EXPERIENCE_TITLE } from './data/experience-copy';
import { EXPERIENCE_ITEMS } from './data/experience-items';
import { EXPERIENCE_METRICS } from './data/experience-metrics';
import { Experience } from './experience';

describe('Experience', () => {
  beforeEach(() => MockBuilder(Experience).mock(SectionHeader).mock(ExperienceEntry));

  it('passes copy to the section header', () => {
    MockRender(Experience);

    const sectionHeader = ngMocks.find(SectionHeader);

    expect(ngMocks.input(sectionHeader, 'eyebrow')).toBe(EXPERIENCE_EYEBROW);
    expect(ngMocks.input(sectionHeader, 'title')).toBe(EXPERIENCE_TITLE);
    expect(ngMocks.input(sectionHeader, 'description')).toBe(EXPERIENCE_DESCRIPTION);
  });

  it('prints every metric as a figure with its label', () => {
    const fixture = MockRender(Experience);
    const nativeElement = fixture.nativeElement as HTMLElement;
    const labels = Array.from(nativeElement.querySelectorAll('.experience__tide-label')).map((el) =>
      el.textContent.trim(),
    );
    const values = Array.from(nativeElement.querySelectorAll('.experience__tide-value')).map((el) =>
      el.textContent.trim(),
    );

    expect(labels).toEqual(EXPERIENCE_METRICS.map((metric) => metric.label));
    expect(values).toContain('v13 → v21');
  });

  it('writes one logbook entry per role, numbered in order', () => {
    MockRender(Experience);

    const entries = ngMocks.findAll(ExperienceEntry);

    expect(entries).toHaveLength(EXPERIENCE_ITEMS.length);
    expect(ngMocks.input(entries[0], 'experience')).toEqual(EXPERIENCE_ITEMS[0]);
    expect(ngMocks.input(entries[1], 'index')).toBe(1);
  });
});
