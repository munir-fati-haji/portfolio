import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { SKILL_CATEGORIES } from './data/skill-categories';
import { SKILL_STATS } from './data/skill-stats';
import {
  SKILLS_DESCRIPTION,
  SKILLS_EYEBROW,
  SKILLS_GLANCE_CAPTION,
  SKILLS_MAP_LABEL,
  SKILLS_TITLE,
} from './data/skills-copy';
import { SkillMapRow } from './models/skill-map-row.model';
import { groupSkillsByLevel } from './utils/group-skills-by-level';

@Component({
  selector: 'app-skills',
  imports: [DecimalPipe, SectionHeader],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly eyebrow = SKILLS_EYEBROW;
  protected readonly title = SKILLS_TITLE;
  protected readonly description = SKILLS_DESCRIPTION;
  protected readonly glanceCaption = SKILLS_GLANCE_CAPTION;
  protected readonly mapLabel = SKILLS_MAP_LABEL;
  protected readonly stats = SKILL_STATS;
  protected readonly rows: SkillMapRow[] = SKILL_CATEGORIES.map((category) => ({
    category,
    groups: groupSkillsByLevel(category.skills),
  }));
}
