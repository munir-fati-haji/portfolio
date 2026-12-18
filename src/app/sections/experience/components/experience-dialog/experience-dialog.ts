import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { DAY_MOMENTS } from '@core/data/day-moments';
import { EXPERIENCE_ITEMS } from '../../data/experience-items';
import { ExperienceItem } from '../../models/experience-item.model';

const CURRENT_PERIOD_END = 'Current';

/** One role, printed as a page of the sea journal. */
@Component({
  selector: 'app-experience-dialog',
  imports: [MatDialogModule],
  templateUrl: './experience-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'journal-sheet' },
})
export class ExperienceDialog {
  public readonly experience = inject<ExperienceItem>(MAT_DIALOG_DATA);
  public readonly moment = DAY_MOMENTS['experience'];
  public readonly highlights = this.experience.highlights;
  public readonly tools = this.experience.skills.map((skill) => skill.name);
  public readonly start = this.experience.period.split(' - ')[0] ?? '';
  public readonly end = this.endLabel(this.experience.period.split(' - ')[1] ?? '');
  public readonly startYear = this.start.split(' ').at(-1) ?? '';
  public readonly entryNumber = this.pad(EXPERIENCE_ITEMS.indexOf(this.experience) + 1);
  public readonly entryTotal = this.pad(EXPERIENCE_ITEMS.length);
  public readonly highlightCount = this.pad(this.highlights.length);

  protected highlightNumber(index: number): string {
    return this.pad(index + 1);
  }

  private endLabel(end: string): string {
    return end === CURRENT_PERIOD_END ? 'Now' : end;
  }

  private pad(value: number): string {
    return String(value).padStart(2, '0');
  }
}
