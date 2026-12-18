import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { DAY_MOMENTS } from '@core/data/day-moments';
import { EDUCATION_ITEMS } from '../../data/education-items';
import { EducationItem } from '../../models/education-item.model';

/** One degree, printed as a page of the sea journal. */
@Component({
  selector: 'app-education-dialog',
  imports: [MatDialogModule],
  templateUrl: './education-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'journal-sheet' },
})
export class EducationDialog {
  public readonly education = inject<EducationItem>(MAT_DIALOG_DATA);
  public readonly moment = DAY_MOMENTS['education'];
  public readonly subjects = this.education.skills.map((skill) => skill.name);
  public readonly period = this.education.period.replace(' - ', ' – ');
  public readonly graduationYear = this.education.period.split(' ').at(-1) ?? '';
  public readonly entryNumber = this.pad(EDUCATION_ITEMS.indexOf(this.education) + 1);
  public readonly entryTotal = this.pad(EDUCATION_ITEMS.length);
  public readonly highlightCount = this.pad(this.education.highlights.length);

  protected highlightNumber(index: number): string {
    return this.pad(index + 1);
  }

  private pad(value: number): string {
    return String(value).padStart(2, '0');
  }
}
