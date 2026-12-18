import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionHeader } from '@shared/components/section-header/section-header';
import { ContactCopyButton } from './components/contact-copy-button/contact-copy-button';
import { CONTACT_DESCRIPTION, CONTACT_EYEBROW, CONTACT_GOODNIGHT, CONTACT_TITLE } from './data/contact-copy';
import { CONTACT_EMAIL } from './data/contact-email';
import { CONTACT_PROFILES } from './data/contact-profiles';
import { Contact } from './contact';

describe('Contact', () => {
  beforeEach(() => MockBuilder(Contact).mock(SectionHeader).mock(ContactCopyButton));

  it('passes copy to the section header', () => {
    MockRender(Contact);

    const sectionHeader = ngMocks.find(SectionHeader);

    expect(ngMocks.input(sectionHeader, 'eyebrow')).toBe(CONTACT_EYEBROW);
    expect(ngMocks.input(sectionHeader, 'title')).toBe(CONTACT_TITLE);
    expect(ngMocks.input(sectionHeader, 'description')).toBe(CONTACT_DESCRIPTION);
  });

  it('sets the email address as a mail link split at the @', () => {
    MockRender(Contact);

    const email = ngMocks.find('.contact__email');

    expect(ngMocks.formatText(email)).toBe(CONTACT_EMAIL.value);
    expect(email.attributes['href']).toBe(CONTACT_EMAIL.href);
    expect(ngMocks.formatText(ngMocks.find('.contact__email-domain'))).toBe('@gmail.com');
  });

  it('renders each profile as a row that opens in a new tab', () => {
    MockRender(Contact);

    const links = ngMocks.findAll('.contact__profile-link');

    expect(links).toHaveLength(CONTACT_PROFILES.length);
    links.forEach((link, index) => {
      expect(link.attributes['href']).toBe(CONTACT_PROFILES[index].href);
      expect(link.attributes['target']).toBe('_blank');
      expect(link.attributes['rel']).toContain('noopener');
    });
  });

  it('gives every address a copy control written as a word', () => {
    MockRender(Contact);

    const buttons = ngMocks.findAll(ContactCopyButton);

    expect(buttons).toHaveLength(CONTACT_PROFILES.length + 1);
    expect(ngMocks.input(buttons[0], 'text')).toBe('Copy address');
    expect(ngMocks.input(buttons[1], 'text')).toBe('Copy');
    expect(ngMocks.input(buttons[0], 'copied')).toBe(false);
  });

  it('ends the day with the goodnight line', () => {
    MockRender(Contact);

    expect(ngMocks.formatText(ngMocks.find('.contact__goodnight'))).toBe(CONTACT_GOODNIGHT);
  });
});

describe('Contact copying', () => {
  beforeEach(() => MockBuilder(Contact).mock(SectionHeader).mock(ContactCopyButton));

  afterEach(() => {
    vi.useRealTimers();
  });

  it('copies an address, confirms it, announces it, then resets', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    const fixture = MockRender(Contact);
    const emailButton = ngMocks.findAll(ContactCopyButton)[0];

    ngMocks.output(emailButton, 'copyRequested').emit();
    await vi.advanceTimersByTimeAsync(0);
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL.value);
    expect(ngMocks.input(ngMocks.findAll(ContactCopyButton)[0], 'copied')).toBe(true);
    expect(ngMocks.formatText(ngMocks.find('.contact__announcer'))).toContain(CONTACT_EMAIL.value);

    await vi.advanceTimersByTimeAsync(2200);
    fixture.detectChanges();

    expect(ngMocks.input(ngMocks.findAll(ContactCopyButton)[0], 'copied')).toBe(false);
  });
});
