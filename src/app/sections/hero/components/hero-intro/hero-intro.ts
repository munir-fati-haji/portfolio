import { HorizonScene } from '@shared/components/horizon-scene/horizon-scene';
import { EmphasisPipe } from '@shared/pipes/emphasis/emphasis.pipe';
import { Component, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { saveAs } from 'file-saver';
import { map, timer } from 'rxjs';
import { HeroSkills } from './components/hero-skills/hero-skills';
import { HeroSkillGroup } from './models/hero-skill-group';

const LOCAL_TIME_FORMAT = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Warsaw',
});

@Component({
  selector: 'app-hero-intro',
  imports: [RouterLink, MatButtonModule, MatIconModule, HeroSkills, EmphasisPipe, HorizonScene],
  templateUrl: './hero-intro.html',
  styleUrl: './hero-intro.scss',
})
export class HeroIntro {
  public readonly name = input.required<string>();
  public readonly role = input.required<string>();
  public readonly description = input.required<string>();
  public readonly skills = input.required<HeroSkillGroup[]>();

  protected readonly localTime = toSignal(timer(0, 30_000).pipe(map(() => LOCAL_TIME_FORMAT.format(new Date()))), {
    initialValue: LOCAL_TIME_FORMAT.format(new Date()),
  });

  /** Greets visitors by their own time of day. */
  protected readonly greeting = signal(this.getGreeting(new Date().getHours()));

  public downloadCv(): void {
    const cvFileName = 'Munir_Fati_Haji_CV.pdf';
    saveAs(cvFileName, cvFileName);
  }

  private getGreeting(hour: number): string {
    if (hour >= 5 && hour < 12) {
      return 'Good morning';
    }

    if (hour >= 12 && hour < 18) {
      return 'Good afternoon';
    }

    if (hour >= 18 && hour < 23) {
      return 'Good evening';
    }

    return 'Hello';
  }
}
