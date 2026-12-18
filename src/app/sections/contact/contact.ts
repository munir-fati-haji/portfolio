import { ArrowIcon } from '@shared/components/arrow-icon/arrow-icon';
import { HorizonScene } from '@shared/components/horizon-scene/horizon-scene';
import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, defer, EMPTY, from, map, Observable, of, Subject, switchMap, tap, timer } from 'rxjs';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { ContactCopyButton } from './components/contact-copy-button/contact-copy-button';
import {
  CONTACT_DESCRIPTION,
  CONTACT_EMAIL_KICKER,
  CONTACT_EYEBROW,
  CONTACT_GOODNIGHT,
  CONTACT_PROFILES_KICKER,
  CONTACT_TITLE,
} from './data/contact-copy';
import { CONTACT_EMAIL } from './data/contact-email';
import { CONTACT_PROFILES } from './data/contact-profiles';
import { ContactLink } from './models/contact-link.model';

const COPIED_FEEDBACK_MS = 2200;

@Component({
  selector: 'app-contact',
  imports: [ContactCopyButton, SectionHeader, HorizonScene, ArrowIcon],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly eyebrow = CONTACT_EYEBROW;
  protected readonly title = CONTACT_TITLE;
  protected readonly description = CONTACT_DESCRIPTION;
  protected readonly emailKicker = CONTACT_EMAIL_KICKER;
  protected readonly profilesKicker = CONTACT_PROFILES_KICKER;
  protected readonly goodnight = CONTACT_GOODNIGHT;
  protected readonly email = CONTACT_EMAIL;
  protected readonly emailLocalPart = CONTACT_EMAIL.value.slice(0, CONTACT_EMAIL.value.indexOf('@'));
  protected readonly emailDomain = CONTACT_EMAIL.value.slice(CONTACT_EMAIL.value.indexOf('@'));
  protected readonly profiles = CONTACT_PROFILES;
  protected readonly copiedLabel = signal<string | null>(null);
  protected readonly announcement = signal('');

  private readonly document = inject(DOCUMENT);
  private readonly copyRequests = new Subject<ContactLink>();

  public constructor() {
    this.copyRequests
      .pipe(
        switchMap((link) =>
          this.writeToClipboard(link.value).pipe(
            tap(() => {
              this.copiedLabel.set(link.label);
              this.announcement.set(`${link.label} copied: ${link.value}`);
            }),
            switchMap(() => timer(COPIED_FEEDBACK_MS)),
            catchError(() => {
              this.copiedLabel.set(null);
              this.announcement.set(`Could not copy. ${link.label}: ${link.value}`);
              return EMPTY;
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.copiedLabel.set(null);
      });
  }

  protected copy(link: ContactLink): void {
    this.copyRequests.next(link);
  }

  private writeToClipboard(value: string): Observable<void> {
    const clipboard = this.document.defaultView?.navigator.clipboard;
    const selectionCopy$ = defer(() => of(this.copyWithSelection(value))).pipe(
      map((copied) => {
        if (!copied) {
          throw new Error('Copy command was rejected.');
        }
      }),
    );

    // The async clipboard can refuse (no focus, no permission); the selection copy is the second try.
    return clipboard ? from(clipboard.writeText(value)).pipe(catchError(() => selectionCopy$)) : selectionCopy$;
  }

  /** Fallback for browsers without the async clipboard: select a hidden field and copy it. */
  private copyWithSelection(value: string): boolean {
    const field = this.document.createElement('textarea');

    field.value = value;
    field.setAttribute('readonly', '');
    this.document.body.append(field);
    field.select();

    try {
      // Only reached when the async clipboard is missing or refused, e.g. outside secure contexts.
      // eslint-disable-next-line @typescript-eslint/no-deprecated
      return this.document.execCommand('copy');
    } finally {
      field.remove();
    }
  }
}
