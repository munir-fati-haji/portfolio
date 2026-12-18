import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionHeader } from '@shared/components/section-header/section-header';
import { FOCUS_AREAS } from './data/focus-areas';
import { MARQUEE_PHRASES } from './data/marquee-phrases';
import { WORKING_ON_DESCRIPTION, WORKING_ON_EYEBROW, WORKING_ON_TITLE } from './data/working-on-copy';
import { WorkingOn } from './working-on';

describe('WorkingOn', () => {
  beforeEach(() => MockBuilder(WorkingOn).mock(SectionHeader));

  it('passes copy to the section header', () => {
    MockRender(WorkingOn);

    const sectionHeader = ngMocks.find(SectionHeader);

    expect(ngMocks.input(sectionHeader, 'eyebrow')).toBe(WORKING_ON_EYEBROW);
    expect(ngMocks.input(sectionHeader, 'title')).toBe(WORKING_ON_TITLE);
    expect(ngMocks.input(sectionHeader, 'description')).toBe(WORKING_ON_DESCRIPTION);
  });

  it('renders each focus area as a numbered row', () => {
    MockRender(WorkingOn);

    const items = ngMocks.findAll('.working-on__item');

    expect(items).toHaveLength(FOCUS_AREAS.length);
    FOCUS_AREAS.forEach((area, index) => {
      expect(ngMocks.formatText(ngMocks.find(items[index], '.working-on__index'))).toBe(`0${String(index + 1)}`);
      expect(ngMocks.formatText(ngMocks.find(items[index], '.working-on__label'))).toBe(area.label);
      expect(ngMocks.formatText(ngMocks.find(items[index], '.working-on__detail'))).toBe(area.detail);
    });
  });

  it('draws the marquee twice for a seamless loop and hides it from screen readers', () => {
    MockRender(WorkingOn);

    const marquee = ngMocks.find('.working-on__marquee');
    const lines = ngMocks.findAll('.working-on__line');

    expect((marquee.nativeElement as HTMLElement).getAttribute('aria-hidden')).toBe('true');
    expect(lines).toHaveLength(2);
    expect(ngMocks.findAll(lines[0], '.working-on__phrase')).toHaveLength(MARQUEE_PHRASES.length);
    expect(ngMocks.findAll(lines[0], '.working-on__phrase--italic')).toHaveLength(MARQUEE_PHRASES.length / 2);
  });
});
