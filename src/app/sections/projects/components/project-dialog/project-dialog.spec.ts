import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { PROJECTS } from '../../data/projects';
import { ProjectDialog } from './project-dialog';

describe('ProjectDialog', () => {
  const project = PROJECTS[1];

  beforeEach(() => MockBuilder(ProjectDialog).provide({ provide: MAT_DIALOG_DATA, useValue: project }));

  const text = (selector: string): string => ngMocks.formatText(ngMocks.find(selector));
  const texts = (selector: string): string[] => ngMocks.findAll(selector).map((item) => ngMocks.formatText(item));

  it('prints the project as a journal page numbered by its place in the index', () => {
    MockRender(ProjectDialog);

    expect(text('.journal-sheet__spine')).toBe('15:00 · Projects');
    expect(text('.journal-sheet__running-head')).toBe(`Projects / 02 of ${String(PROJECTS.length).padStart(2, '0')}`);
    expect(text('.journal-sheet__watermark')).toBe('02');
    expect(text('.journal-sheet__kicker')).toBe(project.type);
    expect(text('.journal-sheet__title')).toBe(project.title);
    expect(text('.journal-sheet__lead')).toBe(project.description);
  });

  it('counts the notes and tools on the ticket stub', () => {
    MockRender(ProjectDialog);

    expect(texts('.journal-sheet__fact-value')).toEqual([
      String(project.impact.length).padStart(2, '0'),
      String(project.stack.length).padStart(2, '0'),
    ]);
  });

  it('lays out numbered field notes and a slashed stack line', () => {
    MockRender(ProjectDialog);

    expect(texts('.journal-sheet__note')).toEqual(project.impact);
    expect(texts('.journal-sheet__number')).toEqual(
      project.impact.map((_, index) => String(index + 1).padStart(2, '0')),
    );
    expect(texts('.journal-sheet__tool')).toEqual(project.stack);
    expect(ngMocks.findAll('[mat-dialog-close]')).toHaveLength(2);
  });
});
