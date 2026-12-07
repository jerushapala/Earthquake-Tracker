import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import * as L from 'leaflet';
import { FilterBar } from '../../components/filter-bar/filter-bar';
import { QuakeCard } from '../../components/quake-card/quake-card';
import { Quake } from '../../models/quake';
import { FilterService } from '../../services/filter.service';
import { QuakeService } from '../../services/quake.service';
import { timeAgo } from '../../util/time-ago';

const DEFAULT_CENTER: L.LatLngTuple = [39.5, -98.35];
const DEFAULT_ZOOM = 4;
const SIDEBAR_LIMIT = 15;

function magnitudeColor(mag: number): string {
  if (mag >= 5) return '#9c1c1c';
  if (mag >= 4) return '#d9480f';
  if (mag >= 3) return '#e8a317';
  return '#2f9e6b';
}

@Component({
  imports: [FilterBar, QuakeCard, RouterLink],
  selector: 'app-map-page',
  styleUrl: './map-page.css',
  templateUrl: './map-page.html',
})
export class MapPage {
  readonly quakes = inject(QuakeService);
  private readonly filters = inject(FilterService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  private readonly mapEl = viewChild.required<ElementRef<HTMLElement>>('mapEl');
  private readonly map = signal<L.Map | null>(null);
  private readonly layer = L.layerGroup();
  private lastState: string | null = null;

  readonly sidebar = computed(() => this.quakes.visible().slice(0, SIDEBAR_LIMIT));

  constructor() {
    // Create the map once the template exists in the DOM
    afterNextRender(() => {
      const map = L.map(this.mapEl().nativeElement, {
        center: DEFAULT_CENTER,
        zoom: DEFAULT_ZOOM,
        worldCopyJump: true,
      });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      this.layer.addTo(map);
      this.map.set(map);
      this.destroyRef.onDestroy(() => map.remove());
    });

    // Redraw the markers whenever the filtered quakes change
    effect(() => {
      const map = this.map();
      if (!map) return;
      const quakes = this.quakes.visible();
      const state = this.filters.state();

      this.layer.clearLayers();
      for (const q of quakes) this.layer.addLayer(this.markerFor(q));

      // Only move the camera-view when the state filter changes
      if (state !== this.lastState) {
        this.lastState = state;
        if (!state) {
          map.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
        } else if (quakes.length) {
          map.fitBounds(L.latLngBounds(quakes.map((q) => [q.lat, q.lon] as L.LatLngTuple)), {
            padding: [30, 30],
            maxZoom: 8,
          });
        }
      }
    });
  }

  private markerFor(q: Quake): L.CircleMarker {
    const color = magnitudeColor(q.mag);
    const marker = L.circleMarker([q.lat, q.lon], {
      radius: Math.max(4, q.mag * 2.2),
      color: '#1d1f24',
      weight: 1,
      fillColor: color,
      fillOpacity: 0.65,
    });
    marker.bindTooltip(this.text('span', `M ${q.mag.toFixed(1)} · ${q.place}`));
    marker.bindPopup(this.popupFor(q));
    return marker;
  }

  // Built with DOM nodes (instead of HTML strings) so that place names aren't parsed as HTML
  private popupFor(q: Quake): HTMLElement {
    const box = document.createElement('div');
    const title = this.text('strong', q.place);
    const meta = this.text(
      'div',
      `M ${q.mag.toFixed(1)} · ${timeAgo(q.time)} · ${q.depthKm.toFixed(0)} km deep`,
    );
    const link = this.text('a', 'View details');
    link.setAttribute('href', `/quake/${q.id}`);
    link.addEventListener('click', (e) => {
      e.preventDefault();
      this.router.navigate(['/quake', q.id]);
    });
    box.append(title, meta, link);
    return box;
  }

  private text(tag: string, content: string): HTMLElement {
    const el = document.createElement(tag);
    el.textContent = content;
    return el;
  }
}