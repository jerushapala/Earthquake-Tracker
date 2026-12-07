import { DatePipe, Location, TitleCasePipe } from '@angular/common';
import { Component, effect, inject } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { MagnitudeBadge } from '../../components/magnitude-badge/magnitude-badge';
import { QuakeCard } from '../../components/quake-card/quake-card';
import { Quake, QuakeDetail } from '../../models/quake';
import { QuakeService } from '../../services/quake.service';
import { timeAgo } from '../../util/time-ago';

type DetailState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ok'; quake: QuakeDetail };

@Component({
  imports: [DatePipe, TitleCasePipe, RouterLink, MagnitudeBadge, QuakeCard],
  selector: 'app-detail-page',
  styleUrl: './detail-page.css',
  templateUrl: './detail-page.html',
})
export class DetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(QuakeService);
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  // Re-runs whenever the :id in the URL changes (including clicking a nearby quake).
  readonly detail = toSignal(
    this.route.paramMap.pipe(
      map((p) => p.get('id') ?? ''),
      switchMap((id) =>
        this.service.getById(id).pipe(
          map((quake): DetailState => ({ status: 'ok', quake })),
          startWith<DetailState>({ status: 'loading' }),
          catchError(() => of<DetailState>({ status: 'error' })),
        ),
      ),
    ),
    { initialValue: { status: 'loading' } as DetailState },
  );

  // Second API call: other earthquakes within 100 km, fetched once the main one loads.
  readonly nearby = toSignal(
    toObservable(this.detail).pipe(
      switchMap((d) =>
        d.status === 'ok'
          ? this.service.getNearby(d.quake).pipe(catchError(() => of([] as Quake[])))
          : of([] as Quake[]),
      ),
    ),
    { initialValue: [] as Quake[] },
  );

  constructor() {
    effect(() => {
      const d = this.detail();
      if (d.status === 'ok') {
        this.title.setTitle(`M ${d.quake.mag.toFixed(1)} ${d.quake.place} | QuakeWatch`);
      }
    });
  }

  ago(time: number) {
    return timeAgo(time);
  }

  back() {
    if (window.history.length > 1) this.location.back();
    else this.router.navigate(['/list']);
  }
}