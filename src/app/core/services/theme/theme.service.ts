import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, inject, signal, Service } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent, map } from 'rxjs';
import { Theme } from './models/theme.model';

/**
 * Follows the operating system's colour scheme until the visitor picks one.
 * Toggling back to the system's scheme clears the saved choice, so the site
 * follows the system again from then on.
 */
@Service()
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly storageKey = 'portfolio-theme';
  private readonly darkQuery = this.document.defaultView?.matchMedia('(prefers-color-scheme: dark)');

  private readonly systemTheme = signal<Theme>(this.darkQuery?.matches ? 'dark' : 'light');
  private readonly chosenTheme = signal<Theme | null>(null);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  public readonly theme = computed<Theme>(() => this.chosenTheme() ?? this.systemTheme());
  // eslint-disable-next-line @typescript-eslint/member-ordering
  public readonly followsSystem = computed(() => this.chosenTheme() === null);
  // eslint-disable-next-line @typescript-eslint/member-ordering
  public readonly isDark = computed(() => this.theme() === 'dark');
  // eslint-disable-next-line @typescript-eslint/member-ordering
  public readonly toggleIcon = computed(() => (this.isDark() ? 'light_mode' : 'dark_mode'));
  // eslint-disable-next-line @typescript-eslint/member-ordering
  public readonly toggleLabel = computed(() => (this.isDark() ? 'Switch to light theme' : 'Switch to dark theme'));

  public initialize(): void {
    this.chosenTheme.set(this.getSavedTheme());
    this.applyTheme();

    if (this.darkQuery) {
      fromEvent<MediaQueryListEvent>(this.darkQuery, 'change')
        .pipe(
          map((event): Theme => (event.matches ? 'dark' : 'light')),
          takeUntilDestroyed(this.destroyRef),
        )
        .subscribe((theme) => {
          this.systemTheme.set(theme);
          this.applyTheme();
        });
    }
  }

  public toggleTheme(): void {
    this.setTheme(this.isDark() ? 'light' : 'dark');
  }

  public setTheme(theme: Theme): void {
    if (theme === this.systemTheme()) {
      this.chosenTheme.set(null);
      localStorage.removeItem(this.storageKey);
    } else {
      this.chosenTheme.set(theme);
      localStorage.setItem(this.storageKey, theme);
    }

    this.applyTheme();
  }

  private applyTheme(): void {
    const theme = this.theme();
    const root = this.document.documentElement;

    root.classList.toggle('app-theme-dark', theme === 'dark');
    root.classList.toggle('app-theme-light', theme === 'light');
    root.style.colorScheme = theme;
  }

  private getSavedTheme(): Theme | null {
    const savedTheme = localStorage.getItem(this.storageKey);

    return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : null;
  }
}
