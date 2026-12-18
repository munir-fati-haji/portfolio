import { SkillItem } from './skill-item.model';
import { SkillLevel } from './skill-level.model';

export interface SkillLevelGroup {
  level: SkillLevel;
  skills: SkillItem[];
}
