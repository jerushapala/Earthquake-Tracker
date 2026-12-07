import { Injectable, signal } from '@angular/core';

export type Recency = 'hour' | 'day' | 'week' | 'month';
export type SortBy = 'newest' | 'strongest';

export const RECENCY_OPTIONS: { value: Recency; label: string; ms: number }[] = [
  { value: 'hour', label: 'Past hour', ms: 60 * 60 * 1000 },
  { value: 'day', label: 'Past day', ms: 24 * 60 * 60 * 1000 },
  { value: 'week', label: 'Past week', ms: 7 * 24 * 60 * 60 * 1000 },
  { value: 'month', label: 'Past 30 days', ms: 30 * 24 * 60 * 60 * 1000 },
];

export const MAG_OPTIONS = [
  { value: 1, label: '1.0+' },
  { value: 2.5, label: '2.5+' },
  { value: 4, label: '4.0+' },
  { value: 5, label: '5.0+' },
];

@Injectable({ providedIn: 'root' })
export class FilterService {
  readonly recency = signal<Recency>('week');
  readonly minMag = signal(2.5);
  readonly state = signal('');
  readonly sort = signal<SortBy>('newest');

  reset() {
    this.recency.set('week');
    this.minMag.set(2.5);
    this.state.set('');
    this.sort.set('newest');
  }
}