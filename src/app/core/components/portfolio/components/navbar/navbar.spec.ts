import { signal } from '@angular/core';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';
import { vi } from 'vitest';

import { ThemeService } from '@core/services/theme/theme.service';
import { MobileMenu } from './components/mobile-menu/mobile-menu';
import { NAVBAR_BRAND } from './data/navbar-brand';
import { NAVBAR_LINKS } from './data/navbar-links';
import { Navbar } from './navbar';

describe('Navbar', () => {
  const themeService = {
    isDark: signal(true),
    toggleIcon: signal('light_mode'),
    toggleLabel: signal('Switch to light theme'),
    toggleTheme: vi.fn(),
  };

  beforeEach(() => {
    themeService.toggleTheme.mockClear();

    return MockBuilder(Navbar).mock(MobileMenu).provide({ provide: ThemeService, useValue: themeService });
  });

  it('renders brand and navigation links from data', () => {
    const fixture = MockRender(Navbar);
    const nativeElement = fixture.nativeElement as HTMLElement;
    const text = nativeElement.textContent;

    expect(text).toContain(NAVBAR_BRAND);
    NAVBAR_LINKS.forEach((link) => {
      expect(text).toContain(link.label);
    });
  });

  it('passes navigation data to the phone menu', () => {
    MockRender(Navbar);

    expect(ngMocks.input(ngMocks.find(MobileMenu), 'links')).toEqual(NAVBAR_LINKS);
  });

  it('opens and closes the phone menu from the menu button', () => {
    const fixture = MockRender(Navbar);
    const toggle = ngMocks.find('.navbar__menu-toggle');

    expect(ngMocks.input(ngMocks.find(MobileMenu), 'open')).toBe(false);
    expect(toggle.attributes['aria-expanded']).toBe('false');

    ngMocks.click(toggle);
    fixture.detectChanges();

    expect(ngMocks.input(ngMocks.find(MobileMenu), 'open')).toBe(true);
    expect(toggle.attributes['aria-label']).toBe('Close menu');
  });

  it('toggles the theme when the theme button is clicked', () => {
    const fixture = MockRender(Navbar);
    const nativeElement = fixture.nativeElement as HTMLElement;
    const themeButton = nativeElement.querySelector<HTMLButtonElement>('.navbar__theme-toggle');

    if (themeButton === null) {
      throw new Error('Navbar theme button was not found.');
    }

    themeButton.click();

    expect(themeService.toggleTheme).toHaveBeenCalledOnce();
  });
});
