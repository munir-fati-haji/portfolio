import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { EDUCATION_ITEMS } from '../../data/education-items';
import { EducationDialog } from './education-dialog';

describe('EducationDialog', () => {
  const education = EDUCATION_ITEMS[0];

  beforeEach(() => MockBuilder(EducationDialog).provide({ provide: MAT_DIALOG_DATA, useValue: education }));

  const text = (selector: string): string => ngMocks.formatText(ngMocks.find(selector));
  const texts = (selector: string): string[] => ngMocks.findAll(selector).map((item) => ngMocks.formatText(item));

  it('prints the degree as a journal page with the graduation year as watermark', () => {
    MockRender(EducationDialog);

    expect(text('.journal-sheet__spine')).toBe('12:00 · Education');
    expect(text('.journal-sheet__watermark')).toBe('2023');
    expect(text('.journal-sheet__kicker')).toBe(education.school);
    expect(text('.journal-sheet__title')).toBe(education.degree);
    expect(text('.journal-sheet__lead')).toBe(education.description);
  });

  it('puts the period, place and grade on the ticket stub', () => {
    MockRender(EducationDialog);

    expect(text('.journal-sheet__stub-number')).toBe('2023');
    expect(texts('.journal-sheet__fact-value')).toEqual(['Oct 2021 – Jun 2023', education.location, education.grade]);
  });

  it('numbers what was learned and lists the subjects on one line', () => {
    MockRender(EducationDialog);

    expect(texts('.journal-sheet__number')).toEqual(
      education.highlights.map((_, index) => String(index + 1).padStart(2, '0')),
    );
    expect(texts('.journal-sheet__subject')).toEqual(education.skills.map((skill) => skill.name));
    expect(ngMocks.findAll('[mat-dialog-close]')).toHaveLength(2);
  });
});
