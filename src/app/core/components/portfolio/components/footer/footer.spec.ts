import { MockBuilder, MockRender } from 'ng-mocks';

import { FOOTER_COPYRIGHT } from './data/footer-copyright';
import { FOOTER_LINKS } from './data/footer-links';
import { Footer } from './footer';

describe('Footer', () => {
  beforeEach(() => MockBuilder(Footer));

  it('renders the copyright line', () => {
    const fixture = MockRender(Footer);

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(FOOTER_COPYRIGHT);
  });

  it('renders a text link for every footer link, opening external ones in a new tab', () => {
    const fixture = MockRender(Footer);
    const anchors = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('.footer__link'),
    );

    expect(anchors.map((anchor) => anchor.textContent.trim())).toEqual(FOOTER_LINKS.map((link) => link.label));

    FOOTER_LINKS.forEach((link, index) => {
      expect(anchors[index].getAttribute('href')).toBe(link.href);
      expect(anchors[index].getAttribute('target')).toBe(link.external ? '_blank' : null);
    });
  });
});
