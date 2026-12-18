export interface HeroPostcardPhoto {
  src: string;
  /** The Live Photo clip, when the photo has one. */
  video?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Evening photos lead the stack in the dark theme. */
  evening: boolean;
}
