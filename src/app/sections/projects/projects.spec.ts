import { DecimalPipe } from '@angular/common';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionHeader } from '@shared/components/section-header/section-header';
import { ProjectEntry } from './components/project-entry/project-entry';
import { PROJECTS } from './data/projects';
import { PROJECTS_DESCRIPTION, PROJECTS_EYEBROW, PROJECTS_TITLE } from './data/projects-copy';
import { Projects } from './projects';

describe('Projects', () => {
  beforeEach(() => MockBuilder(Projects).keep(DecimalPipe).mock(ProjectEntry).mock(SectionHeader));

  it('numbers one index entry per project', () => {
    MockRender(Projects);

    const entries = ngMocks.findAll(ProjectEntry);

    expect(entries).toHaveLength(PROJECTS.length);
    entries.forEach((entry, index) => {
      expect(ngMocks.input(entry, 'project')).toEqual(PROJECTS[index]);
      expect(ngMocks.input(entry, 'position')).toBe(index + 1);
    });
  });

  it('shows how many entries the index holds', () => {
    MockRender(Projects);

    expect(ngMocks.formatText(ngMocks.find('.projects__tally-count'))).toBe(`0${String(PROJECTS.length)}`);
  });

  it('passes copy to the section header', () => {
    MockRender(Projects);

    const sectionHeader = ngMocks.find(SectionHeader);

    expect(ngMocks.input(sectionHeader, 'eyebrow')).toBe(PROJECTS_EYEBROW);
    expect(ngMocks.input(sectionHeader, 'title')).toBe(PROJECTS_TITLE);
    expect(ngMocks.input(sectionHeader, 'description')).toBe(PROJECTS_DESCRIPTION);
  });
});
