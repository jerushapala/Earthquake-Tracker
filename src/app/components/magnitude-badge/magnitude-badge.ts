import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-magnitude-badge',
  template: `
    <span
      class="mag"
      [class]="'mag ' + level().cls"
      [attr.aria-label]="'Magnitude ' + mag().toFixed(1) + ', ' + level().label"
      >{{ mag().toFixed(1) }}</span
    >
  `,
  styles: `
    .mag {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 3rem;
      height: 3rem;
      border-radius: 50%;
      border: none;
      font-family: 'Space Grotesk', system-ui, sans-serif;
      font-weight: 700;
      font-size: 1.05rem;
    }
    .minor { background: var(--qw-low); color: var(--qw-ink); }
    .light { background: var(--qw-mid); color: var(--qw-ink); }
    .moderate { background: var(--qw-high); color: #fff; }
    .strong { background: var(--qw-severe); color: #fff; }
  `,
})
export class MagnitudeBadge {
  readonly mag = input.required<number>();

  readonly level = computed(() => {
    const m = this.mag();
    if (m >= 5) return { cls: 'strong', label: 'strong' };
    if (m >= 4) return { cls: 'moderate', label: 'moderate' };
    if (m >= 3) return { cls: 'light', label: 'light' };
    return { cls: 'minor', label: 'minor' };
  });
}