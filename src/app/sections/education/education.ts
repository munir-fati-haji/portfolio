import { ArrowIcon } from '@shared/components/arrow-icon/arrow-icon';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { EducationDegree } from './components/education-degree/education-degree';
import { EDUCATION_CERTIFICATES } from './data/education-certificates';
import { EDUCATION_DESCRIPTION, EDUCATION_EYEBROW, EDUCATION_TITLE } from './data/education-copy';
import { EDUCATION_ITEMS } from './data/education-items';
import { WUT_AMBASSADOR_PROFILE_URL } from './data/education-links';

@Component({
  selector: 'app-education',
  imports: [EducationDegree, SectionHeader, ArrowIcon],
  templateUrl: './education.html',
  styleUrl: './education.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Education {
  public readonly ambassadorProfileUrl = WUT_AMBASSADOR_PROFILE_URL;
  public readonly eyebrow = EDUCATION_EYEBROW;
  public readonly title = EDUCATION_TITLE;
  public readonly description = EDUCATION_DESCRIPTION;
  public readonly educationItems = EDUCATION_ITEMS;
  public readonly degreeCount = String(EDUCATION_ITEMS.length).padStart(2, '0');
  public readonly certificateCount = String(EDUCATION_CERTIFICATES.length).padStart(2, '0');

  /** Certificates as stamps: the language level is the mark, the course name the caption. */
  public readonly stamps = EDUCATION_CERTIFICATES.map((certificate) => {
    const [language = '', level = ''] = (certificate.skills[0] ?? '').split(' ');

    return {
      ...certificate,
      language,
      level,
      course: certificate.title.replace(/^Certificate, /, '').replace(/ - [A-C]\d$/, ''),
      period: certificate.period.replace(' - ', ' – '),
    };
  });

  public readonly stampsHeadline = `${[...new Set(this.stamps.map((stamp) => stamp.language))].join(', ')}, ${this.stamps
    .map((stamp) => stamp.level)
    .sort()
    .join(' to ')}.`;
}
