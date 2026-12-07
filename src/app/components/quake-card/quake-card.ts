import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Quake } from '../../models/quake';
import { timeAgo } from '../../util/time-ago';
import { MagnitudeBadge } from '../magnitude-badge/magnitude-badge';

@Component({
  imports: [RouterLink, MagnitudeBadge],
  selector: 'app-quake-card',
  template: `
    <a class="qw-card quake-card" [routerLink]="['/quake', quake().id]">
      <app-magnitude-badge [mag]="quake().mag" />
      <div class="info">
        <div class="place">{{ quake().place }}</div>
        <div class="meta">{{ ago() }} · {{ quake().depthKm.toFixed(0) }} km deep</div>
      </div>
    </a>
  `,
  styles: `
    .quake-card {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      padding: 0.75rem 1rem;
      color: var(--qw-ink);
      text-decoration: none;
      height: 100%;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .quake-card:hover {
      border-color: var(--qw-accent);
      box-shadow: 0 4px 14px rgba(29, 31, 36, 0.08);
    }
    .place { font-weight: 600; line-height: 1.25; }
    .meta { font-size: 0.85rem; color: #5b5f68; margin-top: 0.15rem; }
  `,
})
export class QuakeCard {
  readonly quake = input.required<Quake>();
  readonly ago = computed(() => timeAgo(this.quake().time));
}