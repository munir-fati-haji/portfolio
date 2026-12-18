import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { DAY_MOMENTS } from '@core/data/day-moments';
import { PROJECTS } from '../../data/projects';
import { PROJECTS_NOTES_LABEL, PROJECTS_STACK_LABEL } from '../../data/projects-copy';
import { ProjectItem } from '../../models/project-item.model';

/** One project's field notes, printed as a page of the sea journal. */
@Component({
  selector: 'app-project-dialog',
  imports: [MatDialogModule],
  templateUrl: './project-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'journal-sheet' },
})
export class ProjectDialog {
  public readonly project = inject<ProjectItem>(MAT_DIALOG_DATA);
  public readonly moment = DAY_MOMENTS['projects'];
  public readonly entryNumber = this.pad(PROJECTS.indexOf(this.project) + 1);
  public readonly entryTotal = this.pad(PROJECTS.length);
  public readonly noteCount = this.pad(this.project.impact.length);
  public readonly toolCount = this.pad(this.project.stack.length);

  protected readonly notesLabel = PROJECTS_NOTES_LABEL;
  protected readonly stackLabel = PROJECTS_STACK_LABEL;

  protected noteNumber(index: number): string {
    return this.pad(index + 1);
  }

  private pad(value: number): string {
    return String(value).padStart(2, '0');
  }
}
