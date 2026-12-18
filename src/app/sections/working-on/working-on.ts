import { Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { FOCUS_AREAS } from './data/focus-areas';
import { MARQUEE_PHRASES } from './data/marquee-phrases';
import {
  WORKING_ON_CURRENTLY,
  WORKING_ON_DESCRIPTION,
  WORKING_ON_EYEBROW,
  WORKING_ON_TITLE,
} from './data/working-on-copy';

@Component({
  selector: 'app-working-on',
  imports: [SectionHeader],
  templateUrl: './working-on.html',
  styleUrl: './working-on.scss',
})
export class WorkingOn {
  protected readonly eyebrow = WORKING_ON_EYEBROW;
  protected readonly title = WORKING_ON_TITLE;
  protected readonly description = WORKING_ON_DESCRIPTION;
  protected readonly currently = WORKING_ON_CURRENTLY;
  protected readonly focusAreas = FOCUS_AREAS;
  protected readonly marqueePhrases = MARQUEE_PHRASES;
  /** The marquee line is drawn twice so the loop has no visible seam. */
  protected readonly marqueeCopies = [0, 1];
}
