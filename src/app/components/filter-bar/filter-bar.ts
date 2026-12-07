import { Component, inject } from '@angular/core';
import { US_STATES } from '../../data/states';
import {
  FilterService,
  MAG_OPTIONS,
  RECENCY_OPTIONS,
  Recency,
  SortBy,
} from '../../services/filter.service';

@Component({
  selector: 'app-filter-bar',
  template: `
    <form class="qw-card p-3" (submit)="$event.preventDefault()" aria-label="Filter earthquakes">
      <div class="row g-2 align-items-end">
        <div class="col-6 col-md">
          <label class="form-label small fw-semibold mb-1" for="f-recency">When</label>
          <select id="f-recency" class="form-select" (change)="onRecency($event)">
            @for (o of recencyOptions; track o.value) {
              <option [value]="o.value" [selected]="o.value === filters.recency()">{{ o.label }}</option>
            }
          </select>
        </div>
        <div class="col-6 col-md">
          <label class="form-label small fw-semibold mb-1" for="f-mag">Magnitude</label>
          <select id="f-mag" class="form-select" (change)="onMag($event)">
            @for (o of magOptions; track o.value) {
              <option [value]="o.value" [selected]="o.value === filters.minMag()">{{ o.label }}</option>
            }
          </select>
        </div>
        <div class="col-6 col-md">
          <label class="form-label small fw-semibold mb-1" for="f-state">State</label>
          <select id="f-state" class="form-select" (change)="onState($event)">
            <option value="" [selected]="filters.state() === ''">All states</option>
            @for (s of states; track s.code) {
              <option [value]="s.code" [selected]="s.code === filters.state()">{{ s.name }}</option>
            }
          </select>
        </div>
        <div class="col-6 col-md">
          <label class="form-label small fw-semibold mb-1" for="f-sort">Sort by</label>
          <select id="f-sort" class="form-select" (change)="onSort($event)">
            <option value="newest" [selected]="filters.sort() === 'newest'">Newest</option>
            <option value="strongest" [selected]="filters.sort() === 'strongest'">Strongest</option>
          </select>
        </div>
        <div class="col-12 col-md-auto">
          <button type="button" class="btn btn-quake w-100" (click)="filters.reset()">Reset</button>
        </div>
      </div>
    </form>
  `,
})
export class FilterBar {
  readonly filters = inject(FilterService);
  readonly recencyOptions = RECENCY_OPTIONS;
  readonly magOptions = MAG_OPTIONS;
  readonly states = US_STATES;

  private value(e: Event) {
    return (e.target as HTMLSelectElement).value;
  }
  onRecency(e: Event) { this.filters.recency.set(this.value(e) as Recency); }
  onMag(e: Event) { this.filters.minMag.set(Number(this.value(e))); }
  onState(e: Event) { this.filters.state.set(this.value(e)); }
  onSort(e: Event) { this.filters.sort.set(this.value(e) as SortBy); }
}