import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { PROJECTS_OPEN_CUE, PROJECTS_STACK_LABEL } from '../../data/projects-copy';
import { ProjectItem } from '../../models/project-item.model';
import { ProjectDialog } from '../project-dialog/project-dialog';

@Component({
  selector: 'app-project-entry',
  imports: [DecimalPipe, MatDialogModule],
  templateUrl: './project-entry.html',
  styleUrl: './project-entry.scss',
  host: { class: 'block' },
})
export class ProjectEntry {
  public readonly project = input.required<ProjectItem>();
  /** The entry's place in the index, counted from 1. */
  public readonly position = input.required<number>();

  protected readonly openCue = PROJECTS_OPEN_CUE;
  protected readonly stackLabel = PROJECTS_STACK_LABEL;
  protected readonly cueLabel = computed(() => `${PROJECTS_OPEN_CUE}: ${this.project().title}`);

  private readonly dialog = inject(MatDialog);

  public openDetails(): void {
    this.dialog.open(ProjectDialog, {
      autoFocus: 'dialog',
      data: this.project(),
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
