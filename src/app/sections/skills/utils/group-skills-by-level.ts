import { SKILL_LEVELS } from '../data/skill-levels';
import { SkillItem } from '../models/skill-item.model';
import { SkillLevelGroup } from '../models/skill-level-group.model';

/** Groups skills by level, strongest first, leaving out levels with no skills. */
export function groupSkillsByLevel(skills: SkillItem[]): SkillLevelGroup[] {
  return SKILL_LEVELS.map((level) => ({
    level,
    skills: skills.filter((skill) => skill.level === level.name),
  })).filter((group) => group.skills.length > 0);
}
