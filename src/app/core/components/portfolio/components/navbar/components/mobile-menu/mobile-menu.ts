import { DOCUMENT } from '@angular/common';
import { Component, effect, inject, input, model } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DAY_MOMENTS } from '@core/data/day-moments';
import { ActiveSectionService } from '@core/services/active-section/active-section.service';
import { NavbarLink } from '../../models/navbar-link.model';

/**
 * The phone and tablet menu: the day's timetable. Each page is listed with its
 * time of day, opened from the menu button before the logo.
 */
@Component({
  selector: 'app-mobile-menu',
  imports: [RouterLink],
  templateUrl: './mobile-menu.html',
  styleUrl: './mobile-menu.scss',
  host: {
    '[class.mobile-menu--open]': 'open()',
    '(document:keydown.escape)': 'close()',
  },
})
export class MobileMenu {
  public readonly links = input.required<NavbarLink[]>();
  public readonly open = model(false);

  private readonly activeSectionService = inject(ActiveSectionService);
  private readonly document = inject(DOCUMENT);

  public constructor() {
    // The page behind the menu stays still while it is open.
    effect(() => {
      this.document.documentElement.classList.toggle('portfolio--menu-open', this.open());
    });
  }

  protected isActive(route: string): boolean {
    return this.activeSectionService.sectionId() === this.sectionId(route);
  }

  protected timeOf(route: string): string {
    const id = this.sectionId(route);

    return id in DAY_MOMENTS ? DAY_MOMENTS[id].time : '';
  }

  protected close(): void {
    this.open.set(false);
  }

  private sectionId(route: string): string {
    return route === '/' ? 'hero' : route.slice(1);
  }
}
