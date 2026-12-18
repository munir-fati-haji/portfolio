import { signal } from '@angular/core';
import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { ActiveSectionService } from '@core/services/active-section/active-section.service';
import { NavbarLink } from '../../models/navbar-link.model';
import { MobileMenu } from './mobile-menu';

describe('MobileMenu', () => {
  const links: NavbarLink[] = [
    { label: 'Home', route: '/' },
    { label: 'Skills', route: '/skills' },
  ];

  beforeEach(() =>
    MockBuilder(MobileMenu).provide({ provide: ActiveSectionService, useValue: { sectionId: signal('skills') } }),
  );

  afterEach(() => {
    document.documentElement.classList.remove('portfolio--menu-open');
  });

  it('lists every page with its time of day and marks the current one', () => {
    MockRender(MobileMenu, { links, open: true });

    const rows = ngMocks.findAll('.mobile-menu__link').map((row) => ngMocks.formatText(row));

    expect(rows).toEqual(['07:00Home→', '13:30Skills→']);
    expect(ngMocks.find('.mobile-menu__link--active').attributes['aria-current']).toBe('page');
  });

  it('locks the page scroll while open and closes on Escape', () => {
    const fixture = MockRender(MobileMenu, { links, open: true });

    expect(document.documentElement.classList.contains('portfolio--menu-open')).toBe(true);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(document.documentElement.classList.contains('portfolio--menu-open')).toBe(false);
    expect((ngMocks.find('.mobile-menu__panel').nativeElement as HTMLElement).hasAttribute('inert')).toBe(true);
  });
});
