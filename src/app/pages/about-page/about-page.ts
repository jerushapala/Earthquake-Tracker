import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MagnitudeBadge } from '../../components/magnitude-badge/magnitude-badge';

@Component({
  imports: [RouterLink, MagnitudeBadge],
  selector: 'app-about-page',
  styleUrl: './about-page.css',
  templateUrl: './about-page.html',
})
export class AboutPage {
  readonly scale = [
    { mag: 2.5, range: 'Under 3', note: 'Usually not felt, even close to the epicenter.' },
    { mag: 3.5, range: '3 to 3.9', note: 'Often felt nearby. Damage is rare.' },
    { mag: 4.5, range: '4 to 4.9', note: 'Noticeable shaking. Damage is unlikely.' },
    { mag: 5.5, range: '5 and up', note: 'Can damage buildings near the epicenter.' },
  ];
}