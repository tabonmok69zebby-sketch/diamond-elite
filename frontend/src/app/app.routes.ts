import { Routes } from '@angular/router';
import { Main } from './main/main';
import { Pubb } from './pubb/pubb';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: Main },
  { path: 'pubb', component: Pubb },
  { path: 'contact', component: Contact },
];
