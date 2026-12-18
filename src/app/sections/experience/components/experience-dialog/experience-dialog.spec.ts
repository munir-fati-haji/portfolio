import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { EXPERIENCE_ITEMS } from '../../data/experience-items';
import { ExperienceDialog } from './experience-dialog';

describe('ExperienceDialog', () => {
  const render = (index: number): void => {
    MockRender(ExperienceDialog, null, {
      providers: [{ provide: MAT_DIALOG_DATA, useValue: EXPERIENCE_ITEMS[index] }],
    });
  };

  beforeEach(() => MockBuilder(ExperienceDialog));

  const text = (selector: string): string => ngMocks.formatText(ngMocks.find(selector));
  const texts = (selector: string): string[] => ngMocks.findAll(selector).map((item) => ngMocks.formatText(item));

  it('prints the role as a journal page with a spine and a start-year watermark', () => {
    render(0);
    const experience = EXPERIENCE_ITEMS[0];

    expect(text('.journal-sheet__spine')).toBe('10:00 · Experience');
    expect(text('.journal-sheet__running-head')).toBe(
      `Experience / 01 of ${String(EXPERIENCE_ITEMS.length).padStart(2, '0')}`,
    );
    expect(text('.journal-sheet__watermark')).toBe('2026');
    expect(text('.journal-sheet__title')).toBe(experience.role);
    expect(text('.journal-sheet__lead')).toBe(experience.summary);
  });

  it('shows the dates and place on the ticket stub', () => {
    render(1);

    expect(text('.journal-sheet__stub-number')).toBe('02');
    expect(texts('.journal-sheet__fact-value')).toEqual(['Feb 2026', 'May 2026', EXPERIENCE_ITEMS[1].location]);
  });

  it('writes Now for the current role', () => {
    render(0);

    expect(texts('.journal-sheet__fact-value')[1]).toBe('Now');
  });

  it('numbers the highlights and lists the tools on one slashed line', () => {
    render(0);
    const experience = EXPERIENCE_ITEMS[0];

    expect(texts('.journal-sheet__number')).toEqual(
      experience.highlights.map((_, index) => String(index + 1).padStart(2, '0')),
    );
    expect(texts('.journal-sheet__tool')).toEqual(experience.skills.map((skill) => skill.name));
    expect(ngMocks.findAll('.journal-sheet__slash')).toHaveLength(experience.skills.length - 1);
  });

  it('closes from the top control and the back link', () => {
    render(0);

    expect(text('.journal-sheet__close')).toBe('Close ✕');
    expect(text('.journal-sheet__back')).toBe('← Back to the page');
    expect(ngMocks.findAll('[mat-dialog-close]')).toHaveLength(2);
  });
});
