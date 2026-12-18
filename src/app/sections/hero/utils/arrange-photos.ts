/**
 * Shuffles every group, then deals the items out one at a time, never taking
 * two in a row from the same group (unless only one group is left). Groups
 * with more items left are picked more often, so each group spreads evenly
 * across the whole order instead of bunching up at the end.
 */
export function arrangePhotos<T>(groups: readonly (readonly T[])[], random: () => number): T[] {
  const queues = groups.map((group) => shuffle(group, random));
  const arranged: T[] = [];
  let lastGroup = -1;

  for (let remaining = countItems(queues); remaining > 0; remaining -= 1) {
    const open = queues.map((_, index) => index).filter((index) => queues[index].length > 0);
    const others = open.filter((index) => index !== lastGroup);
    const choices = others.length > 0 ? others : open;
    // A group holding most of what is left must go now, or it ends up in a row.
    const crowded = choices.find((index) => queues[index].length * 2 > remaining);
    const groupIndex = crowded ?? pickWeighted(choices, queues, random);
    const item = queues[groupIndex].pop();

    if (item !== undefined) {
      arranged.push(item);
    }

    lastGroup = groupIndex;
  }

  return arranged;
}

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapWith = Math.floor(random() * (index + 1));

    [shuffled[index], shuffled[swapWith]] = [shuffled[swapWith], shuffled[index]];
  }

  return shuffled;
}

function countItems(queues: readonly (readonly unknown[])[]): number {
  return queues.reduce((total, queue) => total + queue.length, 0);
}

function pickWeighted(
  choices: readonly number[],
  queues: readonly (readonly unknown[])[],
  random: () => number,
): number {
  const total = choices.reduce((sum, index) => sum + queues[index].length, 0);
  let target = random() * total;

  for (const index of choices) {
    target -= queues[index].length;

    if (target < 0) {
      return index;
    }
  }

  return choices[choices.length - 1];
}
