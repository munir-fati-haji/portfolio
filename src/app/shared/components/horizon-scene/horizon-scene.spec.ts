import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { HorizonScene } from './horizon-scene';

describe('HorizonScene', () => {
  beforeEach(() => MockBuilder(HorizonScene));

  it('marks the variant on the host and hides the scene from assistive tech', () => {
    const fixture = MockRender(HorizonScene, { variant: 'sunset' });
    const host = fixture.point.nativeElement as HTMLElement;

    expect(host.classList).toContain('horizon-scene--sunset');
    expect(host.getAttribute('aria-hidden')).toBe('true');
  });

  it('draws the sun, the swell and the streaks of its reflection', () => {
    MockRender(HorizonScene, { variant: 'sunrise' });

    expect(ngMocks.findAll('.horizon-scene__sun')).toHaveLength(1);
    expect(ngMocks.findAll('.horizon-scene__wave')).toHaveLength(6);
    expect(ngMocks.findAll('.horizon-scene__streak')).toHaveLength(16);
  });
});
