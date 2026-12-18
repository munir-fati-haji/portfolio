import { Component, input, output } from '@angular/core';

/** A copy control written as a word. When copied, the word is stamped over with a confirmation. */
@Component({
  selector: 'app-contact-copy-button',
  templateUrl: './contact-copy-button.html',
  styleUrl: './contact-copy-button.scss',
  host: {
    class: 'contact-copy-button',
    '[class.contact-copy-button--copied]': 'copied()',
  },
})
export class ContactCopyButton {
  public readonly text = input.required<string>();
  public readonly accessibleLabel = input.required<string>();
  public readonly copied = input.required<boolean>();
  public readonly copyRequested = output();
}
