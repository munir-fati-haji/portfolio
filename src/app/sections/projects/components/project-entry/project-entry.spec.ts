import { DecimalPipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { PROJECTS } from '../../data/projects';
import { ProjectDialog } from '../project-dialog/project-dialog';
import { ProjectEntry } from './project-entry';

describe('ProjectEntry', () => {
  const project = PROJECTS[1];

  const dialog = { open: vi.fn() };

  beforeEach(() => MockBuilder(ProjectEntry).keep(DecimalPipe).provide({ provide: MatDialog, useValue: dialog }));

  it('sets the entry as an index line with its number, title, type and stack', () => {
    MockRender(ProjectEntry, { project, position: 2 });

    expect(ngMocks.formatText(ngMocks.find('.project-entry__digits'))).toBe('02');
    expect(ngMocks.formatText(ngMocks.find('.project-entry__open'))).toBe(project.title);
    expect(ngMocks.formatText(ngMocks.find('.project-entry__type'))).toBe(project.type);
    expect(ngMocks.formatText(ngMocks.find('.project-entry__description'))).toBe(project.description);
    expect(ngMocks.findAll('.project-entry__stack-item').map((item) => ngMocks.formatText(item))).toEqual(
      project.stack,
    );
  });

  it('opens the field notes dialog with the project', () => {
    MockRender(ProjectEntry, { project, position: 2 });

    ngMocks.click('.project-entry__open');

    expect(dialog.open).toHaveBeenCalledWith(
      ProjectDialog,
      expect.objectContaining({
        data: project,
        height: '100dvh',
        panelClass: 'portfolio-dialog',
        position: { right: '0' },
      }),
    );
  });
});
