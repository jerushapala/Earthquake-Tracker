import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-site-header',
  styleUrl: './site-header.css',
  templateUrl: './site-header.html',
})
export class SiteHeader {
  readonly open = signal(false);
  readonly links = [
    { path: '/', label: 'Map', exact: true },
    { path: '/list', label: 'List', exact: false },
    { path: '/about', label: 'About', exact: false },
  ];
  toggle() { this.open.update((v) => !v); }
  close() { this.open.set(false); }
}