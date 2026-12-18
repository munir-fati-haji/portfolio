import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionHeader } from '@shared/components/section-header/section-header';
import { EducationDegree } from './components/education-degree/education-degree';
import { EDUCATION_CERTIFICATES } from './data/education-certificates';
import { EDUCATION_DESCRIPTION, EDUCATION_EYEBROW, EDUCATION_TITLE } from './data/education-copy';
import { EDUCATION_ITEMS } from './data/education-items';
import { WUT_AMBASSADOR_PROFILE_URL } from './data/education-links';
import { Education } from './education';

describe('Education', () => {
  beforeEach(() => MockBuilder(Education).mock(SectionHeader).mock(EducationDegree));

  const render = (): HTMLElement => MockRender(Education).nativeElement as HTMLElement;

  it('passes copy to the section header', () => {
    MockRender(Education);

    const sectionHeader = ngMocks.find(SectionHeader);

    expect(ngMocks.input(sectionHeader, 'eyebrow')).toBe(EDUCATION_EYEBROW);
    expect(ngMocks.input(sectionHeader, 'title')).toBe(EDUCATION_TITLE);
    expect(ngMocks.input(sectionHeader, 'description')).toBe(EDUCATION_DESCRIPTION);
  });

  it('sets every degree as an entry and mirrors every second one', () => {
    MockRender(Education);

    const degrees = ngMocks.findAll(EducationDegree);

    expect(degrees).toHaveLength(EDUCATION_ITEMS.length);
    expect(ngMocks.input(degrees[0], 'education')).toEqual(EDUCATION_ITEMS[0]);
    expect(ngMocks.input(degrees[0], 'mirrored')).toBe(false);
    expect(ngMocks.input(degrees[1], 'mirrored')).toBe(true);
  });

  it('stamps each language certificate with its level', () => {
    const element = render();
    const levels = Array.from(element.querySelectorAll('.education__stamp-level')).map((el) => el.textContent.trim());

    expect(levels).toEqual(['A2', 'A1']);
    expect(element.querySelectorAll('.education__stamp-row')).toHaveLength(EDUCATION_CERTIFICATES.length);
    expect(element.querySelector('.education__stamps-title')?.textContent).toContain('Polish, A1 to A2.');
    expect(element.querySelector('.education__stamp-course')?.textContent).toContain(
      'Polish Language Preparatory Course',
    );
  });

  it('links to the official ambassador profile in a new tab', () => {
    const link = render().querySelector<HTMLAnchorElement>('.education__ambassador');

    expect(link?.getAttribute('href')).toBe(WUT_AMBASSADOR_PROFILE_URL);
    expect(link?.target).toBe('_blank');
    expect(link?.rel).toBe('noopener noreferrer');
  });
});
