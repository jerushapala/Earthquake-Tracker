import { Component, inject } from '@angular/core';
import { FilterBar } from '../../components/filter-bar/filter-bar';
import { QuakeCard } from '../../components/quake-card/quake-card';
import { QuakeService } from '../../services/quake.service';

@Component({
  imports: [FilterBar, QuakeCard],
  selector: 'app-list-page',
  styleUrl: './list-page.css',
  templateUrl: './list-page.html',
})
export class ListPage {
  readonly quakes = inject(QuakeService);
}