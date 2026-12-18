import { SkillItem } from '../models/skill-item.model';
import { groupSkillsByLevel } from './group-skills-by-level';

describe('groupSkillsByLevel', () => {
  it('orders groups from strongest to lightest and drops empty levels', () => {
    const skills: SkillItem[] = [
      { name: 'Kafka', icon: 'lan', level: 'Practical' },
      { name: 'Angular', icon: 'code', level: 'Advanced' },
      { name: 'Java', icon: 'terminal', level: 'Practical' },
    ];

    const groups = groupSkillsByLevel(skills);

    expect(groups.map((group) => group.level.name)).toEqual(['Advanced', 'Practical']);
    expect(groups[1].skills.map((skill) => skill.name)).toEqual(['Kafka', 'Java']);
  });
});
