import { SkillLevel } from '../models/skill-level.model';

/** Levels from strongest to lightest, the order the skill map reads in. */
export const SKILL_LEVELS: SkillLevel[] = [
  { name: 'Advanced', rank: 4 },
  { name: 'Strong', rank: 3 },
  { name: 'Practical', rank: 2 },
  { name: 'Basic', rank: 1 },
];
