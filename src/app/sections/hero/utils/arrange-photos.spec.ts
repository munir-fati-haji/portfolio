import { arrangePhotos } from './arrange-photos';

/** A small seeded generator, so the order is random but repeatable. */
const seeded = (seed: number): (() => number) => {
  let state = seed;

  return () => {
    state = (state * 1_103_515_245 + 12_345) % 2_147_483_648;

    return state / 2_147_483_648;
  };
};

describe('arrangePhotos', () => {
  const groups = [
    ['a1', 'a2', 'a3', 'a4'],
    ['b1', 'b2', 'b3'],
    ['c1', 'c2', 'c3'],
  ];

  it('keeps every item exactly once', () => {
    const arranged = arrangePhotos(groups, seeded(7));

    expect([...arranged].sort()).toEqual(groups.flat().sort());
  });

  it('never puts two items from the same group next to each other while others remain', () => {
    for (let seed = 1; seed <= 50; seed += 1) {
      const arranged = arrangePhotos(groups, seeded(seed));
      const kinds = arranged.map((item) => item[0]);

      kinds.slice(1).forEach((kind, index) => {
        expect(kind).not.toBe(kinds[index]);
      });
    }
  });

  it('gives a different order for a different random sequence', () => {
    expect(arrangePhotos(groups, seeded(1))).not.toEqual(arrangePhotos(groups, seeded(2)));
  });
});
