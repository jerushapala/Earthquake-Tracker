import { Routes } from '@angular/router';
import { MapPage } from './pages/map-page/map-page';
import { ListPage } from './pages/list-page/list-page';
import { DetailPage } from './pages/detail-page/detail-page';
import { AboutPage } from './pages/about-page/about-page';

export const routes: Routes = [
  { path: '', component: MapPage, title: 'Map | QuakeWatch' },
  { path: 'list', component: ListPage, title: 'List | QuakeWatch' },
  { path: 'quake/:id', component: DetailPage, title: 'Earthquake | QuakeWatch' },
  { path: 'about', component: AboutPage, title: 'About | QuakeWatch' },
  { path: '**', redirectTo: '' },
];