import { ArrowIcon } from '@shared/components/arrow-icon/arrow-icon';
import { Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import {
  COMMUNITY_CREW,
  COMMUNITY_DESCRIPTION,
  COMMUNITY_EYEBROW,
  COMMUNITY_RECEIPT_PAID_IN,
  COMMUNITY_RECEIPT_TOTAL,
  COMMUNITY_SITE,
  COMMUNITY_STACK,
  COMMUNITY_STORY,
  COMMUNITY_TITLE,
} from './data/community-copy';
import { COMMUNITY_PIPELINE } from './data/community-pipeline';
import { COMMUNITY_RECEIPT } from './data/community-receipt';
import { COMMUNITY_STATS } from './data/community-stats';

/** 19:00 · After hours: the ECAP volunteer project. */
@Component({
  selector: 'app-community',
  imports: [SectionHeader, ArrowIcon],
  templateUrl: './community.html',
  styleUrl: './community.scss',
})
export class Community {
  protected readonly eyebrow = COMMUNITY_EYEBROW;
  protected readonly title = COMMUNITY_TITLE;
  protected readonly description = COMMUNITY_DESCRIPTION;
  protected readonly story = COMMUNITY_STORY;
  protected readonly stack = COMMUNITY_STACK;
  protected readonly crew = COMMUNITY_CREW;
  protected readonly site = COMMUNITY_SITE;
  protected readonly receipt = COMMUNITY_RECEIPT;
  protected readonly total = COMMUNITY_RECEIPT_TOTAL;
  protected readonly paidIn = COMMUNITY_RECEIPT_PAID_IN;
  protected readonly pipeline = COMMUNITY_PIPELINE;
  protected readonly stats = COMMUNITY_STATS;
}
