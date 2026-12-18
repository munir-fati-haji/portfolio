import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { ExperienceEntry } from './components/experience-entry/experience-entry';
import { EXPERIENCE_DESCRIPTION, EXPERIENCE_EYEBROW, EXPERIENCE_TITLE } from './data/experience-copy';
import { EXPERIENCE_ITEMS } from './data/experience-items';
import { EXPERIENCE_METRICS } from './data/experience-metrics';

@Component({
  selector: 'app-experience',
  imports: [ExperienceEntry, SectionHeader],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  public readonly eyebrow = EXPERIENCE_EYEBROW;
  public readonly title = EXPERIENCE_TITLE;
  public readonly description = EXPERIENCE_DESCRIPTION;
  public readonly experiences = EXPERIENCE_ITEMS;
  public readonly metrics = EXPERIENCE_METRICS.map((metric) => ({
    ...metric,
    value: metric.value.replace('->', '→'),
  }));

  public readonly entryCount = String(EXPERIENCE_ITEMS.length).padStart(2, '0');
  public readonly firstEntryStart = EXPERIENCE_ITEMS.at(-1)?.period.split(' - ')[0] ?? '';
}
