import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EducationItem } from '../../models/education-item.model';
import { EducationDialog } from '../education-dialog/education-dialog';

@Component({
  selector: 'app-education-degree',
  templateUrl: './education-degree.html',
  styleUrl: './education-degree.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class EducationDegree {
  public readonly education = input.required<EducationItem>();
  public readonly mirrored = input(false);

  protected readonly level = computed(() => this.education().degree.split(' ')[0] ?? '');
  protected readonly subject = computed(() => this.education().degree.split(' ').slice(1).join(' '));
  protected readonly period = computed(() => this.education().period.replace(' - ', ' – '));
  protected readonly endYear = computed(() => this.education().period.split(' ').at(-1) ?? '');

  private readonly dialog = inject(MatDialog);

  public openDetails(): void {
    this.dialog.open(EducationDialog, {
      autoFocus: 'dialog',
      data: this.education(),
      enterAnimationDuration: '200ms',
      exitAnimationDuration: '280ms',
      height: '100dvh',
      maxHeight: '100dvh',
      maxWidth: '100vw',
      panelClass: 'portfolio-dialog',
      position: { right: '0' },
      width: 'min(58rem, 100vw)',
    });
  }
}
