import { EmphasisPipe } from './emphasis.pipe';

describe('EmphasisPipe', () => {
  const pipe = new EmphasisPipe();

  it('returns plain copy as one segment', () => {
    expect(pipe.transform('Plain text.')).toEqual([{ text: 'Plain text.', emphasis: false }]);
  });

  it('marks starred phrases as emphasis', () => {
    expect(pipe.transform('I build *calm* apps.')).toEqual([
      { text: 'I build ', emphasis: false },
      { text: 'calm', emphasis: true },
      { text: ' apps.', emphasis: false },
    ]);
  });

  it('handles emphasis at the start and end', () => {
    expect(pipe.transform('*Hello* there *friend*')).toEqual([
      { text: 'Hello', emphasis: true },
      { text: ' there ', emphasis: false },
      { text: 'friend', emphasis: true },
    ]);
  });
});
