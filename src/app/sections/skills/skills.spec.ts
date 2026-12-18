import { DecimalPipe } from '@angular/common';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionHeader } from '@shared/components/section-header/section-header';
import { SKILL_CATEGORIES } from './data/skill-categories';
import { SKILL_STATS } from './data/skill-stats';
import { SKILLS_DESCRIPTION, SKILLS_EYEBROW, SKILLS_TITLE } from './data/skills-copy';
import { Skills } from './skills';

describe('Skills', () => {
  beforeEach(() => MockBuilder(Skills).keep(DecimalPipe).mock(SectionHeader));

  it('passes copy to the section header', () => {
    MockRender(Skills);

    const sectionHeader = ngMocks.find(SectionHeader);

    expect(ngMocks.input(sectionHeader, 'eyebrow')).toBe(SKILLS_EYEBROW);
    expect(ngMocks.input(sectionHeader, 'title')).toBe(SKILLS_TITLE);
    expect(ngMocks.input(sectionHeader, 'description')).toBe(SKILLS_DESCRIPTION);
  });

  it('sets the four headline tools in the glance strip', () => {
    MockRender(Skills);

    const values = ngMocks.findAll('.skills__glance-value').map((item) => ngMocks.formatText(item));
    const labels = ngMocks.findAll('.skills__glance-label').map((item) => ngMocks.formatText(item));

    expect(values).toEqual(SKILL_STATS.map((stat, index) => `0${String(index + 1)} ${stat.value}`));
    expect(labels).toEqual(SKILL_STATS.map((stat) => stat.label));
  });

  it('writes one ruled line per category with every skill on it', () => {
    MockRender(Skills);

    const rows = ngMocks.findAll('.skills__row');

    expect(rows).toHaveLength(SKILL_CATEGORIES.length);

    SKILL_CATEGORIES.forEach((category, index) => {
      const row = rows[index];

      expect(ngMocks.formatText(ngMocks.find(row, '.skills__row-title'))).toBe(category.title);
      expect(ngMocks.formatText(ngMocks.find(row, '.skills__row-description'))).toBe(category.description);
      expect(ngMocks.findAll(row, '.skills__name')).toHaveLength(category.skills.length);
    });
  });

  it('reads each category from its strongest level down, with a matching tide mark', () => {
    MockRender(Skills);

    const firstRow = ngMocks.findAll('.skills__row')[0];
    const levels = ngMocks.findAll(firstRow, '.skills__level');
    const levelNames = ngMocks.findAll(firstRow, '.skills__level-name').map((item) => ngMocks.formatText(item));

    expect(levelNames).toEqual(['Advanced', 'Strong', 'Practical']);
    expect(ngMocks.findAll(levels[0], '.skills__tide-mark--filled')).toHaveLength(4);
    expect(ngMocks.findAll(levels[2], '.skills__tide-mark--filled')).toHaveLength(2);
    expect(ngMocks.formatText(ngMocks.find(levels[0], '.skills__experience'))).toBe('3+ years');
  });
});
