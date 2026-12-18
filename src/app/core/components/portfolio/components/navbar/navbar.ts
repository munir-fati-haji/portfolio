import { Component, inject, signal } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActiveSectionService } from '@core/services/active-section/active-section.service';
import { ThemeService } from '@core/services/theme/theme.service';
import { MobileMenu } from './components/mobile-menu/mobile-menu';
import { NAVBAR_BRAND } from './data/navbar-brand';
import { NAVBAR_LINKS } from './data/navbar-links';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, MatButtonModule, MatIconModule, MatTooltipModule, MobileMenu],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  protected readonly activeSectionService = inject(ActiveSectionService);
  protected readonly themeService = inject(ThemeService);
  protected readonly brand = NAVBAR_BRAND;
  protected readonly links = NAVBAR_LINKS;
  protected readonly menuOpen = signal(false);

  protected isActive(route: string): boolean {
    return this.activeSectionService.sectionId() === this.getSectionId(route);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  private getSectionId(route: string): string {
    return route === '/' ? 'hero' : route.slice(1);
  }
}
