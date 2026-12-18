import { MockBuilder, MockedComponentFixture, MockRender, ngMocks } from 'ng-mocks';

import { ContactCopyButton } from './contact-copy-button';

describe('ContactCopyButton', () => {
  beforeEach(() => MockBuilder(ContactCopyButton));

  interface CopyButtonParams {
    text: string;
    accessibleLabel: string;
    copied: boolean;
  }

  const render = (copied: boolean): MockedComponentFixture<ContactCopyButton, CopyButtonParams> =>
    MockRender(ContactCopyButton, { text: 'Copy', accessibleLabel: 'Copy GitHub link', copied });

  it('shows the word and an accessible label', () => {
    render(false);

    const button = ngMocks.find('button');

    expect(button.attributes['aria-label']).toBe('Copy GitHub link');
    expect(ngMocks.formatText(ngMocks.find('.contact-copy-button__word'))).toBe('Copy');
    expect(ngMocks.find('.contact-copy-button__stamp').attributes['aria-hidden']).toBe('true');
  });

  it('stamps the confirmation over the word when copied', () => {
    const fixture = render(true);

    expect((fixture.point.nativeElement as HTMLElement).classList).toContain('contact-copy-button--copied');
    expect(ngMocks.find('.contact-copy-button__stamp').attributes['aria-hidden']).toBe('false');
  });

  it('asks the parent to copy on click', () => {
    const fixture = render(false);
    const spy = vi.fn();
    fixture.point.componentInstance.copyRequested.subscribe(spy);

    ngMocks.click('button');

    expect(spy).toHaveBeenCalledTimes(1);
  });
});
