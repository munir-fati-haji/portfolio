import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { ProjectEntry } from './components/project-entry/project-entry';
import { PROJECTS } from './data/projects';
import {
  PROJECTS_DESCRIPTION,
  PROJECTS_ENTRIES_LABEL,
  PROJECTS_EYEBROW,
  PROJECTS_INDEX_LABEL,
  PROJECTS_TITLE,
} from './data/projects-copy';

@Component({
  selector: 'app-projects',
  imports: [DecimalPipe, ProjectEntry, SectionHeader],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly eyebrow = PROJECTS_EYEBROW;
  protected readonly title = PROJECTS_TITLE;
  protected readonly description = PROJECTS_DESCRIPTION;
  protected readonly indexLabel = PROJECTS_INDEX_LABEL;
  protected readonly entriesLabel = PROJECTS_ENTRIES_LABEL;
  protected readonly projects = PROJECTS;
}
