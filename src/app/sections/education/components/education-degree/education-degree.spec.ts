import { MatDialog } from '@angular/material/dialog';
import { MockBuilder, MockRender } from 'ng-mocks';
import { vi } from 'vitest';

import { EDUCATION_ITEMS } from '../../data/education-items';
import { EducationDialog } from '../education-dialog/education-dialog';
import { EducationDegree } from './education-degree';

describe('EducationDegree', () => {
  const open = vi.fn();

  beforeEach(() => MockBuilder(EducationDegree).mock(MatDialog, { open }));

  afterEach(() => open.mockReset());

  const render = (): HTMLElement =>
    MockRender(EducationDegree, { education: EDUCATION_ITEMS[0], mirrored: false }).nativeElement as HTMLElement;

  it('splits the degree into its level and subject and prints the graduation year', () => {
    const element = render();

    expect(element.querySelector('.education-degree__level')?.textContent).toContain('M.Sc.');
    expect(element.querySelector('.education-degree__subject')?.textContent).toContain(
      'Robotics and Automatic Control',
    );
    expect(element.querySelector('.education-degree__year')?.textContent).toContain('2023');
    expect(element.querySelector('.education-degree__grade')?.textContent).toContain('GPA 4.69 / 5');
  });

  it('opens the degree dialog from the text link', () => {
    render().querySelector<HTMLButtonElement>('.education-degree__open')?.click();

    expect(open).toHaveBeenCalledWith(
      EducationDialog,
      expect.objectContaining({
        data: EDUCATION_ITEMS[0],
        height: '100dvh',
        panelClass: 'portfolio-dialog',
        position: { right: '0' },
      }),
    );
  });
});
