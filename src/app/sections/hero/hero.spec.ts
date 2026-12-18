import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionContainer } from '@shared/components/section-container/section-container';
import { HeroIntro } from './components/hero-intro/hero-intro';
import { HeroPostcard } from './components/hero-postcard/hero-postcard';
import { SKILL_GROUPS } from './components/hero-intro/data/hero-skills-group';
import { HeroStats } from './components/hero-stats/hero-stats';
import { HERO_DESCRIPTION, HERO_NAME, HERO_ROLE } from './data/hero-profile';
import { HERO_STATS } from './data/hero-stats';
import { Hero } from './hero';

describe('Hero', () => {
  beforeEach(() => MockBuilder(Hero).mock(SectionContainer).mock(HeroIntro).mock(HeroPostcard).mock(HeroStats));

  it('passes profile details to the intro', () => {
    MockRender(Hero);

    const intro = ngMocks.find(HeroIntro);

    expect(ngMocks.input(intro, 'name')).toBe(HERO_NAME);
    expect(ngMocks.input(intro, 'role')).toBe(HERO_ROLE);
    expect(ngMocks.input(intro, 'description')).toBe(HERO_DESCRIPTION);
    expect(ngMocks.input(intro, 'skills')).toEqual(SKILL_GROUPS);
  });

  it('pins the postcard over the sea', () => {
    MockRender(Hero);

    expect(ngMocks.findAll(HeroPostcard)).toHaveLength(1);
  });

  it('passes the stats along', () => {
    MockRender(Hero);

    expect(ngMocks.input(ngMocks.find(HeroStats), 'stats')).toEqual(HERO_STATS);
  });
});
