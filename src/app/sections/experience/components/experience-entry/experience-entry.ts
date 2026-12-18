import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ExperienceItem } from '../../models/experience-item.model';
import { ExperienceDialog } from '../experience-dialog/experience-dialog';

const CURRENT_PERIOD_END = 'Current';

@Component({
  selector: 'app-experience-entry',
  templateUrl: './experience-entry.html',
  styleUrl: './experience-entry.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class ExperienceEntry {
  public readonly experience = input.required<ExperienceItem>();
  public readonly index = input.required<number>();

  protected readonly entryNumber = computed(() => String(this.index() + 1).padStart(2, '0'));
  protected readonly periodStart = computed(() => this.experience().period.split(' - ')[0] ?? '');
  protected readonly periodEnd = computed(() => this.experience().period.split(' - ')[1] ?? '');
  protected readonly startYear = computed(() => this.periodStart().split(' ').at(-1) ?? '');
  protected readonly isCurrent = computed(() => this.periodEnd() === CURRENT_PERIOD_END);
  protected readonly endLabel = computed(() => (this.isCurrent() ? 'Now' : this.periodEnd()));

  private readonly dialog = inject(MatDialog);

  public openDetails(): void {
    this.dialog.open(ExperienceDialog, {
      autoFocus: 'dialog',
      data: this.experience(),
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
