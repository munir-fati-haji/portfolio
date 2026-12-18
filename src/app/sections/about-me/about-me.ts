import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { ABOUT_DESCRIPTION, ABOUT_EYEBROW, ABOUT_SECOND_DESCRIPTION, ABOUT_TITLE } from './data/about-copy';
import { ABOUT_HIGHLIGHTS } from './data/about-highlights';
import { ABOUT_SKILLS } from './data/about-skills';

@Component({
  selector: 'app-about-me',
  imports: [RouterLink, SectionHeader],
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {
  protected readonly eyebrow = ABOUT_EYEBROW;
  protected readonly title = ABOUT_TITLE;
  protected readonly description = ABOUT_DESCRIPTION;
  protected readonly secondDescription = ABOUT_SECOND_DESCRIPTION;
  protected readonly skills = ABOUT_SKILLS;
  protected readonly highlights = ABOUT_HIGHLIGHTS;
}
