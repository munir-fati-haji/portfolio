import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { ArrowIcon } from './arrow-icon';

describe('ArrowIcon', () => {
  beforeEach(() => MockBuilder(ArrowIcon));

  it('draws an up-right arrow hidden from assistive tech', () => {
    const fixture = MockRender(ArrowIcon, { direction: 'up-right' });

    expect((fixture.point.nativeElement as HTMLElement).getAttribute('aria-hidden')).toBe('true');
    expect(ngMocks.find('path').attributes['d']).toBe('M6 18L18 6M8.5 6H18v9.5');
  });

  it('points right by default', () => {
    MockRender(ArrowIcon);

    expect(ngMocks.find('path').attributes['d']).toBe('M4 12h16M13 5l7 7-7 7');
  });
});
