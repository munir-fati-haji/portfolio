import { SkillCategory } from './skill-category.model';
import { SkillLevelGroup } from './skill-level-group.model';

export interface SkillMapRow {
  category: SkillCategory;
  groups: SkillLevelGroup[];
}
