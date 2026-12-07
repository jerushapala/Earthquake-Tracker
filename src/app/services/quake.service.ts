import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Subject, catchError, map, of, switchMap, tap } from 'rxjs';
import { detectState } from '../data/states';
import { Quake, UsgsFeature, UsgsResponse } from '../models/quake';
import { FilterService, RECENCY_OPTIONS, Recency } from './filter.service';

/** THIS IS WHERE I MAKE THE CALLS TO API  */


const API = 'https://earthquake.usgs.gov/fdsnws/event/1/query';

interface ApiFilters {
  recency: Recency;
  minMag: number;
}

function toQuake(f: UsgsFeature): Quake {
  const place = f.properties.place ?? 'Unknown location';
  const [lon, lat, depth] = f.geometry.coordinates;
  return {
    id: f.id,
    mag: f.properties.mag ?? 0,
    place,
    time: f.properties.time,
    depthKm: depth,
    lat,
    lon,
    url: f.properties.url,
    state: detectState(place),
    felt: f.properties.felt,
    tsunami: f.properties.tsunami === 1,
  };
}

@Injectable({ providedIn: 'root' })
export class QuakeService {
  private readonly http = inject(HttpClient);
  private readonly filters = inject(FilterService);
  private readonly request$ = new Subject<ApiFilters>();

  readonly all = signal<Quake[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  /** Shows the API results, filtered by state and sorted by either strength or recency. */
  readonly visible = computed(() => {
    const state = this.filters.state();
    const list = state ? this.all().filter((q) => q.state === state) : [...this.all()];
    return this.filters.sort() === 'strongest'
      ? list.sort((a, b) => b.mag - a.mag)
      : list.sort((a, b) => b.time - a.time);
  });

  constructor() {
    this.request$
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.error.set(null);
        }),
        // switchMap cancels an in-flight request when the filters change again
        switchMap((f) =>
          this.fetch(f).pipe(
            catchError(() => {
              this.error.set('Could not load earthquakes from USGS. Check your connection and try again.');
              return of([] as Quake[]);
            }),
          ),
        ),
      )
      .subscribe((quakes) => {
        this.all.set(quakes);
        this.loading.set(false);
      });

    // Re-query the API whenever recency or magnitude change.
    effect(() => {
      this.request$.next({ recency: this.filters.recency(), minMag: this.filters.minMag() });
    });
  }

  reload() {
    this.request$.next({ recency: this.filters.recency(), minMag: this.filters.minMag() });
  }

  private fetch(f: ApiFilters) {
    const windowMs = RECENCY_OPTIONS.find((o) => o.value === f.recency)!.ms;
    const start = new Date(Date.now() - windowMs).toISOString().slice(0, 19);
    const params = new HttpParams()
      .set('format', 'geojson')
      .set('starttime', start)
      .set('minmagnitude', f.minMag)
      .set('orderby', 'time')
      .set('limit', 1000)
      // Rough box around the US, Alaska, Hawaii and Puerto Rico
      .set('minlatitude', 17)
      .set('maxlatitude', 72)
      .set('minlongitude', -180)
      .set('maxlongitude', -64);
    return this.http
      .get<UsgsResponse>(API, { params })
      .pipe(map((res) => res.features.filter((x) => x.properties.mag != null).map(toQuake)));
  }
}