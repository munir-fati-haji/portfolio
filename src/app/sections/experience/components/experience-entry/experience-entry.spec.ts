import { MatDialog } from '@angular/material/dialog';
import { MockBuilder, MockRender } from 'ng-mocks';
import { vi } from 'vitest';

import { EXPERIENCE_ITEMS } from '../../data/experience-items';
import { ExperienceDialog } from '../experience-dialog/experience-dialog';
import { ExperienceEntry } from './experience-entry';

describe('ExperienceEntry', () => {
  const open = vi.fn();

  beforeEach(() => MockBuilder(ExperienceEntry).mock(MatDialog, { open }));

  afterEach(() => open.mockReset());

  const render = (index: number): HTMLElement =>
    MockRender(ExperienceEntry, { experience: EXPERIENCE_ITEMS[index], index }).nativeElement as HTMLElement;

  it('marks the current role with Now and a live dot', () => {
    const element = render(0);

    expect(element.querySelector('.experience-entry__year')?.textContent).toContain('2026');
    expect(element.querySelector('.experience-entry__range')?.textContent).toContain('May 2026 – Now');
    expect(element.querySelector('.experience-entry__pulse')).not.toBeNull();
  });

  it('keeps past roles without the live dot', () => {
    const element = render(1);

    expect(element.querySelector('.experience-entry__index')?.textContent).toContain('02');
    expect(element.querySelector('.experience-entry__range')?.textContent).toContain('Feb 2026 – May 2026');
    expect(element.querySelector('.experience-entry__pulse')).toBeNull();
  });

  it('opens the entry dialog when the role is clicked', () => {
    const element = render(0);

    element.querySelector<HTMLButtonElement>('.experience-entry__open')?.click();

    expect(open).toHaveBeenCalledWith(
      ExperienceDialog,
      expect.objectContaining({
        data: EXPERIENCE_ITEMS[0],
        height: '100dvh',
        panelClass: 'portfolio-dialog',
        position: { right: '0' },
      }),
    );
  });
});
