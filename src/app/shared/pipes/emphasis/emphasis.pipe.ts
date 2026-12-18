import { Pipe, PipeTransform } from '@angular/core';
import { TextSegment } from '../../models/text-segment.model';

/**
 * Splits copy written as "plain *emphasised* plain" into segments, so a
 * template can render the starred phrases as <em> without innerHTML.
 */
@Pipe({ name: 'emphasis' })
export class EmphasisPipe implements PipeTransform {
  public transform(value: string): TextSegment[] {
    return value
      .split('*')
      .map((text, index) => ({ text, emphasis: index % 2 === 1 }))
      .filter((segment) => segment.text.length > 0);
  }
}
