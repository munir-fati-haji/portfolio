import { SkillItem } from './skill-item.model';

/** A level from the skill data, with its rank for the tide mark (4 = highest). */
export interface SkillLevel {
  name: SkillItem['level'];
  rank: number;
}
