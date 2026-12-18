import { Component } from '@angular/core';
import { FOOTER_COPYRIGHT } from './data/footer-copyright';
import { FOOTER_LINKS } from './data/footer-links';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly copyright = FOOTER_COPYRIGHT;
  protected readonly links = FOOTER_LINKS;
}
