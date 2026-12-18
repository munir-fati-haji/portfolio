import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionHeader } from '@shared/components/section-header/section-header';
import { COMMUNITY_DESCRIPTION, COMMUNITY_EYEBROW, COMMUNITY_SITE, COMMUNITY_TITLE } from './data/community-copy';
import { COMMUNITY_PIPELINE } from './data/community-pipeline';
import { COMMUNITY_RECEIPT } from './data/community-receipt';
import { COMMUNITY_STATS } from './data/community-stats';
import { Community } from './community';

describe('Community', () => {
  beforeEach(() => MockBuilder(Community).mock(SectionHeader));

  it('opens the chapter with the ECAP copy', () => {
    MockRender(Community);

    const header = ngMocks.find(SectionHeader);

    expect(ngMocks.input(header, 'eyebrow')).toBe(COMMUNITY_EYEBROW);
    expect(ngMocks.input(header, 'title')).toBe(COMMUNITY_TITLE);
    expect(ngMocks.input(header, 'description')).toBe(COMMUNITY_DESCRIPTION);
  });

  it('prints every receipt line and a zero total', () => {
    MockRender(Community);

    expect(ngMocks.findAll('.community__receipt-line')).toHaveLength(COMMUNITY_RECEIPT.length);
    expect(ngMocks.formatText(ngMocks.find('.community__receipt-total'))).toContain('0,00 zł');
  });

  it('lists the stats and every pipeline step in order', () => {
    MockRender(Community);

    expect(ngMocks.findAll('.community__stat')).toHaveLength(COMMUNITY_STATS.length);
    expect(ngMocks.findAll('.community__step-title').map((title) => ngMocks.formatText(title))).toEqual(
      COMMUNITY_PIPELINE.map((step) => step.title),
    );
  });

  it('links to the live site in a new tab', () => {
    MockRender(Community);

    const link = ngMocks.find('.community__link').nativeElement as HTMLAnchorElement;

    expect(link.getAttribute('href')).toBe(COMMUNITY_SITE.href);
    expect(link.getAttribute('target')).toBe('_blank');
  });
});
