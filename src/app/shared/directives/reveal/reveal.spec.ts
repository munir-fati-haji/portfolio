import { Component } from '@angular/core';
import { MockBuilder, MockRender } from 'ng-mocks';

import { RevealDirective } from './reveal';

@Component({
  selector: 'app-test-host',
  imports: [RevealDirective],
  template: '<section appReveal><p>Content</p></section>',
})
class TestHost {}

describe('RevealDirective', () => {
  beforeEach(() => MockBuilder(TestHost).keep(RevealDirective));

  it('marks the host as a reveal section', () => {
    const fixture = MockRender(TestHost);
    const section = (fixture.nativeElement as HTMLElement).querySelector('section');

    expect(section?.classList).toContain('reveal');
  });
});
