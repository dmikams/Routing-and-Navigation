import { Routes } from '@angular/router';
import { Home } from './home/home';
import { DataBinding } from './data-binding/data-binding';
import { Directives } from './directives/directives';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'Home | Dannah Sanchez' },
  { path: 'data-binding', component: DataBinding, title: 'Data Binding | Dannah Sanchez' },
  { path: 'directives', component: Directives, title: 'Directives | Dannah Sanchez' },
  { path: '**', component: NotFound, title: 'Page Not Found | Dannah Sanchez' },
];
