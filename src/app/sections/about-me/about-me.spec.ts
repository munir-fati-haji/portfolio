import { provideRouter } from '@angular/router';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionHeader } from '@shared/components/section-header/section-header';
import { ABOUT_DESCRIPTION, ABOUT_EYEBROW, ABOUT_SECOND_DESCRIPTION, ABOUT_TITLE } from './data/about-copy';
import { ABOUT_HIGHLIGHTS } from './data/about-highlights';
import { ABOUT_SKILLS } from './data/about-skills';
import { AboutMe } from './about-me';

describe('AboutMe', () => {
  beforeEach(() => MockBuilder(AboutMe).mock(SectionHeader).provide(provideRouter([])));

  it('opens the chapter with the about copy', () => {
    MockRender(AboutMe);

    const header = ngMocks.find(SectionHeader);

    expect(ngMocks.input(header, 'eyebrow')).toBe(ABOUT_EYEBROW);
    expect(ngMocks.input(header, 'title')).toBe(ABOUT_TITLE);
    expect(ngMocks.input(header, 'description')).toBe(ABOUT_DESCRIPTION);
  });

  it('sets the second paragraph as a pull quote', () => {
    MockRender(AboutMe);

    expect(ngMocks.formatText(ngMocks.find('.about-me__quote'))).toBe(ABOUT_SECOND_DESCRIPTION);
  });

  it('numbers every highlight and lists every daily tool', () => {
    MockRender(AboutMe);

    const items = ngMocks.findAll('.about-me__item');

    expect(items).toHaveLength(ABOUT_HIGHLIGHTS.length);
    expect(ngMocks.formatText(items[0])).toContain(`01${ABOUT_HIGHLIGHTS[0].title}`);
    expect(ngMocks.findAll('.about-me__tool').map((tool) => ngMocks.formatText(tool))).toEqual(ABOUT_SKILLS);
  });
});
