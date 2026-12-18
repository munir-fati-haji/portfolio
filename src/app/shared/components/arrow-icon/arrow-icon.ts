import { Component, input } from '@angular/core';

/**
 * A drawn arrow that looks the same on every device. The ↗ character is an
 * emoji on many phones, and fonts draw arrows at different sizes, so links
 * use this instead. It is 1em square and takes the text colour.
 */
@Component({
  selector: 'app-arrow-icon',
  templateUrl: './arrow-icon.html',
  styleUrl: './arrow-icon.scss',
  host: {
    'aria-hidden': 'true',
  },
})
export class ArrowIcon {
  public readonly direction = input<'right' | 'up-right'>('right');
}
